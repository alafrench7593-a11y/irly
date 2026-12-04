// Browser tests against the live backend, part 2:
//  1. Paths: every screen of the app opens (static and dynamic routes with
//     real ids), without being bounced to Home and without a crash.
//  2. Errors: with the IRLY server unreachable, screens say so (no crash,
//     no misleading "nothing here"); a refused like rolls back.
//  3. Synchronisation: what another member does appears live, without
//     reloading (join count, chat message, comment), and one activity shows
//     up on every screen that should list it; cancelling reaches the others.
// Two throwaway members (Uma in the browser, Vera through the API), deleted
// at the end.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { chromium } from 'playwright';

const ref = process.env.SUPABASE_PROJECT_REF || 'yqutcmgslwxcmnsqmhvy';
const URL_ = `https://${ref}.supabase.co`;
const KEY = 'sb_publishable_hOfFpr32TkUPj0G880vNgw_fqz2CK0v';
const token = (process.env.SUPABASE_ACCESS_TOKEN || '').match(/sbp_[^\s"'`]+/)?.[0];
const run = Date.now().toString(36);
const PASSWORD = `E2e-${run}-pw!`;
const DIST = path.resolve('dist');
const SHOTS = path.resolve('e2e-shots');
fs.mkdirSync(SHOTS, { recursive: true });

async function sql(query) {
  const res = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`SQL ${res.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : [];
}

async function createWoman(name) {
  const email = `e2e-sync-${run}-${name.toLowerCase()}@irly.test`;
  const [{ user_id: id }] = await sql(`
    with u as (
      insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
        created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)
      values ('00000000-0000-0000-0000-000000000000', gen_random_uuid(), 'authenticated', 'authenticated', '${email}',
        extensions.crypt('${PASSWORD}', extensions.gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{}', now(), now(), '', '', '', '')
      returning id
    )
    insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
    select gen_random_uuid(), u.id, u.id::text, 'email', jsonb_build_object('sub', u.id::text, 'email', '${email}', 'email_verified', true), now(), now(), now()
    from u returning user_id`);
  await sql(`
    insert into public.profiles (id, first_name, birthdate, gender, city_id, languages) values ('${id}', '${name}', '1993-03-03', 'woman', 'bali', '{en}');
    insert into public.irly_match_onboarding (user_id) values ('${id}');
    insert into public.irly_match_profiles (user_id, goals, interests, areas, destination) values ('${id}', '{new_friends}', '{brunch}', '{canggu}', 'bali');
    insert into public.verification_requests (user_id, gesture, status, submitted_at, decided_at) values ('${id}', 'peace', 'approved', now(), now());`);
  return { id, email, name };
}

// Own run, or accounts left behind more than 2 hours ago: never another run's live accounts.
const cleanup = () =>
  sql(`delete from public.communities where created_by in (select id from auth.users where email like 'e2e-sync-${run}-%@irly.test'
    or (email like 'e2e-sync-%@irly.test' and created_at < now() - interval '2 hours'));
    delete from auth.users where email like 'e2e-sync-${run}-%@irly.test'
    or (email like 'e2e-sync-%@irly.test' and created_at < now() - interval '2 hours')`).catch(() => undefined);

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.ttf': 'font/ttf', '.ico': 'image/x-icon' };
const server = http
  .createServer((req, res) => {
    let file = path.join(DIST, decodeURIComponent((req.url ?? '/').split('?')[0]));
    if (!file.startsWith(DIST) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(DIST, 'index.html');
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  })
  .listen(8082);
const BASE = 'http://localhost:8082';

let passed = 0;
let failed = 0;
const failures = [];
async function step(label, fn) {
  try {
    const ok = await fn();
    if (ok === false) throw new Error('check returned false');
    passed++;
    console.log(`✓ ${label}`);
  } catch (e) {
    failed++;
    failures.push(label);
    const msg = e instanceof Error ? e.message : String(e);
    console.log(`✗ ${label}: ${msg.split('\n')[0]}`);
    // Which locator, and what the screen said: enough to tell a race from a bug.
    const waiting = msg.match(/waiting for (.+)/);
    if (waiting) console.log(`   waiting for: ${waiting[1].slice(0, 200)}`);
    if (globalThis.__page) {
      const seen = await globalThis.__page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 700)).catch(() => '');
      console.log(`   url: ${globalThis.__page.url()}\n   screen: ${seen}`);
    }
  }
}
const must = (r) => {
  if (r.error) throw new Error(r.error.message);
  return r.data;
};

async function signedInPage(browser, who) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US' });
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  await page.goto(BASE);
  await page.evaluate((name) => {
    localStorage.setItem('irly-v2', JSON.stringify({ state: { onboarded: true, storySeen: 99, communityIntroSeen: true, destinationId: 'bali', cityId: 'bali', profile: { name, types: [], interests: [], activities: [], languages: ['English'], lookingFor: [], gender: 'woman', age: 32 } }, version: 1 }));
    // Bali is coming soon for people; the tests preview it (its screens stay covered).
    localStorage.setItem('irly-preview', 'bali');
    localStorage.setItem('irly-lang', JSON.stringify({ state: { setting: 'en' }, version: 0 }));
  }, who.name);
  await page.goto(`${BASE}/account`);
  await page.getByPlaceholder('you@email.com').fill(who.email);
  await page.getByPlaceholder('Password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Sign in', exact: true }).last().click();
  await page.getByText('Signed in', { exact: true }).first().waitFor({ timeout: 20000 });
  return page;
}

const visible = (page, text, timeout = 15000) => page.getByText(text, { exact: false }).filter({ visible: true }).first().waitFor({ timeout });
const gone = (page, text, timeout = 20000) => page.getByText(text, { exact: false }).filter({ visible: true }).first().waitFor({ state: 'hidden', timeout });

// IRLY Girl is a space of the same app (src/app/girl/index.tsx): /girl asks the server, switches the
// app to IRLY Girl and lands on Home; each space lists its own plans. Settings › IRLY Mixte goes back.
const spaceOf = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('irly-space') ?? '{}')?.state?.space ?? 'mixte');
async function inSpace(page, want) {
  for (let i = 0; i < 20 && (await spaceOf(page)) !== want; i++) await page.waitForTimeout(500);
  if ((await spaceOf(page)) !== want) throw new Error(`the app did not switch to ${want === 'girl' ? 'IRLY Girl' : 'IRLY Mixte'}`);
}
async function enterGirl(page) {
  await page.goto(`${BASE}/girl`);
  await page.waitForURL((u) => new URL(u).pathname === '/', { timeout: 25000 });
  await inSpace(page, 'girl');
}
async function backToMixte(page) {
  if ((await spaceOf(page)) === 'mixte') return;
  await page.goto(`${BASE}/preferences`);
  await page.getByText('IRLY Mixte', { exact: true }).filter({ visible: true }).first().click({ timeout: 20000 });
  await inSpace(page, 'mixte');
}
// Messages by universe (src/app/(tabs)/messages.tsx, owner decision): IRLY Mixte shows Mixte / Network,
// IRLY Girl shows Girl / Mom / Network; a community or activity chat is only in its own universe.
async function openUniverse(page, name) {
  await page.goto(`${BASE}/messages`);
  await page.getByRole('tab', { name: new RegExp(`^Universe: ${name}(, unread messages)?$`) }).first().click({ timeout: 20000 });
}
// Nowhere in this app space's inbox: its search covers every universe of the space, and says so once the server answered.
async function notInInbox(page, text) {
  await page.goto(`${BASE}/messages`);
  await page.getByPlaceholder('Search conversations').fill(text);
  // Shown only once the list is read and nothing matches (the empty state then names the search).
  await visible(page, 'No conversation matches', 20000);
  return true;
}
// A community's row in the lists, whatever its shown title (a run stamp is never shown: src/features/community/name.ts).
const communityRow = (page, id) => page.locator(`[data-testid="community-${id}"]`).filter({ visible: true }).first();

async function main() {
  await cleanup();
  const uma = await createWoman('Uma');
  const vera = await createWoman('Vera');
  const veraSb = createClient(URL_, KEY, { auth: { persistSession: false, autoRefreshToken: false } });
  must(await veraSb.auth.signInWithPassword({ email: vera.email, password: PASSWORD }));

  const browser = await chromium.launch();
  const page = await signedInPage(browser, uma);
  globalThis.__page = page;
  // "Delete…?" and "Cancel…?" confirmations: yes.
  page.on('dialog', (d) => d.accept().catch(() => undefined));
  const shot = (name) => page.screenshot({ path: path.join(SHOTS, `sync-${String(passed + failed).padStart(2, '0')}-${name}.png`) }).catch(() => undefined);

  // ───────── 3. Synchronisation (first: it creates the activity used below) ─────────
  let actId;
  await step('Uma plans a playdate at Echo Beach from the place page', async () => {
    await page.goto(`${BASE}/place/echo-beach`);
    await page.getByRole('button', { name: /^Create: / }).first().click();
    await page.waitForURL(/\/a\/[0-9a-f-]{36}/, { timeout: 20000 });
    actId = page.url().split('/a/')[1].split(/[?#]/)[0];
    await visible(page, '1 going');
    return true;
  });
  await shot('created');
  await step('Vera joins → Uma sees "2 going" live, without reloading', async () => {
    must(await veraSb.rpc('join_activity', { p_activity: actId, p_status: 'going' }));
    await visible(page, '2 going', 20000);
    return true;
  });
  // ───────── Motion: double tap to like, tap to open full screen ─────────
  let postId;
  await step('Vera posts a photo on IRL → Uma double-taps it: liked once, a second double tap keeps it liked', async () => {
    const file = `${vera.id}/e2e-${run}.jpg`;
    must(await veraSb.storage.from('irl-media').upload(file, fs.readFileSync('public-photos/padel-480.jpg'), { contentType: 'image/jpeg' }));
    postId = must(await veraSb.from('irl_posts').insert({ author_id: vera.id, city_id: 'bali', area_id: 'canggu', body: `Padel photo ${run}`, media_path: file, visibility: 'everyone' }).select('id').single()).id;
    await page.goto(`${BASE}/live`);
    await visible(page, `Padel photo ${run}`, 20000);
    const card = page.locator('div').filter({ hasText: `Padel photo ${run}` }).filter({ has: page.getByLabel('Open photo') }).last();
    const photo = card.getByLabel('Open photo');
    await photo.dblclick();
    await card.getByRole('button', { name: 'Unlike' }).waitFor({ timeout: 15000 });
    await page.waitForTimeout(1200);
    await photo.dblclick();
    await page.waitForTimeout(2500);
    const n = (await sql(`select count(*)::int as n from public.likes where target_type = 'irl_post' and target_id = '${postId}'`))[0].n;
    if (n !== 1) throw new Error(`likes: ${n}`);
    return card.getByRole('button', { name: 'Unlike' }).isVisible();
  });
  await step('… a tap opens the photo full screen, Escape sends it back', async () => {
    const card = page.locator('div').filter({ hasText: `Padel photo ${run}` }).filter({ has: page.getByLabel('Open photo') }).last();
    await card.getByLabel('Open photo').click();
    await page.getByLabel('Close photo').last().waitFor({ timeout: 10000 });
    await shot('photo-open');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(1200);
    return (await page.getByLabel('Close photo').count()) === 0;
  });
  // ───────── Coming soon: "Tell me when it opens" is stored on the account ─────────
  await step('IRLY VISA (coming soon): Uma asks to be told, the request is on her account; tapping again withdraws it', async () => {
    await page.goto(`${BASE}/soon/visa`);
    await visible(page, 'IRLY is not a government service');
    await page.getByRole('button', { name: 'Tell me when it opens' }).click();
    await page.getByRole('button', { name: 'We’ll tell you when it opens' }).waitFor({ timeout: 15000 });
    const on = (await sql(`select count(*)::int as n from public.service_interest where user_id = '${uma.id}' and service = 'visa'`))[0].n;
    if (on !== 1) throw new Error(`interest rows: ${on}`);
    await page.getByRole('button', { name: 'We’ll tell you when it opens' }).click();
    await page.getByRole('button', { name: 'Tell me when it opens' }).waitFor({ timeout: 15000 });
    const off = (await sql(`select count(*)::int as n from public.service_interest where user_id = '${uma.id}' and service = 'visa'`))[0].n;
    return off === 0;
  });
  let conv;
  await step('Vera writes in the activity chat → it appears live in Uma\'s open chat', async () => {
    conv = must(await veraSb.rpc('activity_detail', { p_id: actId }))[0].conversation_id;
    await page.goto(`${BASE}/messages/${conv}`);
    await page.waitForTimeout(2500);
    must(await veraSb.from('messages').insert({ conversation_id: conv, sender_id: vera.id, body: `Sync check ${run}` }));
    await visible(page, `Sync check ${run}`, 20000);
    return true;
  });
  await step('Uma replies from the app → Vera receives it', async () => {
    await page.getByPlaceholder('Message').fill(`Reply ${run}`);
    await page.getByRole('button', { name: 'Send', exact: true }).click();
    for (let i = 0; i < 20; i++) {
      const rows = must(await veraSb.from('messages').select('body').eq('conversation_id', conv));
      if (rows.some((r) => r.body === `Reply ${run}`)) return true;
      await new Promise((r) => setTimeout(r, 500));
    }
    return false;
  });
  await step('Vera comments → it appears live in Uma\'s open comments', async () => {
    await page.goto(`${BASE}/comments?type=activity&id=${actId}&title=Playdate`);
    await page.waitForTimeout(2500);
    must(await veraSb.from('comments').insert({ target_type: 'activity', target_id: actId, author_id: vera.id, body: `Comment ${run}` }));
    await visible(page, `Comment ${run}`, 20000);
    return true;
  });
  await step('the same activity is on every screen: calendar', async () => (await page.goto(`${BASE}/calendar`), await visible(page, 'Playdate'), true));
  await step('… the place page (who\'s going)', async () => (await page.goto(`${BASE}/place/echo-beach`), await visible(page, 'Playdate'), true));
  // A playdate is an IRLY Girl plan (women only): its chat is in IRLY Girl's inbox, never in IRLY Mixte's.
  await step('… not in the IRLY Mixte inbox (a Girl plan stays in its universe)', async () => notInInbox(page, 'Playdate · Echo Beach'));
  await step('… Discover search', async () => (await page.goto(`${BASE}/discover?q=Playdate`), await visible(page, 'On IRLY now'), await visible(page, 'Playdate'), true));
  // A playdate is a moms plan (women only): the lists of plans show it in the IRLY Girl space.
  await step('… in IRLY Girl: the area page of Canggu', async () => (await enterGirl(page), await page.goto(`${BASE}/bali/area/canggu`), await visible(page, 'Playdate'), true));
  await step('… in IRLY Girl: the messages inbox, under Girl', async () => (await openUniverse(page, 'Girl'), await visible(page, 'Playdate · Echo Beach', 20000), true));
  await step('… its category page (Family)', async () => (await page.goto(`${BASE}/category/family`), await visible(page, 'Playdate'), true));
  await step('… IRLY Girl (a moms plan)', async () => (await page.goto(`${BASE}/category/girl`), await visible(page, 'Playdate'), true));
  await step('… back to IRLY Mixte from Settings', async () => (await backToMixte(page), true));
  await step('… and Vera\'s calendar (other member)', async () => must(await veraSb.rpc('my_calendar', {})).some((x) => x.id === actId));
  await step('Uma cancels in the app → Vera is notified and it leaves her calendar', async () => {
    await page.goto(`${BASE}/a/${actId}`);
    await page.getByLabel('Manage your activity').click();
    await page.getByRole('button', { name: 'Cancel activity' }).click();
    await visible(page, 'This activity was cancelled');
    for (let i = 0; i < 20; i++) {
      const n = must(await veraSb.from('notifications').select('kind, payload')).some((x) => x.kind === 'ACTIVITY_UPDATED' && x.payload?.activity_id === actId);
      const cal = must(await veraSb.rpc('my_calendar', {})).some((x) => x.id === actId);
      if (n && !cal) return true;
      await new Promise((r) => setTimeout(r, 500));
    }
    return false;
  });
  await shot('cancelled');

  // ───────── One living system: what Vera does reaches Uma's open screens, no reload ─────────
  const liveTitle = `Live plan ${run}`;
  let veraAct;
  await step('Vera creates a plan → it appears on Uma\'s open Home, no reload', async () => {
    await page.goto(`${BASE}/`);
    await page.waitForTimeout(2500);
    veraAct = must(
      await veraSb
        .from('activities')
        .insert({ creator_id: vera.id, title: liveTitle, category_id: 'sport', city_id: 'bali', area_id: 'canggu', place_name: 'Batu Bolong', starts_at: new Date(Date.now() + 2 * 86400_000).toISOString() })
        .select('id')
        .single(),
    ).id;
    await visible(page, liveTitle, 20000);
    return true;
  });
  await step('… and in search', async () => (await page.goto(`${BASE}/discover?q=${encodeURIComponent(liveTitle)}`), await visible(page, liveTitle), true));
  await step('Uma joins it → the plan\'s chat is in her inbox, the count says 2 going', async () => {
    await page.goto(`${BASE}/a/${veraAct}`);
    await page.getByRole('button', { name: 'Join the activity', exact: true }).click();
    await visible(page, '2 going', 20000);
    await page.goto(`${BASE}/messages`);
    await visible(page, liveTitle, 20000);
    return true;
  });
  await step('Vera renames it and changes the place → Uma\'s open page shows both, no reload', async () => {
    await page.goto(`${BASE}/a/${veraAct}`);
    await visible(page, liveTitle);
    must(await veraSb.from('activities').update({ title: `${liveTitle} night`, place_name: 'Pererenan beach' }).eq('id', veraAct));
    await visible(page, `${liveTitle} night`, 20000);
    await visible(page, 'Pererenan beach', 20000);
    return true;
  });
  await step('… the chat is renamed too', async () => (await page.goto(`${BASE}/messages`), await visible(page, `${liveTitle} night`, 20000), true));
  await step('Vera deletes it → it leaves Uma\'s open Home and her inbox, no reload', async () => {
    await page.goto(`${BASE}/`);
    await visible(page, `${liveTitle} night`, 20000);
    must(await veraSb.rpc('delete_activity', { p_activity: veraAct }));
    await gone(page, `${liveTitle} night`);
    await page.goto(`${BASE}/messages`);
    await page.waitForTimeout(2500);
    return (await page.getByText(`${liveTitle} night`).count()) === 0;
  });
  const clubName = `Sync club ${run}`;
  let clubId;
  await step('Vera creates a community → it appears in Uma\'s open Communities list, no reload', async () => {
    await page.goto(`${BASE}/communities?tab=all`);
    await page.waitForTimeout(2500);
    clubId = must(await veraSb.rpc('create_community', { p_name: clubName, p_city: 'bali' }));
    await communityRow(page, clubId).waitFor({ timeout: 20000 });
    return true;
  });
  await step('… a double tap made one community, with one chat', async () => {
    const again = must(await veraSb.rpc('create_community', { p_name: clubName, p_city: 'bali' }));
    const [{ n }] = await sql(`select count(*)::int as n from public.communities where name = '${clubName}'`);
    const [{ c }] = await sql(`select count(*)::int as c from public.conversations v join public.communities m on m.id = v.community_id where m.name = '${clubName}'`);
    return again === clubId && n === 1 && c === 1;
  });
  await step('Uma joins it → its chat is in her inbox; Vera deletes it → gone from her list and inbox', async () => {
    await page.goto(`${BASE}/c/${clubId}`);
    await page.getByRole('button', { name: 'Join the community' }).click();
    await visible(page, 'Open chat');
    await page.goto(`${BASE}/messages`);
    await visible(page, clubName, 20000);
    await page.goto(`${BASE}/communities?tab=mine`);
    await communityRow(page, clubId).waitFor({ timeout: 20000 });
    must(await veraSb.rpc('delete_community', { p_community: clubId }));
    await communityRow(page, clubId).waitFor({ state: 'hidden', timeout: 20000 });
    await page.goto(`${BASE}/messages`);
    await page.waitForTimeout(2500);
    return (await page.getByText(clubName).count()) === 0;
  });

  // ───────── IRLY Network: join a networking community from the Network page ─────────
  // Network page › Communities › a community › Join: Uma is a member on the server,
  // the page says so at once and the chat is in her inbox. In IRLY Mixte (a mixed
  // networking community), then in IRLY Girl (a women-only one, Network in violet);
  // each space lists only its own. Nia hosts them (a member creates 3 communities a day).
  const nia = await createWoman('Nia');
  const niaSb = createClient(URL_, KEY, { auth: { persistSession: false, autoRefreshToken: false } });
  must(await niaSb.auth.signInWithPassword({ email: nia.email, password: PASSWORD }));
  const netTile = (id) => page.locator(`[data-testid="net-community-${id}"]`).filter({ visible: true }).first();
  const netJoin = async (id, name, other, own) => {
    await page.goto(`${BASE}/network`);
    const tile = netTile(id);
    await tile.waitFor({ timeout: 25000 });
    if (other && (await netTile(other).count())) throw new Error('the other space’s networking community is listed here too');
    await tile.scrollIntoViewIfNeeded();
    await tile.click();
    await page.waitForURL((u) => new URL(u).pathname === `/c/${id}`, { timeout: 15000 });
    await page.getByRole('button', { name: 'Join the community' }).click();
    // The member's actions as soon as the server accepts (not « Join » again while the page reloads).
    await visible(page, 'Open chat', 10000);
    const [{ n }] = await sql(`select count(*)::int as n from public.community_members where community_id = '${id}' and user_id = '${uma.id}'`);
    if (n !== 1) throw new Error(`Uma is not a member on the server (${n})`);
    // A networking community's chat is under Network in the inbox, not under the space's own universe.
    await openUniverse(page, 'Network');
    await visible(page, name, 20000);
    await openUniverse(page, own);
    await page.waitForTimeout(1500);
    if (await page.getByText(name).filter({ visible: true }).count()) throw new Error(`its chat is also under ${own}`);
    return true;
  };
  const netClub = `Founders circle ${run}`;
  const netGirlClub = `Women founders ${run}`;
  let netClubId;
  let netGirlId;
  await step('IRLY Network (Mixte): a networking community → Join → member at once, its chat under Network in the inbox (not under Mixte)', async () => {
    netClubId = must(await niaSb.rpc('create_community', { p_name: netClub, p_city: 'bali', p_category: 'networking' }));
    netGirlId = must(await niaSb.rpc('create_community', { p_name: netGirlClub, p_city: 'bali', p_category: 'networking', p_girl_only: true }));
    return netJoin(netClubId, netClub, netGirlId, 'Mixte');
  });
  await step('IRLY Network (Girl): a women-only networking community → Join → member at once, its chat under Network in the inbox (not under Girl)', async () => {
    await enterGirl(page);
    return netJoin(netGirlId, netGirlClub, netClubId, 'Girl');
  });
  for (const id of [netClubId, netGirlId]) if (id) await niaSb.rpc('delete_community', { p_community: id });
  await step('… back to IRLY Mixte from Settings', async () => (await backToMixte(page), true));

  // ───────── Community: post, live feed ─────────
  // Nia makes the women-only community the test uses (deleted with the test accounts at the end),
  // rather than relying on one that happens to exist in production.
  const girlsName = `Bali Girls ${run}`;
  const girlsId = must(await niaSb.rpc('create_community', { p_name: girlsName, p_city: 'bali', p_category: 'sport', p_girl_only: true }));
  await step('Uma joins a women-only community from its page', async () => {
    await page.goto(`${BASE}/c/${girlsId}`);
    await page.getByRole('button', { name: 'Join the community' }).click();
    await visible(page, 'Open chat');
    return true;
  });
  await step('Uma posts → Vera (other member) receives it', async () => {
    must(await veraSb.rpc('join_community', { p_community: girlsId }));
    await page.getByPlaceholder('Write to the community…').fill(`Hello girls ${run}`);
    await page.getByRole('button', { name: 'Post', exact: true }).click();
    for (let i = 0; i < 20; i++) {
      const feed = must(await veraSb.rpc('community_feed', { p_community: girlsId, p_limit: 50 }));
      if (feed.some((p) => p.body === `Hello girls ${run}`)) return true;
      await new Promise((r) => setTimeout(r, 500));
    }
    return false;
  });
  await step('Vera posts → it appears live in Uma\'s open community page', async () => {
    await page.waitForTimeout(1500);
    must(await veraSb.from('community_posts').insert({ community_id: girlsId, author_id: vera.id, body: `Live from Vera ${run}` }));
    await visible(page, `Live from Vera ${run}`, 20000);
    return true;
  });
  // The women-only feed (girl_feed) lives in IRLY Moms since IRLY Girl became a space of the same app
  // (same Home as IRLY): the posts of the mom communities, the same posts as their community pages.
  let momsId = null;
  const momsSays = `Moms hello ${run}`;
  await step('IRLY Moms feed: the women-only feed shows Vera\'s post (same post as the community page)', async () => {
    momsId = must(await veraSb.rpc('create_community', { p_name: `Moms circle ${run}`, p_city: 'bali', p_category: 'family', p_girl_only: true }));
    must(await veraSb.from('community_posts').insert({ community_id: momsId, author_id: vera.id, body: momsSays }));
    await page.goto(`${BASE}/c/${momsId}`);
    await visible(page, momsSays, 20000);
    // Only members take part (likes, comments: 20261108000000_irly_community_space): Uma joins, as a mom would to like there.
    await page.getByRole('button', { name: 'Join the community' }).click();
    await visible(page, 'Open chat');
    await page.goto(`${BASE}/girl?mode=moms`);
    // IRLY Mom Community is a page of IRLY Girl (features/girl/doors): the gate switches space, then opens it.
    await page.waitForURL(/\/girl\/moms/, { timeout: 25000 });
    await inSpace(page, 'girl');
    await page.getByText('From the moms').filter({ visible: true }).first().scrollIntoViewIfNeeded({ timeout: 30000 });
    await visible(page, momsSays, 20000);
    return true;
  });
  await step('… Vera posts again → it appears live in Uma\'s open IRLY Moms feed; Uma (a member) likes it there → one like on the server', async () => {
    await page.waitForTimeout(1500);
    const body = `Girl feed live ${run}`;
    const [{ id: postId }] = must(await veraSb.from('community_posts').insert({ community_id: momsId, author_id: vera.id, body }).select('id'));
    await visible(page, body, 20000);
    const card = page.locator('div').filter({ hasText: body }).filter({ has: page.getByRole('button', { name: 'Like', exact: true }) }).last();
    await card.getByRole('button', { name: 'Like', exact: true }).click();
    for (let i = 0; i < 20; i++) {
      const [{ n }] = await sql(`select count(*)::int as n from public.likes where target_type = 'community_post' and target_id = '${postId}' and user_id = '${uma.id}'`);
      if (n === 1) return true;
      await page.waitForTimeout(500);
    }
    return false;
  });
  await step('IRLY Moms plan filters: "This weekend" and "Free" never show an error, and an empty result invites to plan', async () => {
    await page.getByText('Coming up with kids').filter({ visible: true }).first().scrollIntoViewIfNeeded();
    // The plan composer above has its own "This weekend": the filters are the last ones.
    await page.getByRole('button', { name: 'This weekend', exact: true }).filter({ visible: true }).last().click();
    await page.getByRole('button', { name: 'Free', exact: true }).filter({ visible: true }).last().click();
    await page.waitForTimeout(800);
    if (await page.getByText("Plans couldn't load").filter({ visible: true }).count()) throw new Error('the filters show an error');
    const plans = await page.getByText('Nothing planned here yet').filter({ visible: true }).count();
    const rows = await page.getByText(/\d+(\/\d+)? going/).filter({ visible: true }).count();
    return plans + rows > 0;
  });
  if (momsId) await veraSb.rpc('delete_community', { p_community: momsId });
  await step('… back to IRLY Mixte from Settings', async () => (await backToMixte(page), true));
  // The community assistant (« Assistance de la communauté »: polls, plans and the weekly digest asked in
  // words) was removed by the owner (2026-11-07), with « Couper le chat » and the Médias tab: its three steps
  // went with it. Polls stay, from the community's own composer (« Add a poll »): that is checked here instead.
  await step('A poll from the community composer: "Saturday or Sunday?" → posted, Uma votes → one vote on the server', async () => {
    const q = `Saturday or Sunday? ${run}`;
    await page.goto(`${BASE}/c/${girlsId}`);
    await page.getByPlaceholder('Write to the community…').fill(q);
    await page.getByRole('button', { name: /Add a poll/ }).first().click();
    await page.getByLabel('Poll option 1', { exact: true }).fill('Saturday');
    await page.getByLabel('Poll option 2', { exact: true }).fill('Sunday');
    await page.getByRole('button', { name: 'Post', exact: true }).click();
    await visible(page, q, 20000);
    await page.getByRole('button', { name: 'Vote: Sunday' }).first().click();
    await visible(page, '1 vote');
    for (let i = 0; i < 20; i++) {
      const rows = await sql(`select v.option from public.community_poll_votes v join public.community_posts p on p.id = v.post_id
        where p.community_id = '${girlsId}' and p.body = '${q}' and v.user_id = '${uma.id}'`);
      if (rows.length === 1 && rows[0].option === 1) return true;
      await page.waitForTimeout(500);
    }
    return false;
  });

  // ───────── Networking, professional side ─────────
  await step('Vera has a professional profile (investor, AI & SaaS, Canggu)', async () => {
    must(await veraSb.from('pro_profiles').insert({ user_id: vera.id, role: 'investor', job_title: 'Angel investor', company: `Vera Capital ${run}`, industries: ['ai', 'saas'], skills: ['Fundraising', 'Product'], intents: ['partners', 'opportunities'], city_id: 'bali', area_id: 'canggu', project: 'Backing AI tools for clinics' }));
    return true;
  });
  await step('Uma creates her professional profile in the app', async () => {
    // Five steps (src/app/network/profile.tsx): identity, industries & skills, project & goals, links & place, confirm.
    await page.goto(`${BASE}/network/profile`);
    const nextStep = async (to) => {
      // One tap per step (PressableScale drops a second tap on the same button within 450 ms).
      await page.waitForTimeout(600);
      await page.getByRole('button', { name: 'Next', exact: true }).filter({ visible: true }).last().click();
      await page.getByText(new RegExp(`step ${to} of 5`, 'i')).filter({ visible: true }).first().waitFor({ timeout: 10000 });
    };
    await page.getByLabel('Job title', { exact: true }).fill('Founder');
    await nextStep(2);
    await page.getByRole('checkbox', { name: 'AI & Artificial Intelligence', exact: true }).click();
    await page.getByRole('checkbox', { name: 'SaaS', exact: true }).click();
    await page.getByLabel('Add a skill', { exact: true }).fill('Python');
    await page.getByLabel('Add a skill', { exact: true }).press('Enter');
    await nextStep(3);
    await page.getByLabel('Current project', { exact: true }).fill('AI assistant for clinics');
    await page.getByRole('checkbox', { name: 'Find investors', exact: true }).click();
    await page.getByRole('checkbox', { name: 'Find business partners', exact: true }).click();
    await nextStep(4);
    await nextStep(5);
    await page.getByRole('button', { name: 'Create my professional profile', exact: true }).click();
    for (let i = 0; i < 20; i++) {
      const rows = await sql(`select industries, intents, skills from public.pro_profiles where user_id = '${uma.id}'`);
      if (rows[0]?.industries?.includes('saas') && rows[0].intents.includes('investors') && rows[0].skills.includes('Python')) return true;
      await new Promise((r) => setTimeout(r, 500));
    }
    return false;
  });
  await step('Networking lists Vera with a match and the reason', async () => {
    await page.goto(`${BASE}/network`);
    await visible(page, `Angel investor · Vera Capital ${run}`, 20000);
    await visible(page, '% match — You both work in AI & SaaS');
    await shot('network-discover');
    return true;
  });
  await step('… a domain filter hides her, "All domains" brings her back', async () => {
    await page.getByRole('button', { name: '🛒 E-commerce', exact: true }).click();
    await visible(page, 'No one matches these filters yet');
    await page.getByRole('button', { name: 'All domains', exact: true }).click();
    await visible(page, `Vera Capital ${run}`);
    return true;
  });
  await step('… the filters sheet: Investor + City', async () => {
    await page.getByLabel('Filters', { exact: true }).click();
    await page.getByRole('button', { name: 'Investor', exact: true }).click();
    await page.getByRole('button', { name: /^Show \d+ results$/ }).click();
    await visible(page, `Vera Capital ${run}`);
    await page.getByLabel('Filters', { exact: true }).click();
    await page.getByRole('button', { name: 'Reset', exact: true }).click();
    await page.getByRole('button', { name: /^Show \d+ results$/ }).click();
    return true;
  });
  await step('Connect → Vera gets the request, accepts → Message opens the chat', async () => {
    await page.getByRole('button', { name: 'Connect', exact: true }).first().click();
    await visible(page, 'Requested');
    let state;
    for (let i = 0; i < 20 && state !== 'incoming'; i++) {
      state = must(await veraSb.rpc('pro_profile_of', { p_user: uma.id }))[0]?.connection;
      if (state !== 'incoming') await new Promise((r) => setTimeout(r, 500));
    }
    if (state !== 'incoming') return false;
    const notes = must(await veraSb.from('notifications').select('kind, payload').eq('kind', 'PRO_CONNECT_REQUEST'));
    if (!notes.some((n) => n.payload?.from === uma.id)) throw new Error('Vera did not get a Networking request notification');
    must(await veraSb.rpc('pro_connect', { p_user: uma.id }));
    await page.getByRole('button', { name: 'Message', exact: true }).first().waitFor({ timeout: 20000 });
    await page.getByRole('button', { name: 'Message', exact: true }).first().click();
    await page.waitForURL(/\/messages\/[0-9a-f-]{36}/, { timeout: 20000 });
    return true;
  });
  await step('Uma\'s notifications: "Vera accepted your request" opens her professional profile', async () => {
    await page.goto(`${BASE}/notifications`);
    await page.getByText('Vera accepted your request', { exact: true }).first().click();
    await page.waitForURL(new RegExp(`/network/${vera.id}`), { timeout: 15000 });
    return true;
  });
  await step('Vera\'s professional page: why they should meet', async () => {
    await page.goto(`${BASE}/network/${vera.id}`);
    await visible(page, 'Why you should meet');
    await visible(page, 'Backing AI tools for clinics');
    await shot('network-profile');
    return true;
  });

  // ───────── Two members chat: unread, history, typing, report, edit profile, block ─────────
  let dm;
  const veraSays = `Hi Uma ${run}`;
  await step('Vera writes while Uma is elsewhere → the Messages badge counts it', async () => {
    dm = must(await veraSb.rpc('open_direct', { p_user: uma.id }));
    await page.goto(`${BASE}/`);
    await page.waitForTimeout(2000);
    must(await veraSb.from('messages').insert({ conversation_id: dm, sender_id: vera.id, body: veraSays }));
    await page.getByLabel(/Messages, \d+ unread/).first().waitFor({ timeout: 20000 });
    return true;
  });
  await step('Uma opens the chat: the message is there, and still there after a reload', async () => {
    await page.goto(`${BASE}/messages/${dm}`);
    await visible(page, veraSays, 20000);
    await page.reload();
    await visible(page, veraSays, 20000);
    return true;
  });
  await step('Uma replies → Vera receives it, unread for her until she reads', async () => {
    await page.getByPlaceholder('Message').fill(`Reply to Vera ${run}`);
    await page.getByRole('button', { name: 'Send', exact: true }).click();
    for (let i = 0; i < 20; i++) {
      const inbox = must(await veraSb.rpc('my_conversations'));
      const row = inbox.find((c) => c.conversation_id === dm);
      if (row?.last_body === `Reply to Vera ${run}` && row.unread >= 1) {
        must(await veraSb.rpc('mark_conversation_read', { p_conversation: dm }));
        const after = must(await veraSb.rpc('my_conversations')).find((c) => c.conversation_id === dm);
        return after.unread === 0;
      }
      await new Promise((r) => setTimeout(r, 500));
    }
    return false;
  });
  await step('Vera is typing → Uma sees "Vera is typing…"', async () => {
    const ch = veraSb.channel(`typing:${dm}`, { config: { broadcast: { self: false } } });
    await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('typing channel did not join')), 15000);
      ch.subscribe((st) => st === 'SUBSCRIBED' && (clearTimeout(t), resolve()));
    });
    let seen = false;
    for (let i = 0; i < 10 && !seen; i++) {
      await ch.send({ type: 'broadcast', event: 'typing', payload: { uid: vera.id } });
      seen = await page.getByText('Vera is typing…').first().isVisible().catch(() => false);
      if (!seen) await new Promise((r) => setTimeout(r, 800));
    }
    await veraSb.removeChannel(ch);
    return seen;
  });
  await step('Uma reports Vera’s message as a scam (long press → Report)', async () => {
    const bubble = page.getByText(veraSays, { exact: true }).first();
    await bubble.hover();
    await page.mouse.down();
    await page.waitForTimeout(900);
    await page.mouse.up();
    // The long press opens the message menu: Delete for me / Report.
    await page.getByRole('button', { name: 'Report', exact: true }).last().click();
    await page.getByRole('radio', { name: 'Scam' }).click();
    await page.getByRole('button', { name: 'Send report' }).click();
    for (let i = 0; i < 20; i++) {
      const rows = await sql(`select category, target_kind from public.reports where reporter_id = '${uma.id}' and target_kind = 'message'`);
      if (rows.some((r) => r.category === 'scam')) return true;
      await new Promise((r) => setTimeout(r, 500));
    }
    return false;
  });
  await step('Edit profile: fewer than 3 interests is refused, with the reason on screen', async () => {
    const [p] = await sql(`select coalesce(cardinality(interests), 0) as n from public.profiles where id = '${uma.id}'`);
    if (p.n >= 3) return true;
    await page.goto(`${BASE}/edit-profile`);
    await page.getByLabel('Bio', { exact: true }).fill(`Not saved ${run}`);
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await visible(page, 'Pick at least 3 interests', 10000);
    const [row] = await sql(`select bio from public.profiles where id = '${uma.id}'`);
    return row?.bio !== `Not saved ${run}`;
  });
  await step('Edit profile → the new bio is on the server', async () => {
    await page.goto(`${BASE}/edit-profile`);
    // At least 3 interests are required: pick the missing ones.
    const [p] = await sql(`select coalesce(interests, '{}') as i from public.profiles where id = '${uma.id}'`);
    const have = new Set(p.i);
    let n = have.size;
    for (const [id, label] of [['sports', 'Sports'], ['wellness', 'Wellness'], ['food', 'Food'], ['business', 'Business']]) {
      if (n >= 3) break;
      if (have.has(id)) continue;
      await page.getByRole('button', { name: label, exact: true }).first().click();
      n++;
    }
    await page.getByLabel('Bio', { exact: true }).fill(`Building things in Bali ${run}`);
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    for (let i = 0; i < 20; i++) {
      const [row] = await sql(`select bio from public.profiles where id = '${uma.id}'`);
      if (row?.bio === `Building things in Bali ${run}`) return true;
      await new Promise((r) => setTimeout(r, 500));
    }
    return false;
  });
  await step('Uma blocks Vera from the chat → it leaves her inbox and Vera can no longer write', async () => {
    await page.goto(`${BASE}/messages/${dm}`);
    await page.getByLabel('Safety: report or block').click();
    // (Confirmations are accepted by the page-wide handler.)
    await page.getByRole('button', { name: 'Block', exact: true }).click();
    for (let i = 0; i < 20; i++) {
      const [b] = await sql(`select count(*)::int as n from public.blocks where blocker_id = '${uma.id}' and blocked_id = '${vera.id}'`);
      if (b.n === 1) break;
      await new Promise((r) => setTimeout(r, 500));
    }
    const sent = await veraSb.from('messages').insert({ conversation_id: dm, sender_id: vera.id, body: 'still here?' });
    if (!sent.error) throw new Error('a blocked member could still write');
    await page.goto(`${BASE}/messages`);
    await page.waitForTimeout(2500);
    return !(await page.getByText(`Reply to Vera ${run}`).first().isVisible().catch(() => false));
  });
  await step('Blocked members → Unblock Vera', async () => {
    await page.goto(`${BASE}/blocked`);
    await visible(page, 'Vera');
    // (Confirmations are accepted by the page-wide handler.)
    await page.getByRole('button', { name: 'Unblock' }).first().click();
    for (let i = 0; i < 20; i++) {
      const [b] = await sql(`select count(*)::int as n from public.blocks where blocker_id = '${uma.id}'`);
      if (b.n === 0) return true;
      await new Promise((r) => setTimeout(r, 500));
    }
    return false;
  });

  // ───────── Friends = mutual follows, end to end, default settings (no shortcut): Wes and Xan are new ─────────
  // Since 2026-11-06 there is no friend request: following each other makes two members
  // friends (migration 20261110500000), an unfollow by either ends it. Two real browsers:
  // Uma (page) follows Wes (wesPage). Wes chose « friends only » for her messages: since
  // 20261204000000_irly_open_messages the default lets every member write, so the follow-back path is hers by choice.
  const wes = await createWoman('Wes');
  await sql(`insert into public.safety_settings (user_id, who_can_message) values ('${wes.id}', 'friends') on conflict (user_id) do update set who_can_message = 'friends'`);
  const xan = await createWoman('Xan');
  const xanSb = createClient(URL_, KEY, { auth: { persistSession: false, autoRefreshToken: false } });
  must(await xanSb.auth.signInWithPassword({ email: xan.email, password: PASSWORD }));
  const wesPage = await signedInPage(browser, wes);
  const friendRow = async (a, b) => (await sql(`select status, requested_by from public.friendships where user_a = least('${a}'::uuid, '${b}'::uuid) and user_b = greatest('${a}'::uuid, '${b}'::uuid)`))[0];
  const follows = async (a, b) => (await sql(`select count(*)::int as n from public.follows where follower_id = '${a}' and followee_id = '${b}'`))[0].n;
  await step('Wes\'s profile: Follow, no Add friend; Message disabled and it says how (follow each other)', async () => {
    await page.goto(`${BASE}/person/${wes.id}`);
    await page.getByRole('button', { name: 'Follow', exact: true }).waitFor({ timeout: 20000 });
    await visible(page, 'Wes only accepts messages from friends. Follow each other to write.');
    const addFriend = await page.getByRole('button', { name: /Add friend|Accept friend/ }).count();
    return addFriend === 0 && (await page.getByRole('button', { name: 'Message', exact: true }).isDisabled());
  });
  await step('Wes has her notifications open; Uma taps Follow twice → one follow, one notification, "You follow", not friends yet', async () => {
    await wesPage.goto(`${BASE}/notifications`);
    await wesPage.waitForTimeout(1500);
    const follow = page.getByRole('button', { name: 'Follow', exact: true });
    // A real double tap: both taps land at once on the same button. Two separate clicks made the second one
    // wait until the button was enabled again, then tap « You follow » on purpose (an unfollow, not a double tap).
    await follow.dblclick({ timeout: 10000 });
    await page.getByRole('button', { name: 'You follow', exact: true }).waitFor({ timeout: 15000 });
    const [n] = await sql(`select count(*)::int as n from public.notifications where user_id = '${wes.id}' and kind = 'NEW_FOLLOWER' and payload ->> 'from' = '${uma.id}'`);
    const fr = await friendRow(uma.id, wes.id);
    return (await follows(uma.id, wes.id)) === 1 && n.n === 1 && !fr;
  });
  await step('… Wes sees "Uma started following you" appear live in her open notifications', async () => {
    await visible(wesPage, 'Uma started following you', 20000);
    return true;
  });
  await step('… still "You follow" for Uma after a reload (from the server); Message still waits for a follow back', async () => {
    await page.reload();
    await page.getByRole('button', { name: 'You follow', exact: true }).waitFor({ timeout: 20000 });
    await visible(page, 'Wes only accepts messages from friends. Follow each other to write.');
    return page.getByRole('button', { name: 'Message', exact: true }).isDisabled();
  });
  await step('Wes follows back from Uma\'s profile → friends on the server; Uma is told; Uma\'s open profile of Wes lets her write, no reload', async () => {
    await wesPage.goto(`${BASE}/person/${uma.id}`);
    await wesPage.getByRole('button', { name: 'Follow back', exact: true }).click({ timeout: 20000 });
    await wesPage.getByRole('button', { name: 'You follow', exact: true }).waitFor({ timeout: 15000 });
    for (let i = 0; i < 20 && (await friendRow(uma.id, wes.id))?.status !== 'accepted'; i++) await wesPage.waitForTimeout(500);
    const row = await friendRow(uma.id, wes.id);
    if (row?.status !== 'accepted') throw new Error(`friendship ${row?.status}`);
    for (let i = 0; i < 30; i++) {
      if (!(await page.getByRole('button', { name: 'Message', exact: true }).isDisabled())) break;
      await page.waitForTimeout(500);
    }
    const [n] = await sql(`select count(*)::int as n from public.notifications where user_id = '${uma.id}' and kind = 'NEW_FOLLOWER'
      and payload ->> 'from' = '${wes.id}' and payload ->> 'mutual' = 'true'`);
    return n.n === 1 && !(await page.getByRole('button', { name: 'Message', exact: true }).isDisabled());
  });
  let wesDm = null;
  const hello = `Salut, comment vas-tu ? ${run}`;
  await step('Uma taps Message (twice) → one private chat; she sends "Salut, comment vas-tu ?" → stored, sender Uma', async () => {
    const msg = page.getByRole('button', { name: 'Message', exact: true });
    await Promise.all([msg.click(), msg.click({ timeout: 1500 }).catch(() => undefined)]);
    await page.waitForURL(/\/messages\/[0-9a-f-]{36}/, { timeout: 20000 });
    wesDm = page.url().split('/messages/')[1].split('?')[0];
    const [c] = await sql(`select count(*)::int as n from public.conversations c where c.kind = 'direct'
      and exists (select 1 from public.conversation_members m where m.conversation_id = c.id and m.user_id = '${uma.id}')
      and exists (select 1 from public.conversation_members m where m.conversation_id = c.id and m.user_id = '${wes.id}')`);
    if (c.n !== 1) throw new Error(`${c.n} private chats`);
    await wesPage.goto(`${BASE}/messages/${wesDm}`);
    await visible(wesPage, 'Private · see profile', 20000);
    await page.getByPlaceholder('Message').fill(hello);
    await page.getByRole('button', { name: 'Send', exact: true }).click();
    for (let i = 0; i < 30; i++) {
      const [m] = await sql(`select sender_id from public.messages where conversation_id = '${wesDm}' and body = '${hello.replace(/'/g, "''")}'`);
      if (m) return m.sender_id === uma.id;
      await page.waitForTimeout(500);
    }
    return false;
  });
  await step('… it appears live in Wes\'s open chat; Wes replies in her app → it appears live in Uma\'s', async () => {
    await visible(wesPage, hello, 20000);
    await wesPage.getByPlaceholder('Message').fill(`Très bien, et toi ? ${run}`);
    await wesPage.getByRole('button', { name: 'Send', exact: true }).click();
    await visible(page, `Très bien, et toi ? ${run}`, 20000);
    return true;
  });
  await step('… both messages are still there after closing and reopening (reload, both sides)', async () => {
    await page.reload();
    await wesPage.reload();
    await visible(page, hello, 20000);
    await visible(page, `Très bien, et toi ? ${run}`, 20000);
    await visible(wesPage, hello, 20000);
    return true;
  });
  await step('A third member (Xan) cannot read Uma and Wes\'s chat, their request or Wes\'s notifications', async () => {
    const msgs = must(await xanSb.from('messages').select('id').eq('conversation_id', wesDm));
    const fr = must(await xanSb.from('friendships').select('user_a').or(`user_a.eq.${wes.id},user_b.eq.${wes.id}`));
    const notes = must(await xanSb.from('notifications').select('id').eq('user_id', wes.id));
    const write = await xanSb.from('messages').insert({ conversation_id: wesDm, sender_id: xan.id, body: 'intrusion' });
    const dm = await xanSb.rpc('open_direct', { p_user: wes.id });
    return msgs.length === 0 && fr.length === 0 && notes.length === 0 && Boolean(write.error) && Boolean(dm.error);
  });
  await step('Xan follows Uma → Uma follows back from Xan\'s profile: friends; then Uma unfollows → no longer friends, Xan\'s follow stays', async () => {
    must(await xanSb.rpc('follow_user', { p_user: uma.id }));
    await page.goto(`${BASE}/person/${xan.id}`);
    await page.getByRole('button', { name: 'Follow back', exact: true }).click({ timeout: 20000 });
    for (let i = 0; i < 20 && (await friendRow(uma.id, xan.id))?.status !== 'accepted'; i++) await page.waitForTimeout(500);
    if ((await friendRow(uma.id, xan.id))?.status !== 'accepted') return false;
    await page.getByRole('button', { name: 'You follow', exact: true }).click({ timeout: 15000 });
    await page.getByRole('button', { name: 'Follow back', exact: true }).waitFor({ timeout: 20000 });
    for (let i = 0; i < 20 && (await friendRow(uma.id, xan.id)); i++) await page.waitForTimeout(500);
    return !(await friendRow(uma.id, xan.id)) && (await follows(xan.id, uma.id)) === 1 && (await follows(uma.id, xan.id)) === 0;
  });
  await wesPage.context().close();

  // ───────── Profile v2: identity, counts, tabs, @username, settings ─────────
  const handle = `uma.${run}`.slice(0, 24);
  await step('Edit profile: @username is checked live, saved on the server, shown on the profile after a reload', async () => {
    await page.goto(`${BASE}/edit-profile`);
    await page.getByLabel('Username', { exact: true }).fill(handle);
    await visible(page, `@${handle} is available`, 15000);
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    for (let i = 0; i < 20; i++) {
      const [row] = await sql(`select username from public.profiles where id = '${uma.id}'`);
      if (row?.username === handle) break;
      await page.waitForTimeout(500);
    }
    await page.goto(`${BASE}/profile`);
    await page.reload();
    await visible(page, `@${handle}`, 20000);
    await visible(page, `Building things in Bali ${run}`);
    return true;
  });
  await step('… a taken @username is refused before saving (Vera tries Uma\'s)', async () => {
    const free = must(await veraSb.rpc('username_available', { p_username: handle }));
    const { error } = await veraSb.from('profiles').update({ username: handle }).eq('id', vera.id);
    return free === false && Boolean(error);
  });
  await step('Own profile: Followers and Following match the server, no Friends counter; the lists open (Wes, a mutual follow, in both)', async () => {
    const [c] = await sql(`select (select count(*)::int from public.follows where followee_id = '${uma.id}') as followers,
      (select count(*)::int from public.follows where follower_id = '${uma.id}') as following`);
    await page.goto(`${BASE}/profile`);
    await page.getByLabel(`${c.followers} Followers`).first().waitFor({ timeout: 20000 });
    await page.getByLabel(`${c.following} Following`).first().waitFor({ timeout: 5000 });
    const friendsCounter = await page.getByLabel(/^\d+ Friends?$/).count();
    await page.getByLabel(`${c.followers} Followers`).first().click();
    await visible(page, 'Wes', 15000);
    await page.goto(`${BASE}/profile`);
    await page.getByLabel(`${c.following} Following`).first().click({ timeout: 20000 });
    await visible(page, 'Wes', 15000);
    return friendsCounter === 0 && c.followers >= 2 && c.following >= 1;
  });
  // Profiles show only the app space's own content (owner decision, features/universe): the Bali Girls
  // community is women-only, so its posts, Uma's membership and the playdate are IRLY Girl's, shown in
  // IRLY Girl and never in IRLY Mixte.
  await step('In IRLY Mixte, Uma\'s profile shows none of her IRLY Girl posts', async () => {
    await backToMixte(page);
    await page.goto(`${BASE}/profile`);
    await visible(page, 'Your communities, plans and posts in IRLY Mixte', 20000);
    // « My posts » of the recap has read the server (no post of this space).
    await visible(page, 'No post here yet', 20000);
    return (await page.getByText(`Hello girls ${run}`).filter({ visible: true }).count()) === 0;
  });
  await step('Posts tab (IRLY Girl): Uma\'s own post is on her profile, Vera\'s is not', async () => {
    await enterGirl(page);
    await page.goto(`${BASE}/profile`);
    await visible(page, `Hello girls ${run}`, 20000);
    return !(await page.getByText(`Live from Vera ${run}`).first().isVisible().catch(() => false));
  });
  await step('… and on Vera\'s profile it is the other way round', async () => {
    await page.goto(`${BASE}/person/${vera.id}`);
    await visible(page, `Live from Vera ${run}`, 20000);
    return !(await page.getByText(`Hello girls ${run}`).first().isVisible().catch(() => false));
  });
  // What each space lists, from the server: the activity's universe (private.activity_universe), Network by its women-only side.
  const profileActs = async () => sql(`select a.title, case when a.creator_id = '${uma.id}' then 'created' else 'joined' end as role,
      case when private.activity_universe(a.id) in ('girl', 'mom') or (private.activity_universe(a.id) = 'network' and a.girl_only) then 'girl' else 'mixte' end as space
    from public.activities a where a.creator_id = '${uma.id}'
      or exists (select 1 from public.activity_participants x where x.activity_id = a.id and x.user_id = '${uma.id}' and x.status = 'going')`);
  const activitiesTab = async (space) => {
    const acts = (await profileActs()).filter((a) => a.space === space);
    const created = acts.filter((a) => a.role === 'created');
    const joined = acts.filter((a) => a.role === 'joined');
    await page.goto(`${BASE}/profile`);
    await page.getByRole('tab', { name: 'Activities', exact: true }).first().click();
    await page.getByRole('tab', { name: `Created · ${created.length}`, exact: true }).first().waitFor({ timeout: 15000 });
    await page.getByRole('tab', { name: `Joined · ${joined.length}`, exact: true }).first().waitFor({ timeout: 5000 });
    if (created.length) await visible(page, created[0].title, 15000);
    else await visible(page, 'You have not organised anything yet', 15000);
    await page.getByRole('tab', { name: /^Joined/ }).first().click();
    if (joined.length) await visible(page, joined[0].title, 15000);
    else await visible(page, 'You have not joined an activity yet', 15000);
    return acts;
  };
  await step('Activities tab (IRLY Girl): Created and Joined match the server (the playdate is there)', async () => {
    const acts = await activitiesTab('girl');
    return acts.some((a) => a.role === 'created' && a.title.startsWith('Playdate'));
  });
  // Shown as « Bali Girls »: a run stamp is never part of a shown title (src/features/community/name.ts).
  await step('My recap (IRLY Girl): the women-only community is under My communities, with its card', async () => {
    await page.goto(`${BASE}/profile`);
    await visible(page, 'Your communities, plans and posts in IRLY Girl', 20000);
    await page.getByRole('link', { name: /^Bali Girls, IRLY Girl\b/ }).first().waitFor({ timeout: 15000 });
    return true;
  });
  await step('… back in IRLY Mixte: neither the community nor the playdate is on her profile; Created and Joined match the server', async () => {
    await backToMixte(page);
    const acts = await activitiesTab('mixte');
    if (acts.some((a) => a.title.startsWith('Playdate'))) throw new Error('the server classed the playdate as Mixte');
    if (await page.getByText('Playdate · Echo Beach').filter({ visible: true }).count()) throw new Error('the playdate is on her IRLY Mixte profile');
    await visible(page, 'My communities', 15000);
    return (await page.getByRole('link', { name: /^Bali Girls, / }).count()) === 0;
  });
  await step('Lives tab: an honest empty state when Uma has no live post', async () => {
    const [n] = await sql(`select count(*)::int as n from public.irl_posts where author_id = '${uma.id}'`);
    await page.getByRole('tab', { name: 'Lives', exact: true }).first().click();
    if (n.n === 0) await visible(page, 'You are not live', 15000);
    return true;
  });
  await step('Someone else\'s profile: the … menu offers Share, Report and Block (no personal settings)', async () => {
    await page.goto(`${BASE}/person/${vera.id}`);
    await page.getByLabel('More actions').first().click();
    await visible(page, 'Share profile', 10000);
    await visible(page, 'Report');
    await visible(page, 'Block Vera');
    return !(await page.getByLabel('Settings').first().isVisible().catch(() => false));
  });
  await step('Gear → Settings: every section is there; Language → Français changes the app and stays after a reload', async () => {
    await page.goto(`${BASE}/profile`);
    await page.getByLabel('Settings').first().click();
    await page.waitForURL(/\/preferences/, { timeout: 15000 });
    for (const s of ['My account', 'Privacy', 'Notifications', 'Security', 'Language & preferences', 'Help & support', 'Legal']) await visible(page, s, 10000);
    await page.getByText('Language', { exact: true }).first().click();
    await page.getByRole('radio', { name: 'Français' }).click();
    await visible(page, 'Mon compte', 10000);
    await page.reload();
    await visible(page, 'Mon compte', 20000);
    await page.getByText('Langue', { exact: true }).first().click();
    await page.getByRole('radio', { name: 'English' }).click();
    await visible(page, 'My account', 10000);
    return true;
  });

  // ───────── Messaging & social: profiles, follows, photos, groups ─────────
  // Vera accepts messages from people she shares a community with.
  await sql(`insert into public.safety_settings (user_id, who_can_message) values ('${vera.id}', 'everyone') on conflict (user_id) do update set who_can_message = 'everyone'`);
  const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAAG0lEQVR42mP8z8BQz0AEYBxVSFUAAApzAf/3Kt4wAAAAAElFTkSuQmCC', 'base64');
  await step('Vera\'s profile opens from the app (a real member, not example data)', async () => {
    await page.goto(`${BASE}/person/${vera.id}`);
    await visible(page, 'Followers', 20000);
    await visible(page, 'Vera');
    return true;
  });
  await step('Follow → recorded once on the server, the button says You follow, Vera has 1 follower', async () => {
    await page.getByRole('button', { name: 'Follow', exact: true }).click();
    await visible(page, 'You follow', 15000);
    const [f] = await sql(`select count(*)::int as n from public.follows where follower_id = '${uma.id}' and followee_id = '${vera.id}'`);
    const prof = must(await veraSb.rpc('public_profile', { p_user: vera.id }))[0];
    const [n] = await sql(`select count(*)::int as n from public.notifications where user_id = '${vera.id}' and kind = 'NEW_FOLLOWER'`);
    return f.n === 1 && prof.followers === 1 && n.n === 1;
  });
  await step('… still following after a reload; the followers list shows Uma', async () => {
    await page.reload();
    await visible(page, 'You follow', 20000);
    // « 1 Follower », « 2 Followers »: the word agrees with the number (MemberProfileView Count).
    await page.getByRole('button', { name: /^\d+ Followers?$/ }).first().click();
    // Uma sees herself in Vera's followers, shown as "You".
    await visible(page, 'You', 15000);
    return true;
  });
  await step('Unfollow → no follow left, no duplicate', async () => {
    await page.goto(`${BASE}/person/${vera.id}`);
    await page.getByRole('button', { name: 'You follow', exact: true }).first().click();
    for (let i = 0; i < 20; i++) {
      const [f] = await sql(`select count(*)::int as n from public.follows where follower_id = '${uma.id}' and followee_id = '${vera.id}'`);
      if (f.n === 0) return true;
      await page.waitForTimeout(500);
    }
    return false;
  });
  let dmId = null;
  await step('Message from the profile → the private chat opens with Vera\'s name in the header', async () => {
    await page.getByRole('button', { name: 'Message', exact: true }).click();
    await page.waitForURL(/\/messages\/[0-9a-f-]{36}/, { timeout: 20000 });
    dmId = page.url().split('/messages/')[1].split('?')[0];
    await visible(page, 'Private · see profile', 15000);
    return true;
  });
  await step('Uma sends a photo (pick, preview, send) → stored and on the server; still there after a reload', async () => {
    await page.getByRole('button', { name: 'Send a photo' }).click();
    const [chooser] = await Promise.all([page.waitForEvent('filechooser', { timeout: 15000 }), page.getByRole('button', { name: 'Choose from my photos' }).click()]);
    await chooser.setFiles({ name: 'court.png', mimeType: 'image/png', buffer: PNG });
    await page.getByRole('button', { name: 'Send the photo' }).click({ timeout: 15000 });
    let row = null;
    for (let i = 0; i < 40 && !row; i++) {
      [row] = await sql(`select id, media_path from public.messages where conversation_id = '${dmId}' and kind = 'photo' and sender_id = '${uma.id}' order by created_at desc limit 1`);
      if (!row) await page.waitForTimeout(500);
    }
    if (!row?.media_path) return false;
    await page.reload();
    await page.locator('img[aria-label="Photo"], [aria-label="Photo"] img, img').filter({ visible: true }).first().waitFor({ timeout: 20000 });
    globalThis.__dmPhoto = row.media_path;
    return true;
  });
  await step('… Vera (member of the chat) can open the photo; Vera receives it in her inbox as a photo', async () => {
    const { data, error } = await veraSb.storage.from('chat-media').createSignedUrl(globalThis.__dmPhoto, 60);
    const inbox = must(await veraSb.rpc('my_conversations'));
    const c = inbox.find((x) => x.conversation_id === dmId);
    return !error && Boolean(data?.signedUrl) && c?.last_kind === 'photo';
  });
  await step('Tap the header → Vera\'s profile; Back → the same chat with its history', async () => {
    await page.getByRole('button', { name: /Open Vera’s profile/ }).first().click();
    await visible(page, 'Followers', 15000);
    await page.goBack();
    await page.waitForURL(new RegExp(`/messages/${dmId}`), { timeout: 15000 });
    await visible(page, 'Private · see profile', 15000);
    return true;
  });
  await step('Network cut while sending a photo → "Not sent · Retry"; back online, Retry → exactly one photo message', async () => {
    await page.goto(`${BASE}/messages/${dmId}`);
    await visible(page, 'Private · see profile', 15000);
    const [{ n: before }] = await sql(`select count(*)::int as n from public.messages where conversation_id = '${dmId}' and kind = 'photo'`);
    await page.getByRole('button', { name: 'Send a photo' }).click();
    const [chooser] = await Promise.all([page.waitForEvent('filechooser', { timeout: 15000 }), page.getByRole('button', { name: 'Choose from my photos' }).click()]);
    await chooser.setFiles({ name: 'offline.png', mimeType: 'image/png', buffer: PNG });
    await page.context().setOffline(true);
    await page.getByRole('button', { name: 'Send the photo' }).click({ timeout: 15000 });
    await visible(page, 'Not sent · Retry', 20000);
    await page.context().setOffline(false);
    await page.waitForTimeout(1500);
    await page.getByRole('button', { name: 'Not sent. Retry' }).first().click();
    for (let i = 0; i < 40; i++) {
      const [{ n }] = await sql(`select count(*)::int as n from public.messages where conversation_id = '${dmId}' and kind = 'photo'`);
      if (n === before + 1) {
        await page.waitForTimeout(2000);
        const [{ n: after }] = await sql(`select count(*)::int as n from public.messages where conversation_id = '${dmId}' and kind = 'photo'`);
        return after === before + 1;
      }
      await page.waitForTimeout(500);
    }
    return false;
  });
  // Group chats were removed on 2026-11-06 (migration 20261109050000): their door says so, the server refuses one.
  await step('Group chats: /group/new says they are no longer available, create_group is refused, Messages has no Groups tab', async () => {
    await page.goto(`${BASE}/group/new`);
    await visible(page, 'Group chats are no longer available', 20000);
    const refused = (await veraSb.rpc('create_group', { p_title: `Padel crew ${run}`, p_members: [uma.id] })).error;
    await page.goto(`${BASE}/messages`);
    const groupsTab = await page.getByRole('tab', { name: /^Groups/ }).count();
    return Boolean(refused) && groupsTab === 0;
  });
  let photoClub = null;
  await step('Community: Vera creates one, Uma joins → its chat is under Communities with the community\'s photo', async () => {
    photoClub = must(await veraSb.rpc('create_community', { p_name: `Photo club ${run}`, p_city: 'bali' }));
    const cover = `${vera.id}/c1-${run}.png`;
    must(await veraSb.storage.from('activity-photos').upload(cover, PNG, { contentType: 'image/png', upsert: true }));
    must(await veraSb.rpc('set_community_cover', { p_community: photoClub, p_path: cover }));
    await page.goto(`${BASE}/c/${photoClub}`);
    await page.getByRole('button', { name: 'Join the community' }).click();
    await visible(page, 'Open chat', 20000);
    await page.goto(`${BASE}/messages`);
    await page.getByRole('tab', { name: /^Communities/ }).click();
    await visible(page, `Photo club ${run}`, 20000);
    try {
      await page.locator(`img[src*="c1-${run}"]`).first().waitFor({ timeout: 20000 });
    } catch (e) {
      // Where the photo got lost: the community row, Uma's inbox row, the pictures on screen.
      const com = await sql(`select cover_path, deleted_at from public.communities where id = '${photoClub}'`);
      const inbox = await sql(`select set_config('request.jwt.claims', '{"sub":"${uma.id}","role":"authenticated"}', true); select conversation_id, kind, title, photo_path, photo_bucket from public.my_conversations() where title like 'Photo club%'`);
      const imgs = await page.locator('img').evaluateAll((els) => els.map((el) => el.getAttribute('src')?.slice(0, 120)));
      const paths = await sql(`select set_config('request.jwt.claims', '{"sub":"${uma.id}","role":"authenticated"}', true); select title, photo_path from public.my_conversations()`);
      const umaSb = createClient(URL_, KEY, { auth: { persistSession: false, autoRefreshToken: false } });
      await umaSb.auth.signInWithPassword({ email: uma.email, password: PASSWORD });
      const one = await umaSb.storage.from('activity-photos').createSignedUrls([cover], 60);
      const all = await umaSb.storage.from('activity-photos').createSignedUrls(paths.map((r) => r.photo_path).filter(Boolean), 60);
      const pol = await sql(`select qual from pg_policies where schemaname = 'storage' and policyname = 'activity_photos_read'`);
      console.log(`   diag one: ${JSON.stringify(one).slice(0, 400)}\n   diag all: ${JSON.stringify(all).slice(0, 900)}\n   diag paths: ${JSON.stringify(paths)}\n   diag policy: ${JSON.stringify(pol).slice(0, 600)}`);
      console.log(`   diag community: ${JSON.stringify(com)}\n   diag inbox: ${JSON.stringify(inbox)}\n   diag imgs: ${JSON.stringify(imgs)}`);
      throw e;
    }
    return true;
  });
  await step('… Vera renames the community → the chat\'s name follows in Uma\'s open list, no reload', async () => {
    must(await veraSb.from('communities').update({ name: `Photo club ${run} Bali` }).eq('id', photoClub));
    await visible(page, `Photo club ${run} Bali`, 25000);
    must(await veraSb.rpc('delete_community', { p_community: photoClub }));
    return true;
  });

  // ───────── 1. Paths: every screen opens ─────────
  const areas = (await sql(`select id from public.areas where city_id = 'bali' order by sort`)).map((r) => r.id);
  const sections = ['visa', 'housing', 'banking', 'sim', 'internet', 'transport', 'healthcare', 'insurance', 'schools', 'childcare', 'work', 'coworking', 'business', 'accounting', 'tax', 'legal', 'real_estate', 'moving', 'pets', 'services'];
  const categories = ['sport', 'networking', 'food', 'travel', 'outdoor', 'shopping', 'culture', 'entertainment', 'nightlife', 'wellness', 'animals', 'family', 'creative', 'learning', 'girl'];
  const kinds = ['padel', 'football', 'tennis', 'running', 'yoga', 'surf', 'hiking', 'wellness', 'beach', 'networking'];
  const places = (await sql(`select slug from public.places where city_id = 'bali' limit 8`)).map((r) => r.slug);
  const screens = [
    '/', '/discover', '/soon/pro', '/soon/bonplan', '/soon/visa', '/soon/location', '/live', '/map', '/messages', '/profile', '/preferences', '/social', '/account', '/assistant', '/business', '/calendar', '/communities',
    '/community/new', '/design-system', '/eat', '/events', '/match', '/notifications', '/saved', '/services', '/settings', '/activities',
    '/network', '/network/profile', `/network/${vera.id}`, '/group/new', `/follows/${vera.id}`, `/person/${vera.id}`, '/bali', '/bali/move', '/bali/quiz', '/bali/test', '/girl', '/girl/moving', `/a/${actId}`, `/messages/${conv}`, `/c/${girlsId}`,
    `/comments?type=activity&id=${actId}`, `/share?type=activity&id=${actId}&title=x`, '/person/p-kadek',
    ...areas.map((a) => `/bali/area/${a}`),
    ...sections.map((s) => `/bali/guide/${s}`),
    ...categories.map((c) => `/category/${c}`),
    ...kinds.map((k) => `/activities/${k}`),
    ...places.map((p) => `/place/${p}`),
  ];
  // Doors that land on Home by design: /girl switches the app to IRLY Girl and shows its Home
  // (src/app/girl/index.tsx); the design system is a screen of demo and development builds only.
  const HOME_BY_DESIGN = new Set(['/girl', '/design-system']);
  const bounced = [];
  const crashed = [];
  const blank = [];
  for (const route of screens) {
    const before = page.errors.length;
    await page.goto(BASE + route);
    await page.waitForTimeout(900);
    const want = route.split('?')[0];
    const got = new URL(page.url()).pathname;
    if (want !== '/' && got === '/' && !HOME_BY_DESIGN.has(route)) bounced.push(`${route} → ${got}`);
    if (page.errors.length > before) crashed.push(`${route}: ${page.errors.slice(before).join(' | ').slice(0, 160)}`);
    // A screen may show only a spinner while it loads: give it a few seconds before calling it blank.
    let text = await page.evaluate(() => document.body.innerText.trim().length);
    for (let i = 0; text < 20 && i < 10; i++) {
      await page.waitForTimeout(500);
      text = await page.evaluate(() => document.body.innerText.trim().length);
    }
    if (text < 20) blank.push(route);
  }
  await backToMixte(page).catch(() => undefined);
  await step(`all ${screens.length} screens open on their own path (no bounce to Home)`, async () => {
    if (bounced.length) throw new Error(bounced.join(', '));
    return true;
  });
  await step('no screen crashes', async () => {
    if (crashed.length) throw new Error(crashed.join(' ; '));
    return true;
  });
  await step('no blank screen', async () => {
    if (blank.length) throw new Error(blank.join(', '));
    return true;
  });

  // ───────── 2. Errors: server unreachable ─────────
  const before = page.errors.length;
  await page.route(/supabase\.co\/(rest|realtime)/, (r) => r.abort('internetdisconnected'));
  await step('offline: restaurants say they could not load', async () => (await page.goto(`${BASE}/eat`), await visible(page, 'Could not load restaurants'), true));
  await step('offline: visa guide says it could not load', async () => (await page.goto(`${BASE}/bali/guide/visa`), await visible(page, 'Could not load this guide'), true));
  await step('offline: Bali hub says the area guide could not load', async () => (await page.goto(`${BASE}/bali`), await visible(page, 'Could not load the area guide'), true));
  await step('offline: calendar says IRLY is unreachable (not "nothing planned")', async () => (await page.goto(`${BASE}/calendar`), await visible(page, 'reach IRLY right now'), true));
  await step('offline: activity page says IRLY is unreachable (not "no longer available")', async () => (await page.goto(`${BASE}/a/${actId}`), await visible(page, 'reach IRLY right now'), true));
  await step('offline: Try again works once back online', async () => {
    await page.unroute(/supabase\.co\/(rest|realtime)/);
    await page.getByRole('button', { name: 'Try again' }).click();
    await visible(page, 'This activity was cancelled');
    return true;
  });
  await step('offline: no crash while the server was unreachable', async () => {
    const errs = page.errors.slice(before);
    if (errs.length) throw new Error(errs.join(' | ').slice(0, 300));
    return true;
  });
  await step('a refused like rolls back (heart off again) with a message', async () => {
    await page.route(/rest\/v1\/rpc\/(set_like|toggle_like)/, (r) => r.fulfill({ status: 500, contentType: 'application/json', body: '{"message":"server down"}' }));
    await page.goto(`${BASE}/a/${actId}`);
    await page.getByRole('button', { name: 'Like' }).first().click();
    await visible(page, 'server down', 10000);
    await page.getByRole('button', { name: 'Like' }).first().waitFor({ timeout: 5000 });
    await page.unroute(/rest\/v1\/rpc\/(set_like|toggle_like)/);
    return true;
  });
  // ───────── Phone notifications, server side, on the real backend ─────────
  // A made-up Expo token stands for Vera's phone. A real event (Uma sends a
  // friend request) must queue a push for Vera only, send it to Expo through
  // pg_net, read Expo's answer, and drop the token Expo does not know.
  // (A notification row is what every event writes; this one stands for a request.)
  const fakeToken = `ExponentPushToken[irly-e2e-${run}]`;
  await step('Push: a real event queues one push for the right person and sends it to Expo', async () => {
    must(await veraSb.rpc('register_push_token', { p_token: fakeToken, p_platform: 'ios', p_lang: 'en' }));
    // The same path every notification takes (notifications row → push trigger).
    await sql(`select private.notify('${vera.id}', 'FRIEND_REQUEST', jsonb_build_object('from', '${uma.id}'))`);
    for (let i = 0; i < 20; i++) {
      const rows = await sql(`select o.request_id, o.attempts, o.user_id from public.push_outbox o where o.token = '${fakeToken}'`);
      if (rows.length && rows.every((r) => r.user_id === vera.id) && rows.some((r) => r.request_id)) return true;
      await new Promise((r) => setTimeout(r, 3000));
    }
    const rows = await sql(`select request_id, attempts, error from public.push_outbox where token = '${fakeToken}'`);
    throw new Error(`push not sent: ${JSON.stringify(rows)} (pg_net: ${JSON.stringify(await sql(`select extname from pg_extension where extname in ('pg_net','pg_cron')`))})`);
  });
  await step('… Expo answers, the answer is read once, and a token Expo does not know is removed (no retry loop)', async () => {
    for (let i = 0; i < 30; i++) {
      const [{ handled }] = await sql(`select count(*) filter (where handled_at is not null)::int as handled from public.push_outbox where token = '${fakeToken}'`);
      if (handled > 0) {
        const rows = await sql(`select error, attempts from public.push_outbox where token = '${fakeToken}'`);
        const [{ left }] = await sql(`select count(*)::int as left from public.push_tokens where token = '${fakeToken}'`);
        console.log(`   Expo answer: ${JSON.stringify(rows)}, token left: ${left}`);
        return rows.every((r) => r.attempts <= 3) && (left === 0 || rows.some((r) => r.error !== 'DeviceNotRegistered'));
      }
      await new Promise((r) => setTimeout(r, 4000));
    }
    throw new Error('Expo answer never read (is pg_cron enabled?)');
  });
  await sql(`delete from public.push_tokens where token = '${fakeToken}'`).catch(() => null);

  // ───────── Last: Uma deletes her account from the app ─────────
  await step('Delete account (Settings → Delete account): server data gone, back to the start', async () => {
    await page.goto(`${BASE}/preferences`);
    await page.getByLabel('Delete account', { exact: true }).click();
    await page.getByRole('button', { name: 'Delete my account' }).click();
    await page.waitForURL(/welcome/, { timeout: 30000 });
    const [p] = await sql(`select count(*)::int as n from public.profiles where id = '${uma.id}'`);
    const [u] = await sql(`select count(*)::int as n from auth.users where id = '${uma.id}'`);
    const [m] = await sql(`select count(*)::int as n from public.messages where sender_id = '${uma.id}'`);
    if (p.n || u.n || m.n) throw new Error(`left behind: profile ${p.n}, user ${u.n}, messages ${m.n}`);
    // Files are removed by the storage purge (scripts/storage-purge.mjs, every 30 min), never by the database:
    // every file left in her folder must be on the purge list, then the purge removes them all.
    const [unqueued] = await sql(`select count(*)::int as n from storage.objects o where (storage.foldername(o.name))[1] = '${uma.id}'
      and not exists (select 1 from private.storage_cleanup q where q.bucket_id = o.bucket_id and q.name = o.name)`);
    if (unqueued.n) throw new Error(`${unqueued.n} file(s) left behind and not queued for the purge`);
    execFileSync(process.execPath, ['scripts/storage-purge.mjs'], { env: process.env, stdio: 'ignore', timeout: 120000 });
    const [f] = await sql(`select count(*)::int as n from storage.objects where (storage.foldername(name))[1] = '${uma.id}'`);
    if (f.n) throw new Error(`the purge left ${f.n} file(s) in her folder`);
    // The old session no longer works.
    const stored = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes('auth-token')).length);
    return stored === 0;
  });
  await shot('end');
  await browser.close();
}

