// Removes the accounts the automatic end-to-end tests left in production
// (asked by the owner on 2026-12-05). Scope, and nothing else:
// - accounts whose email ends with @irly.test (only the E2E scripts create
//   them; a real member cannot, the domain does not exist), each removed
//   through the app's own delete_my_account() (« Delete account » in
//   Settings), so their data goes the same way as any member's;
// - before that, the communities those accounts created that nobody else
//   joined, and the game tables where every player is such an account, as the
//   E2E scripts do themselves.
// Accounts of real members, the App Review account and their content are not
// read by any statement here. Without APPLY=1 it only counts.
const token = (process.env.SUPABASE_ACCESS_TOKEN || '').match(/sbp_[^\s"'`]+/)?.[0];
const ref = process.env.SUPABASE_PROJECT_REF || 'yqutcmgslwxcmnsqmhvy';
const apply = process.env.APPLY === '1';
// Deleting production data needs two switches: APPLY=1 and this exact phrase.
// See docs/OPERATIONS.md (« Running a production clean-up »).
if (apply && process.env.CONFIRM_PROD_DELETE !== 'yes-i-am-sure') {
  throw new Error('APPLY=1 also needs CONFIRM_PROD_DELETE=yes-i-am-sure: nothing deleted');
}
if (!token) throw new Error('SUPABASE_ACCESS_TOKEN is missing');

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

const KEEP = 'appreview@getirly.com';
const TEST = `email like '%@irly.test'`;
const ids = `select id from auth.users where ${TEST}`;
const tables = `select r.id from public.game_rooms r
  where exists (select 1 from public.game_participants p where p.room_id = r.id)
    and not exists (select 1 from public.game_participants p where p.room_id = r.id and p.user_id not in (${ids}))`;
// Only communities nobody else joined: one a real member is in is left to delete_my_account(), as in the app.
const communities = `select c.id from public.communities c where c.created_by in (${ids})
  and not exists (select 1 from public.community_members m where m.community_id = c.id and m.user_id not in (${ids}))`;
const count = async () =>
  (
    await sql(`select
      (select count(*) from auth.users)::int as accounts,
      (select count(*) from auth.users where ${TEST})::int as test_accounts,
      (select count(*) from auth.users where ${TEST} and created_at > now() - interval '2 hours')::int as test_accounts_under_2h,
      (select count(*) from (${communities}) c)::int as their_communities_without_other_members,
      (select count(*) from (${tables}) t)::int as their_game_tables`)
  )[0];

const before = await count();
console.log('before:', JSON.stringify(before));
const tests = await sql(`select id, email from auth.users where ${TEST} order by created_at`);
// Belt and braces: every row really is a test address, and the App Review account is not one of them.
if (tests.some((u) => u.email === KEEP || !/@irly\.test$/.test(u.email))) throw new Error('an account outside the test pattern was matched: stopping');

if (!apply) {
  console.log('\nDry run: nothing deleted. Run again with DELETE to delete.');
  process.exit(0);
}
if (before.test_accounts_under_2h > 0) {
  throw new Error('test accounts under two hours old: an end-to-end run may be using them. Nothing deleted; run again later.');
}

await sql(`delete from public.game_rooms where id in (${tables})`);
await sql(`delete from public.communities where id in (${communities})`);
let gone = 0;
for (const u of tests) {
  await sql(`do $$ begin
    perform set_config('request.jwt.claim.sub', '${u.id}', false);
    perform set_config('request.jwt.claims', json_build_object('sub', '${u.id}', 'role', 'authenticated')::text, false);
    perform public.delete_my_account();
    perform set_config('request.jwt.claim.sub', '', false);
    perform set_config('request.jwt.claims', '', false);
  end $$`);
  gone++;
}
console.log(`accounts deleted through delete_my_account(): ${gone}`);
const after = await count();
console.log('after:', JSON.stringify(after));
if (after.test_accounts !== 0) throw new Error(`${after.test_accounts} test accounts are still there`);
if (after.accounts !== before.accounts - before.test_accounts) throw new Error('the number of other accounts changed: check now');
console.log('the other accounts are all there: ' + after.accounts);
