/**
 * Where the latest builds stand at Apple (App Store Connect API, read only):
 * version, build number, processing state, TestFlight availability.
 * Env: ASC_KEY_ID, ASC_ISSUER_ID, ASC_APP_ID; key at ./asc-api-key.p8.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';

const KEY_ID = (process.env.ASC_KEY_ID || '').trim();
const ISSUER = (process.env.ASC_ISSUER_ID || '').trim();
const APP = (process.env.ASC_APP_ID || '').trim();
const p8 = fs.readFileSync('asc-api-key.p8', 'utf8').trim() + '\n';
const b64url = (b) => Buffer.from(b).toString('base64url');
const now = Math.floor(Date.now() / 1000);
const head = b64url(JSON.stringify({ alg: 'ES256', kid: KEY_ID, typ: 'JWT' }));
const body = b64url(JSON.stringify({ iss: ISSUER, iat: now, exp: now + 600, aud: 'appstoreconnect-v1' }));
const jwt = `${head}.${body}.${b64url(crypto.sign('sha256', Buffer.from(`${head}.${body}`), { key: p8, dsaEncoding: 'ieee-p1363' }))}`;

const res = await fetch(`https://api.appstoreconnect.apple.com/v1/builds?filter[app]=${APP}&sort=-uploadedDate&limit=5&include=buildBetaDetail,preReleaseVersion`, {
  headers: { Authorization: `Bearer ${jwt}` },
});
const data = await res.json();
if (!res.ok) throw new Error(JSON.stringify(data).slice(0, 500));
const inc = Object.fromEntries((data.included || []).map((x) => [`${x.type}:${x.id}`, x]));
for (const b of data.data) {
  const pre = inc[`preReleaseVersions:${b.relationships?.preReleaseVersion?.data?.id}`];
  const beta = inc[`buildBetaDetails:${b.relationships?.buildBetaDetail?.data?.id}`];
  console.log(
    `version ${pre?.attributes?.version ?? '?'} (${b.attributes.version}) · uploaded ${b.attributes.uploadedDate} · processing: ${b.attributes.processingState}` +
      ` · expired: ${b.attributes.expired} · internal TestFlight: ${beta?.attributes?.internalBuildState ?? '?'} · external: ${beta?.attributes?.externalBuildState ?? '?'}`,
  );
}

// TestFlight groups: who can test, and which builds each group gets.
// Email addresses are shortened in the log (j***@gmail.com).
const get = async (path) => {
  const r = await fetch(`https://api.appstoreconnect.apple.com${path}`, { headers: { Authorization: `Bearer ${jwt}` } });
  const j = await r.json();
  if (!r.ok) return { error: `${r.status} ${JSON.stringify(j.errors?.[0]?.detail ?? j).slice(0, 160)}` };
  return j;
};
const mask = (e = '') => e.replace(/^(.).*?(@.*)$/, '$1***$2');
const groups = await get(`/v1/apps/${APP}/betaGroups?limit=20`);
if (groups.error) console.log('TestFlight groups: could not read:', groups.error);
else if (!groups.data.length) console.log('TestFlight groups: NONE (no group, so nobody can see a build)');
for (const g of groups.data ?? []) {
  const testers = await get(`/v1/betaGroups/${g.id}/betaTesters?limit=50`);
  const builds = await get(`/v1/betaGroups/${g.id}/builds?limit=10`);
  console.log(`\nGroup "${g.attributes.name}" · ${g.attributes.isInternalGroup ? 'internal' : 'external'}${g.attributes.hasAccessToAllBuilds ? ' · gets every build automatically' : ''}`);
  console.log(`  testers: ${testers.error ?? (testers.data.length ? testers.data.map((t) => `${mask(t.attributes.email)} (${t.attributes.state ?? 'state ?'})`).join(', ') : 'NONE')}`);
  console.log(`  builds: ${builds.error ?? (builds.data.length ? builds.data.map((b) => b.attributes.version).join(', ') : 'NONE')}`);
}
const users = await get('/v1/users?limit=20');
console.log(`\nApp Store Connect users: ${users.error ?? users.data.map((u) => `${mask(u.attributes.username)} [${(u.attributes.roles || []).join('/')}]`).join(', ')}`);

// ADD_TEAM_TESTERS=1: every App Store Connect user of the team becomes a
// tester of the internal groups (internal testers must be team users).
if (process.env.ADD_TEAM_TESTERS === '1' && !users.error) {
  for (const g of (groups.data ?? []).filter((x) => x.attributes.isInternalGroup)) {
    for (const u of users.data) {
      const r = await fetch('https://api.appstoreconnect.apple.com/v1/betaTesters', {
        method: 'POST',
        headers: { Authorization: `Bearer ${jwt}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: {
            type: 'betaTesters',
            attributes: { email: u.attributes.username, firstName: u.attributes.firstName, lastName: u.attributes.lastName },
            relationships: { betaGroups: { data: [{ type: 'betaGroups', id: g.id }] } },
          },
        }),
      });
      const j = await r.json().catch(() => ({}));
      console.log(`add ${mask(u.attributes.username)} to "${g.attributes.name}": ${r.ok ? 'done, Apple emails an invitation' : `${r.status} ${JSON.stringify(j.errors?.[0]?.detail ?? j).slice(0, 200)}`}`);
    }
  }
}

// INVITE_EMAIL: invites that address to the App Store Connect team with the
// Developer role (needed to be an internal TestFlight tester). Once the
// invitation email is accepted, run again with ADD_TEAM_TESTERS=1.
const invite = (process.env.INVITE_EMAIL || '').trim().toLowerCase();
if (invite) {
  const r = await fetch('https://api.appstoreconnect.apple.com/v1/userInvitations', {
    method: 'POST',
    headers: { Authorization: `Bearer ${jwt}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      data: { type: 'userInvitations', attributes: { email: invite, firstName: 'IRLY', lastName: 'Team', roles: ['DEVELOPER'], allAppsVisible: true, provisioningAllowed: false } },
    }),
  });
  const j = await r.json().catch(() => ({}));
  console.log(`invite ${mask(invite)} to the team: ${r.ok ? 'sent, Apple emails an invitation to accept' : `${r.status} ${JSON.stringify(j.errors?.[0]?.detail ?? j).slice(0, 200)}`}`);
}

// CANCEL_INVITE_EMAIL: withdraws a pending team invitation (a mistyped address).
const cancel = (process.env.CANCEL_INVITE_EMAIL || '').trim().toLowerCase();
if (cancel) {
  const list = await get(`/v1/userInvitations?filter[email]=${encodeURIComponent(cancel)}&limit=5`);
  if (list.error || !list.data.length) console.log(`cancel ${mask(cancel)}: ${list.error ?? 'no pending invitation'}`);
  for (const inv of list.data ?? []) {
    const r = await fetch(`https://api.appstoreconnect.apple.com/v1/userInvitations/${inv.id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${jwt}` } });
    console.log(`cancel ${mask(cancel)}: ${r.ok ? 'invitation withdrawn' : r.status}`);
  }
}

// ITMS-90118 ("Invalid routing app setting"): a routing app coverage file
// attached to an App Store version while the binary does not declare itself a
// routing app. List each version's coverage file (read only). REMOVE_ROUTING_COVERAGE=1
// deletes it, only when asked: IRLY shows maps but gives no directions to other apps.
const versions = await get(`/v1/apps/${APP}/appStoreVersions?limit=10&include=routingAppCoverage`);
if (versions.error) console.log('\nApp Store versions: could not read:', versions.error);
else {
  const cov = Object.fromEntries((versions.included || []).filter((x) => x.type === 'routingAppCoverages').map((x) => [x.id, x]));
  console.log('\nApp Store versions and routing app coverage:');
  for (const v of versions.data) {
    const id = v.relationships?.routingAppCoverage?.data?.id;
    const c = id ? cov[id] : null;
    console.log(`  ${v.attributes.versionString} · ${v.attributes.appStoreState ?? v.attributes.appVersionState ?? '?'} · routing coverage: ${c ? `${c.attributes.fileName ?? 'file'} (${c.attributes.assetDeliveryState?.state ?? 'state ?'})` : 'none'}`);
    if (c && process.env.REMOVE_ROUTING_COVERAGE === '1') {
      const r = await fetch(`https://api.appstoreconnect.apple.com/v1/routingAppCoverages/${c.id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${jwt}` } });
      console.log(`    removed: ${r.ok ? 'yes' : `no (${r.status})`}`);
    }
  }
}

// The build each App Store version carries (read only): « none » on a version
// being prepared is why App Store Connect has nothing to submit. ATTACH_BUILD=<n>
// (the build number, e.g. 33) selects that build on the version being
// prepared whose version string is the build's own. It submits nothing: the
// version stays in « Prepare for Submission » until someone sends it for review.
/** The states in which a version can still be changed (a refused binary included). */
const EDITABLE = /PREPARE_FOR_SUBMISSION|DEVELOPER_REJECTED|REJECTED|METADATA_REJECTED|INVALID_BINARY/;
const attach = (process.env.ATTACH_BUILD || '').trim();
// RENAME_VERSION=<old>><new> (e.g. 3.0.0>3.0.1) changes the version string of
// the version being prepared: Apple refuses a binary whose version is not
// higher than the approved one (ITMS-90062), so the entry follows the new build.
const [renameFrom, renameTo] = (process.env.RENAME_VERSION || '').split('>').map((x) => x.trim());
if (!versions.error && renameFrom && renameTo) {
  for (const v of versions.data) {
    const state = v.attributes.appStoreState ?? v.attributes.appVersionState ?? '?';
    if (v.attributes.versionString !== renameFrom || !EDITABLE.test(state)) continue;
    const r = await fetch(`https://api.appstoreconnect.apple.com/v1/appStoreVersions/${v.id}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${jwt}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: { type: 'appStoreVersions', id: v.id, attributes: { versionString: renameTo } } }),
    });
    const j = r.ok ? {} : await r.json().catch(() => ({}));
    console.log(`\nRename ${renameFrom} (${state}) to ${renameTo}: ${r.ok ? 'done (nothing submitted)' : `${r.status} ${JSON.stringify(j.errors?.[0]?.detail ?? j).slice(0, 300)}`}`);
    if (r.ok) v.attributes.versionString = renameTo;
  }
}
if (!versions.error) {
  console.log('\nBuild selected on each App Store version:');
  for (const v of versions.data) {
    const b = await get(`/v1/appStoreVersions/${v.id}/build`);
    const state = v.attributes.appStoreState ?? v.attributes.appVersionState ?? '?';
    console.log(`  ${v.attributes.versionString} · ${state} · build: ${b.error ?? (b.data ? `${b.data.attributes.version} (encryption declared: ${b.data.attributes.usesNonExemptEncryption ?? 'not answered'})` : 'none')}`);
    if (!attach || !EDITABLE.test(state)) continue;
    const found = await get(`/v1/builds?filter[app]=${APP}&filter[version]=${encodeURIComponent(attach)}&filter[preReleaseVersion.version]=${encodeURIComponent(v.attributes.versionString)}&limit=1`);
    const build = found.data?.[0];
    if (!build) {
      console.log(`    attach ${attach}: no build ${attach} in version ${v.attributes.versionString}${found.error ? ` (${found.error})` : ''}`);
      continue;
    }
    if (build.attributes.processingState !== 'VALID' || build.attributes.expired) {
      console.log(`    attach ${attach}: not attached, the build is ${build.attributes.processingState}${build.attributes.expired ? ', expired' : ''}`);
      continue;
    }
    console.log(`    build ${attach}: minimum iOS ${build.attributes.minOsVersion ?? '?'} · encryption declared: ${build.attributes.usesNonExemptEncryption ?? 'not answered'}`);
    const r = await fetch(`https://api.appstoreconnect.apple.com/v1/appStoreVersions/${v.id}/relationships/build`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${jwt}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: { type: 'builds', id: build.id } }),
    });
    const j = r.ok ? {} : await r.json().catch(() => ({}));
    console.log(`    attach ${attach}: ${r.ok ? 'done, the version now carries this build (nothing submitted)' : `${r.status} ${JSON.stringify(j.errors?.[0]?.detail ?? j).slice(0, 300)}`}`);
  }
}