// Regression guard: an account deleted while the app is still signed in to it makes the sign-in profile
// write fail on profiles_id_fkey (another run's cleanup did that when E2E runs overlapped). None may be
// recorded while this run's app was open.
async function noProfileFkey(since) {
  const [{ n }] = await sql(`select count(*)::int as n from public.analytics_events where name = 'SERVER_ERROR' and props->>'code' = 'profiles_id_fkey' and platform = 'web' and created_at >= '${since}'`);
  if (n === 0) {
    passed++;
    console.log('✓ no sign-in profile write refused by profiles_id_fkey during this run');
  } else {
    failed++;
    failures.push(`${n} sign-in profile write(s) refused by profiles_id_fkey during this run`);
    console.log(`✗ ${n} sign-in profile write(s) refused by profiles_id_fkey during this run`);
  }
}

const [{ started }] = await sql(`select now()::text as started`);
try {
  await main();
} catch (e) {
  failed++;
  failures.push(`setup: ${e instanceof Error ? e.message : e}`);
  console.log('✗ setup', e);
} finally {
  // Checked even when the run failed (a run whose accounts were deleted under it fails in setup).
  // The app flushes analytics every 4 s: let the last batch land.
  await new Promise((r) => setTimeout(r, 6000));
  await noProfileFkey(started).catch((e) => {
    failed++;
    failures.push(`profiles_id_fkey check: ${e instanceof Error ? e.message : e}`);
  });
  await cleanup();
  server.close();
}

console.log(`\n${passed} passed, ${failed} failed`);
if (failed) {
  console.log('Failed:\n- ' + failures.join('\n- '));
  process.exit(1);
}
