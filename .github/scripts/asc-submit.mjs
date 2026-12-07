/**
 * Sends one iOS version to Apple Review through the App Store Connect API, with the key
 * already in the secrets (the one asc-builds.mjs uses). Steps, each printed:
 *   1. the App Store version VERSION: the one that exists, else the version being prepared
 *      renamed, else a new one;
 *   2. waits until build BUILD of that version is processed by Apple (VALID), at most WAIT_MIN;
 *   3. selects that build on the version;
 *   4. writes « What's New » from .github/release-notes/<VERSION>/<locale>.txt (fr-FR for the
 *      French localizations, en-US for every other);
 *   5. the App Review information: kept when the version has it, else copied from the latest
 *      version that has it (contact and demo account; never printed);
 *   6. CONFIRM=SUBMIT only: adds the version to a review submission and submits it, then prints
 *      the state Apple gives it (WAITING_FOR_REVIEW when it is in the queue).
 * Without CONFIRM=SUBMIT it stops after step 5: nothing is sent for review.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';

const KEY_ID = (process.env.ASC_KEY_ID || '').trim();
const ISSUER = (process.env.ASC_ISSUER_ID || '').trim();
const APP = (process.env.ASC_APP_ID || '').trim();
const VERSION = (process.env.VERSION || '').trim();
const BUILD = (process.env.BUILD || '').trim();
const WAIT_MIN = Number(process.env.WAIT_MIN || 90);
const SUBMIT = process.env.CONFIRM === 'SUBMIT';
const p8 = fs.readFileSync('asc-api-key.p8', 'utf8').trim() + '\n';
if (!/^\d+\.\d+\.\d+$/.test(VERSION)) throw new Error(`VERSION must look like 3.0.3, got « ${VERSION} »`);

const b64url = (b) => Buffer.from(b).toString('base64url');
/** A fresh token for each call: a wait for Apple's processing outlives one token (20 min at most). */
function token() {
  const now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: 'ES256', kid: KEY_ID, typ: 'JWT' }));
  const body = b64url(JSON.stringify({ iss: ISSUER, iat: now, exp: now + 600, aud: 'appstoreconnect-v1' }));
  return `${head}.${body}.${b64url(crypto.sign('sha256', Buffer.from(`${head}.${body}`), { key: p8, dsaEncoding: 'ieee-p1363' }))}`;
}
async function api(method, path, data) {
  const r = await fetch(`https://api.appstoreconnect.apple.com${path}`, {
    method,
    headers: { Authorization: `Bearer ${token()}`, 'Content-Type': 'application/json' },
    body: data ? JSON.stringify({ data }) : undefined,
  });
  const text = await r.text();
  const j = text ? JSON.parse(text) : {};
  if (!r.ok) {
    const e = j.errors?.[0];
    throw new Error(`${method} ${path.split('?')[0]}: ${r.status} ${e?.code ?? ''} ${e?.detail ?? text.slice(0, 300)}`);
  }
  return j;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const stateOf = (v) => v.attributes.appStoreState ?? v.attributes.appVersionState ?? '?';
const EDITABLE = /PREPARE_FOR_SUBMISSION|DEVELOPER_REJECTED|REJECTED|METADATA_REJECTED|INVALID_BINARY/;

// 1. The version.
const versions = (await api('GET', `/v1/apps/${APP}/appStoreVersions?filter[platform]=IOS&limit=20`)).data;
console.log('App Store versions:', versions.map((v) => `${v.attributes.versionString} (${stateOf(v)})`).join(', ') || 'none');
let version = versions.find((v) => v.attributes.versionString === VERSION);
if (!version) {
  const prep = versions.find((v) => EDITABLE.test(stateOf(v)));
  if (prep) {
    version = (await api('PATCH', `/v1/appStoreVersions/${prep.id}`, { type: 'appStoreVersions', id: prep.id, attributes: { versionString: VERSION } })).data;
    console.log(`1. version: ${prep.attributes.versionString} (being prepared) renamed to ${VERSION}`);
  } else {
    version = (
      await api('POST', '/v1/appStoreVersions', {
        type: 'appStoreVersions',
        attributes: { platform: 'IOS', versionString: VERSION },
        relationships: { app: { data: { type: 'apps', id: APP } } },
      })
    ).data;
    console.log(`1. version: ${VERSION} created`);
  }
} else console.log(`1. version: ${VERSION} exists (${stateOf(version)})`);
if (!EDITABLE.test(stateOf(version)) && stateOf(version) !== '?') {
  console.log(`   ${VERSION} is ${stateOf(version)}: it can no longer be changed here. Stopping.`);
  process.exit(stateOf(version) === 'WAITING_FOR_REVIEW' || stateOf(version) === 'IN_REVIEW' ? 0 : 1);
}

// 2. The build, once Apple has processed it.
const deadline = Date.now() + WAIT_MIN * 60_000;
let build;
for (;;) {
  const q = `/v1/builds?filter[app]=${APP}&filter[preReleaseVersion.version]=${encodeURIComponent(VERSION)}${BUILD ? `&filter[version]=${encodeURIComponent(BUILD)}` : ''}&sort=-uploadedDate&limit=1`;
  build = (await api('GET', q)).data?.[0];
  const st = build ? build.attributes.processingState : 'not uploaded yet';
  if (build && st === 'VALID' && !build.attributes.expired) break;
  if (build && (st === 'FAILED' || st === 'INVALID')) throw new Error(`build ${build.attributes.version} is ${st} at Apple`);
  if (Date.now() > deadline) throw new Error(`no processed build ${BUILD || ''} for ${VERSION} after ${WAIT_MIN} min (last: ${st})`);
  console.log(`2. waiting for build ${BUILD || '(latest)'} of ${VERSION}: ${st}`);
  await sleep(60_000);
}
console.log(`2. build ${build.attributes.version}: VALID · minimum iOS ${build.attributes.minOsVersion ?? '?'} · encryption declared: ${build.attributes.usesNonExemptEncryption ?? 'not answered'}`);
if (build.attributes.usesNonExemptEncryption == null) {
  // The app declares ITSAppUsesNonExemptEncryption = false (app.json); the answer matches it.
  await api('PATCH', `/v1/builds/${build.id}`, { type: 'builds', id: build.id, attributes: { usesNonExemptEncryption: false } });
  console.log('   encryption: answered « no », as the app declares');
}

// 3. Select it.
await api('PATCH', `/v1/appStoreVersions/${version.id}/relationships/build`, { type: 'builds', id: build.id });
console.log(`3. build ${build.attributes.version} selected on ${VERSION}`);

// 4. What's New.
const notes = (locale) => {
  const f = `.github/release-notes/${VERSION}/${locale.startsWith('fr') ? 'fr-FR' : 'en-US'}.txt`;
  return fs.existsSync(f) ? fs.readFileSync(f, 'utf8').trim() : '';
};
const locs = (await api('GET', `/v1/appStoreVersions/${version.id}/appStoreVersionLocalizations?limit=50`)).data;
for (const l of locs) {
  const text = notes(l.attributes.locale);
  if (!text) throw new Error(`no release notes file for ${VERSION} (${l.attributes.locale})`);
  await api('PATCH', `/v1/appStoreVersionLocalizations/${l.id}`, { type: 'appStoreVersionLocalizations', id: l.id, attributes: { whatsNew: text } });
  console.log(`4. What's New written for ${l.attributes.locale} (${text.length} characters)`);
}

// 5. App Review information.
const FIELDS = ['contactFirstName', 'contactLastName', 'contactPhone', 'contactEmail', 'demoAccountName', 'demoAccountPassword', 'demoAccountRequired', 'notes'];
const detailOf = async (id) => {
  try {
    return (await api('GET', `/v1/appStoreVersions/${id}/appStoreReviewDetail`)).data ?? null;
  } catch {
    return null;
  }
};
if (await detailOf(version.id)) console.log('5. App Review information: already on this version');
else {
  let source = null;
  for (const v of versions) {
    if (v.id === version.id) continue;
    source = await detailOf(v.id);
    if (source) break;
  }
  if (!source) throw new Error('no App Review information on any version to copy: it must be filled in App Store Connect once');
  const attributes = Object.fromEntries(FIELDS.filter((k) => source.attributes[k] != null).map((k) => [k, source.attributes[k]]));
  await api('POST', '/v1/appStoreReviewDetails', { type: 'appStoreReviewDetails', attributes, relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: version.id } } } });
  console.log(`5. App Review information copied from the previous version (${Object.keys(attributes).length} fields, demo account included: ${attributes.demoAccountName ? 'yes' : 'no'})`);
}

