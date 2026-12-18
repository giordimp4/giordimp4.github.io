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
  brands: ['CapCut', 'OpenArt'],

  // 6 to 12 of your best pieces. spec: true = made as a sample, not paid
  work: [
    // { title: 'Editing a reel in 60 seconds', brand: 'CapCut', type: 'UGC ad', url: 'https://www.tiktok.com/@giordi.mp4/video/1234567890', spec: false },
  ],

  // ---- RESULTS: only real numbers. Empty fields hide themselves. ----
  // when you started posting (shown as "since April 2026")
  since: '2026-04',
  // total views across all your accounts, e.g. 2400000. Leave null to add up monthlyViews below.
  lifetimeViews: null,
  // total followers across your accounts, e.g. 18500 (null hides it)
  followers: null,

  // views per month, all accounts together → the "Views since April" chart
  monthlyViews: [
    // { month: '2026-04', views: 1200 },
    // { month: '2026-05', views: 8400 },
  ],

  // every campaign you've done (the count on the site is automatic)
  campaigns: [
    // { name: 'CapCut UGC', platform: 'TikTok', type: 'Paid UGC campaign', period: 'Oct – Dec 2026', views: 310000, result: '12 videos approved', status: 'Running' },
  ],

  // accounts you built up: proof that you can grow and scale accounts
  accounts: [
    // { handle: '@giordi.mp4', platform: 'TikTok', niche: 'AI tools', since: '2026-04', startFollowers: 0, followers: 12400, views: 900000 },
  ],

  services: [
    { title: 'UGC video ads', text: 'Talking-head, voiceover or hands-on demo. Hook in the first 2 seconds, built for TikTok, Reels and Shorts.' },
    { title: 'AI tool & app demos', text: 'I show what the tool actually does, step by step, the way a curious user would find it.' },
    { title: 'Hook variations', text: 'Several openings for the same video, so you can test what stops the scroll.' },
    { title: 'Raw footage & usage rights', text: 'Raw clips for your editors, plus paid-ads usage (Spark Ads / whitelisting) on request.' },
  ],

  about: [
    'I have been creating content for 9 months, next to a full-time job. I get paid through UGC, AI creator campaigns, affiliate links and referrals.',
    'That is my angle: I only talk about things I really use, and I show real results. Brands get videos that feel like a recommendation from a friend, not an ad.',
  ],

  // { quote: '…', name: 'Name, Company' }
  testimonials: [],
}
