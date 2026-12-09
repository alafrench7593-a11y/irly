/**
 * Features that exist in the code but are not open to members yet.
 *
 * One switch per feature, read everywhere the feature can be reached, so
 * turning it on later is this one line: navigation, routes and deep links
 * stay as they are.
 *
 * `matchIrly`: Match IRLY (people to meet, the disc in the middle of the
 * tab bar, /match). While it is off, /match and every link to it show the
 * coming-soon page (same page as /soon/match), the disc wears a « Soon »
 * tag, the "It's an IRLY match" celebration never plays and no Match
 * request reaches the server. IRLY Girl has its own matching and is NOT
 * affected by this switch.
 *
 * A build can open it for testing with EXPO_PUBLIC_MATCH_IRLY=on.
 *
 * `girlMatch`: IRLY Match inside IRLY Girl (the deck of women to meet, the
 * sections, your matches). While it is off, IRLY Girl shows « IRLY Match,
 * coming soon » in its place; plans, communities and posts stay open.
 * A build can open it with EXPO_PUBLIC_GIRL_MATCH=on.
 *
 * `homeGames`: the IRLY Games row on the Home. `homeExplore`: the « Explore
 * IRLY » doors on the Home. While off, the Home leaves the section out;
 * the pages behind (/games, help, news, spaces) are untouched and their
 * links still open. EXPO_PUBLIC_HOME_GAMES=on / EXPO_PUBLIC_HOME_EXPLORE=on.
 *
 * `homeIntro`: the sentence under the greeting that says what IRLY is for
 * (a visitor's own sentence, « Here for a few days? », is not concerned).
 * `homeSearch`: the search bar on the Home (/search itself stays, and the
 * Discover tab still searches). EXPO_PUBLIC_HOME_INTRO=on /
 * EXPO_PUBLIC_HOME_SEARCH=on.
 *
 * `homeFeed`: the news feed and its composer on the Home. While off the
 * Home leaves them out; the same feed and composer stay in the Live tab
 * (/live), and the tour of the Home skips its « post » step.
 * EXPO_PUBLIC_HOME_FEED=on.
 *
 * `homeForYou`: the « For you » rails on the Home (one rail per category,
 * « Networking · Meet people building something » among them). While off the
 * Home leaves them out; the categories, /category pages and Discover stay.
 * EXPO_PUBLIC_HOME_FOR_YOU=on.
 *
 * `communityPostsExtras`: on a community's Posts tab, the « coming up »
 * activities strip and the floating Publish button. While off the tab reads
 * like a group's page (who it is, « Write something », pinned posts, the
 * feed); the activities stay in their own tab and the composer still opens
 * the full editor for photos. EXPO_PUBLIC_COMMUNITY_POSTS_EXTRAS=on.
 *
 * `discoverTab`: Discover (people, activities, places, events and the city
 * guide's search) as the second tab. While off, that slot is Activities
 * (/agenda: search, filters, join, create); /discover and every link to it
 * stay as they are, and the tour skips its « profiles » step.
 * EXPO_PUBLIC_DISCOVER_TAB=on.
 */
export const FEATURES = {
  matchIrly: process.env.EXPO_PUBLIC_MATCH_IRLY === 'on',
  girlMatch: process.env.EXPO_PUBLIC_GIRL_MATCH === 'on',
  homeGames: process.env.EXPO_PUBLIC_HOME_GAMES === 'on',
  homeExplore: process.env.EXPO_PUBLIC_HOME_EXPLORE === 'on',
  homeIntro: process.env.EXPO_PUBLIC_HOME_INTRO === 'on',
  homeSearch: process.env.EXPO_PUBLIC_HOME_SEARCH === 'on',
  homeFeed: process.env.EXPO_PUBLIC_HOME_FEED === 'on',
  homeForYou: process.env.EXPO_PUBLIC_HOME_FOR_YOU === 'on',
  communityPostsExtras: process.env.EXPO_PUBLIC_COMMUNITY_POSTS_EXTRAS === 'on',
  discoverTab: process.env.EXPO_PUBLIC_DISCOVER_TAB === 'on',
} as const;

export type FeatureId = keyof typeof FEATURES;
