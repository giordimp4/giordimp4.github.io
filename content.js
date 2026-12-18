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

  headline: 'UGC that sounds like a real person. Because it is one.',
  intro:
    "I'm Giordi. I make short vertical videos for apps, AI tools and products, the way real people talk about them. 9-to-5 by day, creating on the side, and I test everything I talk about.",

  // a PDF in this folder, e.g. 'media-kit.pdf'. Leave '' to hide the button.
  mediaKit: '',

  // shown in the phone on the right of the top section: an .mp4 in /videos, or '' for the animated placeholder
  heroVideo: '',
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
    { title: 'Testing the FXD Sniper strategy', brand: 'Roboquant', type: 'Brand deal · split-screen reaction', url: 'videos/roboquant-fxd-sniper.mp4', poster: 'images/roboquant-fxd-sniper.jpg' },
    { title: 'RP Profits strategy breakdown', brand: 'Roboquant', type: 'Brand deal · split-screen reaction', url: 'videos/roboquant-rp-profits.mp4', poster: 'images/roboquant-rp-profits.jpg' },
    { title: 'CapCut reel', brand: 'CapCut', type: 'UGC campaign · @creator.giordi', url: 'https://www.instagram.com/reel/DfpDUx3M8Dp/' },
    { title: 'CapCut reel', brand: 'CapCut', type: 'UGC campaign · @creator.giordi', url: 'https://www.instagram.com/reel/DhCtUj1s9rm/' },
  ],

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
    title: 'Best reel: the equity-curve video',
    platform: 'Instagram',
    sub: '@alphazone.ai · trading bots niche',
    metrics: [
      { value: '123.7K', label: 'views', title: '123,725 views' },
      { value: '91.7K', label: 'accounts reached', title: '91,709 accounts reached' },
      { value: '51s', label: 'average watch time' },
      { value: '819', label: 'new followers' },
      { value: '6K', label: 'saves' },
    ],
  },

  // every campaign you've done (the count on the site is automatic)
  campaigns: [
    { name: 'Roboquant', platform: 'Instagram · @alphazone.ai', type: 'Brand deal, paid per view' },
    { name: 'CapCut', platform: 'Instagram · @creator.giordi', type: 'Paid UGC campaign', period: 'Since Nov 2026', views: 253000, status: 'Running' },
    { name: 'Manus', platform: '@giordi.ai', type: 'AI creator campaign', period: 'Since Dec 2026', status: 'Trial' },
    { name: 'OpenArt', platform: '@giordi.ugc', type: 'AI creator campaign', period: 'Since Dec 2026', status: 'Starting' },
  ],

  // accounts you built up: proof that you can grow and scale accounts
  accounts: [
    { handle: '@alphazone.ai', platform: 'Instagram', niche: 'Trading bots & AI tools', since: '2026-04', months: 9, startFollowers: 0, followers: 8600, views: 2085000, note: 'Account offline since December 2026' },
    { handle: '@creator.giordi', platform: 'Instagram', niche: 'CapCut UGC', since: '2026-11', views: 253000 },
  ],

  services: [
    { title: 'UGC video ads', text: 'Talking-head, voiceover or hands-on demo. Hook in the first 2 seconds, built for TikTok, Reels and Shorts.' },
    { title: 'AI tool & app demos', text: 'I show what the tool actually does, step by step, the way a curious user would find it.' },
    { title: 'Hook variations', text: 'Several openings for the same video, so you can test what stops the scroll.' },
    { title: 'Raw footage & usage rights', text: 'Raw clips for your editors, plus paid-ads usage (Spark Ads / whitelisting) on request.' },
  ],

  about: [
    'I have been creating content for 9 months, next to a full-time job. My first account, @alphazone.ai, grew from 0 to 8.6K followers and over 2 million views, and landed a paid brand deal with Roboquant.',
    'Today I create UGC for CapCut, Manus and OpenArt, and I also earn through affiliate links and referrals.',
    'That is my angle: I only talk about things I really use, and I show real results. Brands get videos that feel like a recommendation from a friend, not an ad.',
  ],

  // { quote: '…', name: 'Name, Company' }
  testimonials: [],
}
