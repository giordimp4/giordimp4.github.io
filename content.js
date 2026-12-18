/*
 * ✏️  EDIT THIS FILE to update your portfolio. Everything on the site comes from here.
 *
 * Videos: paste a TikTok, Instagram Reel or YouTube Shorts link into `url`, and the site
 * shows it as a playable video. Or put an .mp4 into the `videos` folder and write
 * url: 'videos/my-ad.mp4' (keep files under ~20 MB; GitHub refuses anything over 100 MB).
 *
 * Leave a list empty ([]) and its section hides itself.
 */
window.SITE = {
  name: 'Giordi',
  handle: 'giordi.mp4',
  email: 'giordi.mp4@protonmail.com',
  role: 'UGC creator · AI tools · side hustles',

  headline: 'Made to be watched.',
  intro:
    "I'm Giordi. I make short-form and long-form videos for apps, AI tools and products, the way real people talk about them. 9‑to‑5 by day, creating on the side, and I test everything I talk about.",

  // a PDF in this folder, e.g. 'media-kit.pdf'. Leave '' to hide the button.
  mediaKit: '',

  // shown in the phone on the right of the top section: an .mp4 in /videos, or '' for the animated placeholder
  heroVideo: 'videos/hero.mp4?v=2',
  heroPoster: 'images/hero.jpg?v=2',
  // what plays in the phone, in order, 4 seconds each (the label under the phone follows it)
  heroClips: ['GTA 6 · CapCut', 'FXD Sniper · Roboquant', 'RP Profits · Roboquant', 'CapCut tutorial · CapCut'],
  // your photo for the About section, e.g. 'images/giordi.jpg'. '' shows your initial.
  photo: 'images/giordi.webp',

  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/giordi.mp4' },
    { label: 'TikTok', url: 'https://www.tiktok.com/@giordi.mp4' },
    { label: 'YouTube', url: 'https://www.youtube.com/@giordi.mp4' },
  ],

  // campaigns / brands you have created for (only real ones!)
  brands: ['Roboquant', 'CapCut', 'Manus', 'OpenArt'],

  // 6 to 12 of your best pieces. spec: true = made as a sample, not paid
  work: [
    { title: 'Testing the FXD Sniper strategy', brand: 'Roboquant', type: 'Brand deal · split-screen reaction', offline: true, url: 'videos/roboquant-fxd-sniper.mp4?v=2', poster: 'images/roboquant-fxd-sniper.jpg?v=2' },
    { title: 'RP Profits strategy breakdown', brand: 'Roboquant', type: 'Brand deal · split-screen reaction', offline: true, url: 'videos/roboquant-rp-profits.mp4?v=2', poster: 'images/roboquant-rp-profits.jpg?v=2' },
    { title: 'GTA 6 will make us millionaires in 2027', brand: 'CapCut', type: 'UGC campaign · @creator.giordi', url: 'videos/capcut-gta6.mp4?v=1', poster: 'images/capcut-gta6.jpg?v=1', ig: 'https://www.instagram.com/reel/DfpDUx3M8Dp/' },
    { title: 'CapCut step by step tutorial', brand: 'CapCut', type: 'UGC campaign · @creator.giordi', url: 'videos/capcut-tutorial.mp4?v=1', poster: 'images/capcut-tutorial.jpg?v=1', ig: 'https://www.instagram.com/reel/DhCtUj1s9rm/' },
  ],

  // long-form videos (16:9), shown under the short videos in Work
  longform: [
    {
      title: 'I Built a 1,508% Trading Strategy From My Phone',
      brand: 'Roboquant',
      type: 'YouTube · 10 min',
      url: 'https://www.youtube.com/watch?v=CaWoJeFxCRw',
      cover: 'https://i.ytimg.com/vi/CaWoJeFxCRw/maxresdefault.jpg',
      channel: { label: '@alphazoneai0', url: 'https://www.youtube.com/@alphazoneai0' },
    },
  ],
  longformNote: 'One of my earlier long-form videos. My editing today is a lot sharper and more professional.',

  // ---- RESULTS: only real numbers. Empty fields hide themselves. ----
  // when you started posting (shown as "since April 2026")
  since: '2026-04',
  // total views across all your accounts, e.g. 2400000. Leave null to add up monthlyViews below.
  lifetimeViews: null,
  // total followers across your accounts, e.g. 18500 (null hides it)
  followers: null,

  // views per month, all accounts together → the "Views since April" chart
  // @alphazone.ai (Apr – 4 Dec) + @creator.giordi (CapCut, from Nov)
  monthlyViews: [
    { month: '2026-04', views: 183000 },
    { month: '2026-05', views: 308000 },
    { month: '2026-06', views: 250000 },
    { month: '2026-07', views: 230000 },
    { month: '2026-08', views: 144000 },
    { month: '2026-09', views: 197000 },
    { month: '2026-10', views: 0, note: 'main account offline this month' },
    { month: '2026-11', views: 913000, note: '713K @alphazone.ai + 200K @creator.giordi' },
    { month: '2026-12', views: 113000, note: 'so far: 60K @alphazone.ai (until 4 Dec) + 53K @creator.giordi' },
  ],

  // one standout video with its numbers (from Instagram insights)
  topReel: {
    title: 'The equity-curve video',
    platform: 'Instagram',
    sub: '@alphazone.ai · trading bots niche',
    offline: true,
    cover: 'images/best-reel-cover.jpg',
    proof: 'images/best-reel-insights.jpg',
    metrics: [
      { value: '123.7K', label: 'views', title: '123,725 views' },
      { value: '91.7K', label: 'accounts reached', title: '91,709 accounts reached' },
      { value: '51s', label: 'average watch time' },
      { value: '819', label: 'new followers' },
      { value: '6K', label: 'saves' },
    ],
  },

  // every campaign you've done (the count on the site is automatic)
  // every card shows one big number (stat) and one line (result)
  campaigns: [
    { name: 'Roboquant', platform: 'Instagram · @alphazone.ai', type: 'Brand deal, paid per view', status: 'Finished', offline: true,
      stat: { value: '200+', label: 'reels created', title: '200 to 300 reels for Roboquant' }, result: 'Plus stories, posts and many trial reels to test what works' },
    { name: 'CapCut', platform: 'Instagram · @creator.giordi', type: 'Paid UGC campaign', period: 'Since Nov 2026', status: 'Running',
      stat: { value: '253K', label: 'views', title: '253,000 views' }, result: '200K views in the first month' },
    { name: 'Manus', platform: '@giordi.ki', type: 'AI creator campaign', period: 'Since Dec 2026', status: 'Trial',
      stat: { value: '3', label: 'week trial' }, result: 'Goal: 100 followers and 2 videos over 10K views' },
    { name: 'OpenArt', platform: '@giordi.ugc', type: 'AI creator campaign', period: 'Since Dec 2026', status: 'Starting',
      stat: { value: '7', label: 'videos a week' }, result: 'First posts this week' },
  ],

  // accounts you built up: proof that you can grow and scale accounts
  // which platforms you grow accounts on, shown above the account cards
  platforms: {
    main: ['Instagram', 'TikTok', 'YouTube'],
    onRequest: ['Facebook', 'X'],
    note: 'The examples below are on Instagram.',
  },

  accounts: [
    { handle: '@alphazone.ai', links: [{ label: 'Same videos on YouTube ↗', url: 'https://www.youtube.com/@alphazoneai0' }], platform: 'Instagram', niche: 'Trading bots & AI tools', since: '2026-04', months: 9, startFollowers: 0, followers: 8600, views: 2085000, offline: true },
    { handle: '@creator.giordi', url: 'https://www.instagram.com/creator.giordi/', platform: 'Instagram', niche: 'CapCut UGC', since: '2026-11', startFollowers: 0, followers: 240, views: 253000 },
  ],

  services: [
    { title: 'UGC video ads', text: 'Talking-head, voiceover or hands-on demo. Hook in the first 2 seconds, built for TikTok, Reels and Shorts.' },
    { title: 'AI tool & app demos', text: 'I show what the tool actually does, step by step, the way a curious user would find it.' },
    { title: 'Hook variations', text: 'Several openings for the same video, so you can test what stops the scroll.' },
    { title: 'Long-form YouTube videos', text: 'Reviews, tutorials and build-along videos of 8 to 15 minutes, edited to keep people watching to the end.' },
    { title: 'Raw footage & usage rights', text: 'Raw clips for your editors, plus paid-ads usage (Spark Ads / whitelisting) on request.' },
  ],

  about: [
    'I have been creating content for 9 months, next to a full-time job. My first account, @alphazone.ai, grew from 0 to 8.6K followers and over 2 million views, and landed a paid brand deal with Roboquant.',
    'Today I create UGC for CapCut, Manus and OpenArt, in German and English, and I also earn through affiliate links and referrals.',
    'That is my angle: I only talk about things I really use, and I show real results. Brands get videos that feel like a recommendation from a friend, not an ad.',
  ],

  // shown in About. strong: true highlights the language
  languages: [
    { name: 'German', level: 'fluent', strong: true },
    { name: 'English', level: 'fluent', strong: true },
    { name: 'French', level: 'fluent', strong: true },
    { name: 'Italian', level: 'basic' },
  ],

  // { quote: '…', name: 'Name, Company' }
  testimonials: [],

  // ---------- German version (EN | DE switch at the top) ----------
  // Only texts go here. Lists are matched item by item with the English ones above,
  // so numbers, links and videos stay in one place. {} means "same as English".
  de: {
    role: 'UGC Creator · KI-Tools · Side Hustles',
    headline: 'Gemacht, um gesehen zu werden.',
    intro:
      'Ich bin Giordi. Ich mache kurze und lange Videos für Apps, KI-Tools und Produkte, so wie echte Menschen darüber reden. Tagsüber 9‑to‑5, nebenbei Creator, und ich teste alles, worüber ich spreche.',
    heroClips: ['GTA 6 · CapCut', 'FXD Sniper · Roboquant', 'RP Profits · Roboquant', 'CapCut-Tutorial · CapCut'],
    work: [
      { title: 'Die FXD-Sniper-Strategie im Test', type: 'Brand Deal · Split-Screen-Reaktion' },
      { title: 'RP-Profits-Strategie erklärt', type: 'Brand Deal · Split-Screen-Reaktion' },
      { title: 'GTA 6 wird uns 2027 zu Millionären machen', type: 'UGC-Kampagne · @creator.giordi' },
      { title: 'CapCut Schritt für Schritt', type: 'UGC-Kampagne · @creator.giordi' },
    ],
    monthlyViews: [{}, {}, {}, {}, {}, {},
      { note: 'Haupt-Account in diesem Monat offline' },
      { note: '713K @alphazone.ai + 200K @creator.giordi' },
      { note: 'bisher: 60K @alphazone.ai (bis 4. Dez.) + 53K @creator.giordi' },
    ],
    topReel: {
      title: 'Das Equity-Curve-Video',
      sub: '@alphazone.ai · Nische Trading-Bots',
      metrics: [{ label: 'Views' }, { label: 'erreichte Accounts' }, { label: 'Ø Wiedergabezeit' }, { label: 'neue Follower' }, { label: 'Saves' }],
    },
    campaigns: [
      { type: 'Brand Deal, bezahlt pro View', status: 'Abgeschlossen', stat: { label: 'Reels erstellt', title: '200 bis 300 Reels für Roboquant' }, result: 'Dazu Stories, Posts und viele Trial Reels, um zu testen, was funktioniert' },
      { type: 'Bezahlte UGC-Kampagne', period: 'Seit Nov. 2026', status: 'Läuft', stat: { label: 'Views', title: '253.000 Views' }, result: '200K Views im ersten Monat' },
      { type: 'KI-Creator-Kampagne', period: 'Seit Dez. 2026', status: 'Testphase', stat: { label: 'Wochen Testphase' }, result: 'Ziel: 100 Follower und 2 Videos über 10K Views' },
      { type: 'KI-Creator-Kampagne', period: 'Seit Dez. 2026', status: 'Startet', stat: { label: 'Videos pro Woche' }, result: 'Erste Posts diese Woche' },
    ],
    platforms: { note: 'Die Beispiele unten sind auf Instagram.' },
    accounts: [{ niche: 'Trading-Bots & KI-Tools', links: [{ label: 'Dieselben Videos auf YouTube ↗' }] }, { niche: 'CapCut UGC' }],
    longform: [{ type: 'YouTube · 10 Min.' }],
    longformNote: 'Eines meiner früheren langen Videos. Heute schneide ich deutlich schärfer und professioneller.',
    services: [
      { title: 'UGC-Video-Ads', text: 'Talking Head, Voiceover oder Demo zum Anfassen. Hook in den ersten 2 Sekunden, gemacht für TikTok, Reels und Shorts.' },
      { title: 'KI-Tool- & App-Demos', text: 'Ich zeige, was das Tool wirklich kann, Schritt für Schritt, so wie ein neugieriger Nutzer es entdeckt.' },
      { title: 'Hook-Varianten', text: 'Mehrere Einstiege für dasselbe Video, damit du testen kannst, was das Scrollen stoppt.' },
      { title: 'Lange YouTube-Videos', text: 'Reviews, Tutorials und Build-along-Videos von 8 bis 15 Minuten, so geschnitten, dass man bis zum Ende dranbleibt.' },
      { title: 'Rohmaterial & Nutzungsrechte', text: 'Rohclips für deine Editoren, dazu Nutzung für bezahlte Ads (Spark Ads / Whitelisting) auf Anfrage.' },
    ],
    about: [
      'Ich mache seit 9 Monaten Content, neben einem Vollzeitjob. Mein erster Account, @alphazone.ai, ist von 0 auf 8.6K Follower und über 2 Millionen Views gewachsen und hat mir einen bezahlten Brand Deal mit Roboquant gebracht.',
      'Heute mache ich UGC für CapCut, Manus und OpenArt, auf Deutsch und Englisch, und verdiene zusätzlich mit Affiliate-Links und Empfehlungen.',
      'Das ist mein Ansatz: Ich rede nur über Dinge, die ich wirklich nutze, und zeige echte Ergebnisse. Brands bekommen Videos, die sich wie eine Empfehlung von einem Freund anfühlen, nicht wie Werbung.',
    ],
    languages: [
      { name: 'Deutsch', level: 'fließend' },
      { name: 'Englisch', level: 'fließend' },
      { name: 'Französisch', level: 'fließend' },
      { name: 'Italienisch', level: 'Grundkenntnisse' },
    ],
  },
}