if (!SUBMIT) {
  console.log('\nReady. Nothing was sent for review (CONFIRM is not SUBMIT).');
  process.exit(0);
}

// 6. Submit.
const open = (await api('GET', `/v1/reviewSubmissions?filter[app]=${APP}&filter[platform]=IOS&filter[state]=READY_FOR_REVIEW&limit=5`)).data ?? [];
const submission =
  open[0] ??
  (await api('POST', '/v1/reviewSubmissions', { type: 'reviewSubmissions', attributes: { platform: 'IOS' }, relationships: { app: { data: { type: 'apps', id: APP } } } })).data;
const items = (await api('GET', `/v1/reviewSubmissions/${submission.id}/items?limit=20&include=appStoreVersion`)).data ?? [];
if (!items.some((i) => i.relationships?.appStoreVersion?.data?.id === version.id)) {
  await api('POST', '/v1/reviewSubmissionItems', {
    type: 'reviewSubmissionItems',
    relationships: { reviewSubmission: { data: { type: 'reviewSubmissions', id: submission.id } }, appStoreVersion: { data: { type: 'appStoreVersions', id: version.id } } },
  });
}
await api('PATCH', `/v1/reviewSubmissions/${submission.id}`, { type: 'reviewSubmissions', id: submission.id, attributes: { submitted: true } });
console.log(`6. submitted to App Review (submission ${submission.id.slice(0, 8)}…)`);
for (let i = 0; i < 10; i++) {
  const v = (await api('GET', `/v1/appStoreVersions/${version.id}`)).data;
  const s = (await api('GET', `/v1/reviewSubmissions/${submission.id}`)).data;
  console.log(`   ${VERSION} (build ${build.attributes.version}): version ${stateOf(v)} · submission ${s.attributes.state}`);
  if (stateOf(v) === 'WAITING_FOR_REVIEW' || s.attributes.state === 'WAITING_FOR_REVIEW') break;
  await sleep(30_000);
}
