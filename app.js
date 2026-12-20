// Builds the page from content.js. You shouldn't need to edit this file.
;(() => {
  // ---------- language: ?lang=de, then the last choice, otherwise English ----------
  const pick = (v) => (v === 'de' || v === 'en' ? v : null)
  let saved = null
  try { saved = localStorage.getItem('lang') } catch {}
  const LANG = pick(new URLSearchParams(location.search).get('lang')) || pick(saved) || 'en'
  document.documentElement.lang = LANG
  // German texts in content.js (SITE.de) replace the English ones; lists are matched item by item
  const merge = (base, over) => {
    if (over == null) return base
    if (Array.isArray(base) && Array.isArray(over)) return base.map((b, i) => merge(b, over[i])).concat(over.slice(base.length))
    if (base && typeof base === 'object' && typeof over === 'object' && !Array.isArray(over)) {
      const out = { ...base }
      for (const k in over) out[k] = merge(base[k], over[k])
      return out
    }
    return over
  }
  const S = LANG === 'de' ? merge(window.SITE, window.SITE.de) : window.SITE
  const UI = {
    en: {
      'nav.results': 'Results', 'nav.work': 'Work', 'nav.services': 'Services', 'nav.about': 'About', 'nav.cta': 'Work with me', 'nav.ctaShort': 'Work with me',
      'hero.see': 'See my work', 'hero.touch': 'Get in touch', 'hero.kit': 'Media kit ↓', 'hero.for': 'Creating for', 'hero.past': 'Created for',
      'results.h': 'Results', 'chart.title': 'Views per month', 'chart.toTable': 'Show as table', 'chart.toChart': 'Show as chart',
      'campaigns.h': 'Campaigns', 'campaigns.p': 'Paid campaigns and creator programs I have worked on.',
      'accounts.h': "Accounts I've grown", 'accounts.p': 'I can start an account from zero and scale it.',
      'work.h': 'Work', 'work.p': 'Short-form and long-form. Tap a video to play it.', 'longform.h': 'Long-form', watchYt: 'Watch on YouTube ↗', 'shortform.h': 'Short-form', 'shortform.p': 'Vertical videos for TikTok, Reels and Shorts.', 'hero.mine': 'My personal accounts', copyLink: 'Copy link', copied: 'Link copied ✓', fullscreen: 'Full screen',
      'services.h': 'What I make', 'services.p': 'Rates on request, depending on the number of videos and usage rights.',
      'about.h': 'About', 'contact.eyebrow': "Let's work together", 'contact.h': 'Have a product people should see?', 'footer.top': 'Back to top ↑',
      offline: 'Account offline', expand: 'Make it big', watchIg: 'Watch on Instagram ↗', bestReel: 'Best reel', proof: 'See the Instagram insights', proofAlt: 'Instagram insights screenshot of this reel', close: 'Close',
      lifetime: 'lifetime views', campaign: 'campaign', campaigns: 'campaigns', accountGrown: 'account grown', accountsGrown: 'accounts grown', followers: 'followers',
      views: 'views', followersGained: 'followers gained', since: 'since', inMonths: (n) => ` in ${n} month${n > 1 ? 's' : ''}`,
      sinceLine: (m) => `Since ${m}, all my accounts together.`, chartSub: (a, b) => `All accounts, ${a} – ${b}`, chartAria: (a, b) => `Views per month, ${a} to ${b}`,
      month: 'Month', change: 'Change', vs: 'vs', growOn: 'I grow accounts on', onRequest: 'on request', languages: 'Languages',
      mailSubject: 'Collaboration with ', title: 'UGC creator',
    },
    de: {
      'nav.results': 'Ergebnisse', 'nav.work': 'Arbeiten', 'nav.services': 'Angebot', 'nav.about': 'Über mich', 'nav.cta': 'Zusammenarbeiten', 'nav.ctaShort': 'Anfragen',
      'hero.see': 'Meine Arbeiten', 'hero.touch': 'Kontakt', 'hero.kit': 'Media Kit ↓', 'hero.for': 'Creator für', 'hero.past': 'Bisher für',
      'results.h': 'Ergebnisse', 'chart.title': 'Views pro Monat', 'chart.toTable': 'Als Tabelle', 'chart.toChart': 'Als Grafik',
      'campaigns.h': 'Kampagnen', 'campaigns.p': 'Bezahlte Kampagnen und Creator-Programme, an denen ich gearbeitet habe.',
      'accounts.h': 'Accounts, die ich aufgebaut habe', 'accounts.p': 'Ich baue Accounts von null auf und skaliere sie.',
      'work.h': 'Arbeiten', 'work.p': 'Kurz und lang. Antippen zum Abspielen.', 'longform.h': 'Lange Videos', watchYt: 'Auf YouTube ansehen ↗', 'shortform.h': 'Kurze Videos', 'shortform.p': 'Hochkant-Videos für TikTok, Reels und Shorts.', 'hero.mine': 'Meine persönlichen Accounts', copyLink: 'Link kopieren', copied: 'Link kopiert ✓', fullscreen: 'Vollbild',
      'services.h': 'Was ich mache', 'services.p': 'Preise auf Anfrage, je nach Anzahl Videos und Nutzungsrechten.',
      'about.h': 'Über mich', 'contact.eyebrow': 'Lass uns zusammenarbeiten', 'contact.h': 'Du hast ein Produkt, das gesehen werden soll?', 'footer.top': 'Nach oben ↑',
      offline: 'Account offline', expand: 'Groß ansehen', watchIg: 'Auf Instagram ansehen ↗', bestReel: 'Bestes Reel', proof: 'Instagram-Insights ansehen', proofAlt: 'Screenshot der Instagram-Insights zu diesem Reel', close: 'Schließen',
      lifetime: 'Views insgesamt', campaign: 'Kampagne', campaigns: 'Kampagnen', accountGrown: 'Account aufgebaut', accountsGrown: 'Accounts aufgebaut', followers: 'Follower',
      views: 'Views', followersGained: 'neue Follower', since: 'seit', inMonths: (n) => ` in ${n} Monat${n > 1 ? 'en' : ''}`,
      sinceLine: (m) => `Seit ${m}, alle meine Accounts zusammen.`, chartSub: (a, b) => `Alle Accounts, ${a} – ${b}`, chartAria: (a, b) => `Views pro Monat, ${a} bis ${b}`,
      month: 'Monat', change: 'Veränderung', vs: 'ggü.', growOn: 'Ich baue Accounts auf', onRequest: 'auf Anfrage', languages: 'Sprachen',
      mailSubject: 'Zusammenarbeit mit ', title: 'UGC Creator',
    },
  }
  const t = (k, ...a) => {
    const v = UI[LANG][k] ?? UI.en[k]
    return typeof v === 'function' ? v(...a) : v
  }
  const LOCALE = LANG === 'de' ? 'de' : 'en'
  const $ = (sel) => document.querySelector(sel)
  const el = (tag, cls, text) => {
    const e = document.createElement(tag)
    if (cls) e.className = cls
    if (text != null) e.textContent = text
    return e
  }
  // on your own computer, show example slots so you can see the layout before adding videos
  const preview = /^(localhost|127\.0\.0\.1|)$/.test(location.hostname) || location.protocol === 'file:'

  document.querySelectorAll('[data-text]').forEach((n) => (n.textContent = S[n.dataset.text] ?? ''))
  document.querySelectorAll('[data-i18n]').forEach((n) => (n.textContent = t(n.dataset.i18n)))
  // EN | DE switch in the nav
  document.querySelectorAll('[data-lang]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === LANG))
    b.addEventListener('click', () => {
      if (b.dataset.lang === LANG) return
      try { localStorage.setItem('lang', b.dataset.lang) } catch {}
      // stay where you are: remember the scroll position, drop the #section so the page doesn't jump to it
      try { sessionStorage.setItem('restoreY', String(Math.round(scrollY))) } catch {}
      const u = new URL(location.href)
      u.searchParams.set('lang', b.dataset.lang)
      location.href = u.pathname + u.search
    })
  })
  $('#year').textContent = new Date().getFullYear()
  const offlineBadge = () => el('span', 'offline', t('offline'))
  document.title = `${S.handle} · ${t('title')}`

  // ---------- results data ----------
  // on your own computer, empty results are filled with clearly marked example numbers so you can see the layout
  const EXAMPLE = {
    since: '2026-04',
    lifetimeViews: null,
    followers: 14800,
    monthlyViews: [
      { month: '2026-04', views: 1200 }, { month: '2026-05', views: 4800 }, { month: '2026-06', views: 9500 },
      { month: '2026-07', views: 22000 }, { month: '2026-08', views: 61000 }, { month: '2026-09', views: 48000 },
      { month: '2026-10', views: 130000 }, { month: '2026-11', views: 210000 }, { month: '2026-12', views: 305000 },
    ],
    campaigns: [
      { name: 'Example UGC campaign', platform: 'TikTok', type: 'Paid UGC', period: 'Oct – Dec 2026', views: 310000, result: '12 videos approved', status: 'Running' },
      { name: 'Example AI creator program', platform: 'TikTok · Reels', type: 'Pay per view', period: 'Aug – Sep 2026', views: 96000, result: 'Top 10% of creators', status: 'Finished' },
      { name: 'Example app launch', platform: 'Instagram', type: 'Affiliate', period: 'Jun 2026', views: 18000, result: '41 sign-ups', status: 'Finished' },
    ],
    accounts: [
      { handle: '@example.main', platform: 'TikTok', niche: 'AI tools', since: '2026-04', startFollowers: 0, followers: 11200, views: 640000 },
      { handle: '@example.second', platform: 'Instagram', niche: 'Side hustles', since: '2026-08', startFollowers: 0, followers: 3600, views: 150000 },
    ],
  }
  const R = {
    since: S.since || '',
    lifetimeViews: S.lifetimeViews ?? null,
    followers: S.followers ?? null,
    monthlyViews: S.monthlyViews || [],
    campaigns: S.campaigns || [],
    accounts: S.accounts || [],
  }
  const noResults = !R.lifetimeViews && !R.followers && !R.monthlyViews.length && !R.campaigns.length && !R.accounts.length
  const example = preview && noResults
  if (example) Object.assign(R, EXAMPLE)
  const totalViews = R.lifetimeViews ?? (R.monthlyViews.reduce((a, m) => a + (m.views || 0), 0) || null)

  // hide sections that have nothing in them yet
  const has = {
    work: S.work.length > 0 || preview,
    brands: S.brands.length > 0,
    pastBrands: (S.pastBrands || []).length > 0,
    results: !!(totalViews || R.followers || R.campaigns.length || R.accounts.length || R.monthlyViews.length || (S.results || []).length),
    chart: R.monthlyViews.length > 1,
    campaigns: R.campaigns.length > 0,
    accounts: R.accounts.length > 0,
    services: S.services.length > 0,
    testimonials: S.testimonials.length > 0,
  }
  document.querySelectorAll('[data-needs]').forEach((n) => (n.hidden = !has[n.dataset.needs]))

  // contact
  const mailto = `mailto:${S.email}?subject=${encodeURIComponent(t('mailSubject') + S.handle)}`
  $('#mail-big').href = mailto
  $('#mail-big').textContent = S.email
  if (S.mediaKit) Object.assign($('#kit'), { href: S.mediaKit, hidden: false })
  const SOCIAL_ICONS = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.3 2.3 1.7 3.9 4 4.1v3.1c-1.5.1-2.8-.4-4-1.2v6.2c0 3.6-2.9 5.8-5.9 5.8-3.2 0-5.7-2.5-5.7-5.6 0-3.4 3-6 6.6-5.5v3.2c-1.7-.4-3.3.7-3.3 2.3 0 1.4 1.1 2.5 2.5 2.5 1.5 0 2.6-1 2.6-2.8V3h3.2z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2c-.2-1.5-1-2.6-2.5-2.8C17.3 5 12 5 12 5s-5.3 0-7.5.4C3 5.6 2.2 6.7 2 8.2 1.8 9.4 1.8 12 1.8 12s0 2.6.2 3.8c.2 1.5 1 2.6 2.5 2.8C6.7 19 12 19 12 19s5.3 0 7.5-.4c1.5-.2 2.3-1.3 2.5-2.8.2-1.2.2-3.8.2-3.8s0-2.6-.2-3.8zM10 15.2V8.8l5.4 3.2L10 15.2z"/></svg>',
  }
  for (const s of S.socials) {
    const mine = el('li')
    const ma = el('a', '', `${s.label} ↗`)
    ma.title = `@${S.handle} · ${s.label}`
    Object.assign(ma, { href: s.url, target: '_blank', rel: 'noopener' })
    mine.append(ma)
    $('#my-accounts').append(mine)
    const li = el('li')
    const a = el('a', `social-icon ${s.label.toLowerCase()}`)
    a.innerHTML = `<span class="ico">${SOCIAL_ICONS[s.label.toLowerCase()] || ''}</span><span class="lbl">${s.label}</span>`
    a.setAttribute('aria-label', `@${S.handle} on ${s.label}`)
    a.title = s.label
    a.href = s.url
    a.target = '_blank'
    a.rel = 'noopener'
    li.append(a)
    $('#socials').append(li)
  }

  const brandItem = (b) => {
    const li = el('li', '')
    const src = (S.logos || {})[b]
    if (src) {
      const img = document.createElement('img')
      img.src = src
      img.alt = ''
      img.width = img.height = 18
      img.className = 'brand-logo'
      li.append(img)
    }
    li.append(document.createTextNode(b))
    return li
  }
  for (const b of S.brands) $('#brand-list').append(brandItem(b))
  for (const b of S.pastBrands || []) $('#past-brand-list').append(brandItem(b))

  // hero phone
  if (S.heroVideo) {
    const v = el('video')
    Object.assign(v, { src: S.heroVideo, muted: true, loop: true, autoplay: true, playsInline: true })
    if (S.heroPoster) v.poster = S.heroPoster
    // the progress bar and time under the phone follow the video
    const bar = document.querySelector('.player .bar i')
    const time = document.querySelector('.player .time')
    const file = document.querySelector('.player .file')
    bar.style.animation = 'none'
    v.addEventListener('timeupdate', () => {
      if (!v.duration) return
      bar.style.width = (v.currentTime / v.duration) * 100 + '%'
      time.textContent = '0:' + String(Math.floor(v.currentTime)).padStart(2, '0')
      const clips = S.heroClips || []
      if (clips.length) {
        const n = Math.min(clips.length - 1, Math.floor((v.currentTime / v.duration) * clips.length))
        const label = `${String(n + 1).padStart(3, '0')}.mp4 · ${clips[n]}`
        if (file.textContent !== label) file.textContent = label
      }
    })
    $('#hero-screen').replaceChildren(v)
  }

  // work: TikTok / Instagram / YouTube links become embeds, .mp4 files play directly
  const embedUrl = (url) => {
    let m
    if ((m = url.match(/tiktok\.com\/.*\/video\/(\d+)/))) return `https://www.tiktok.com/embed/v2/${m[1]}`
    if ((m = url.match(/instagram\.com\/(?:reel|reels|p)\/([\w-]+)/))) return `https://www.instagram.com/reel/${m[1]}/embed`
    if ((m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:shorts\/|watch\?v=|embed\/))([\w-]{6,})/))) return `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1`
    return null
  }
  const items = S.work.length
    ? S.work
    : [
        { title: 'Your best UGC ad', brand: 'Example', type: 'Add videos in content.js', example: true },
        { title: 'An AI tool demo', brand: 'Example', type: 'This slot only shows on your computer', example: true },
        { title: 'A hook test', brand: 'Example', type: 'Empty slots hide on the live site', example: true },
      ]
  function openBig(small, w) {
    const dlg = el('dialog', 'vbox')
    const v = el('video')
    Object.assign(v, { src: small.currentSrc || w.url, controls: true, playsInline: true, autoplay: true })
    if (w.poster) v.poster = w.poster
    v.setAttribute('controlslist', 'nofullscreen')
    const start = small.currentTime || 0
    v.addEventListener('loadedmetadata', () => { v.currentTime = start }, { once: true })
    small.pause()
    const close = el('button', 'lb-close', '×')
    close.type = 'button'
    close.setAttribute('aria-label', t('close'))
    close.addEventListener('click', () => dlg.close())
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close() })
    dlg.addEventListener('close', () => {
      small.currentTime = v.currentTime
      v.pause()
      dlg.remove()
    })
    const cap = el('p', 'vbox-cap', [w.title, w.brand].filter(Boolean).join(' · '))
    dlg.append(close, v, cap)
    document.body.append(dlg)
    dlg.showModal()
  }
  const igFrames = []
  window.addEventListener('message', (e) => {
    if (!/instagram\.com$/.test(new URL(e.origin).hostname)) return
    let msg = e.data
    try { if (typeof msg === 'string') msg = JSON.parse(msg) } catch { return }
    const h = msg && msg.type === 'MEASURE' && msg.details && msg.details.height
    const f = igFrames.find((x) => x.contentWindow === e.source)
    if (f && h) f.style.height = h + 'px'
  })
  items.forEach((w, i) => {
    const card = el('article', 'card' + (w.example ? ' example' : ''))
    const media = el('div', 'media')
    const src0 = w.url && embedUrl(w.url)
    const instant = src0 && /instagram\.com/.test(src0)
    if (!instant) media.append(el('span', 'file', `${String(i + 1).padStart(3, '0')}.mp4`))
    if (w.spec) media.append(el('span', 'spec', 'Spec'))
    const isFile = w.url && /\.(mp4|webm|mov)(\?.*)?$/i.test(w.url)
    if (instant) {
      // Instagram: show the post from the start, and let it tell us its height
      media.classList.add('embed')
      const f = el('iframe')
      Object.assign(f, { src: src0, loading: 'lazy', scrolling: 'no', allowFullscreen: true, title: w.title })
      f.setAttribute('allowtransparency', 'true')
      media.append(f)
      igFrames.push(f)
    } else if (isFile) {
      const v = el('video')
      Object.assign(v, { src: w.url, controls: true, preload: w.poster ? 'none' : 'metadata', playsInline: true })
      if (w.poster) v.poster = w.poster
      // our own "make it big" view: the browser's fullscreen button is blocked in some browsers and in-app views
      v.setAttribute('controlslist', 'nofullscreen')
      const big = el('button', 'expand', '⤢')
      big.type = 'button'
      big.title = t('expand')
      big.setAttribute('aria-label', t('expand'))
      big.addEventListener('click', () => openBig(v, w))
      v.addEventListener('dblclick', () => openBig(v, w))
      media.append(big)
      media.append(v)
    } else {
      const btn = el('button', 'poster')
      btn.setAttribute('aria-label', `Play: ${w.title}`)
      btn.append(el('span', 'play'))
      media.append(btn)
      const src = w.url && embedUrl(w.url)
      if (src)
        btn.addEventListener('click', () => {
          const f = el('iframe')
          Object.assign(f, { src, allow: 'autoplay; encrypted-media; picture-in-picture', allowFullscreen: true, title: w.title })
          btn.replaceWith(f)
        })
      else if (w.url) btn.addEventListener('click', () => window.open(w.url, '_blank', 'noopener'))
    }
    const meta = el('div', 'meta')
    meta.append(el('h3', '', w.title), el('p', '', [w.brand, w.type].filter(Boolean).join(' · ')))
    if (w.offline) meta.append(offlineBadge())
    if (instant || w.ig) {
      // our own links: Instagram's buttons inside the embed can be blocked by some browsers
      const links = el('div', 'ig-links')
      const reel = el('a', '', t('watchIg'))
      Object.assign(reel, { href: (w.ig || w.url).split('?')[0], target: '_blank', rel: 'noopener' })
      links.append(reel)
      const handle = (w.type || '').match(/@([\w.]+)/)
      if (handle) {
        const prof = el('a', '', `@${handle[1]} ↗`)
        Object.assign(prof, { href: `https://www.instagram.com/${handle[1]}/`, target: '_blank', rel: 'noopener' })
        links.append(prof)
      }
      meta.append(links)
    }
    card.append(media, meta)
    $('#work-grid').append(card)
  })

  // long-form: wide 16:9 cards, the YouTube player loads only on click.
  // Our own "make it big" and "copy link" buttons sit on top of the player (top right),
  // because YouTube's own buttons inside the player are blocked by some browsers.
  const ICON_BIG = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>'
  const ICON_LINK = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>'
  const ICON_FULL = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8V3h5M21 8V3h-5M3 16v5h5M21 16v5h-5"/></svg>'
  const ytAllow = 'autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write; web-share'

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true } catch {}
    // older browsers and in-app views: copy through a hidden text field
    const ta = el('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    Object.assign(ta.style, { position: 'fixed', top: '0', left: '0', opacity: '0' })
    document.body.append(ta)
    ta.select()
    let ok = false
    try { ok = document.execCommand('copy') } catch {}
    ta.remove()
    return ok
  }

  function toolButton(icon, label) {
    const b = el('button', 'tool')
    b.type = 'button'
    b.innerHTML = icon
    b.title = label
    b.setAttribute('aria-label', label)
    return b
  }

  // a small "Copied" note inside the player
  function flash(box, text) {
    box.querySelector('.lf-toast')?.remove()
    const n = el('span', 'lf-toast', text)
    box.append(n)
    setTimeout(() => n.remove(), 2200)
  }

  function copyButton(w, box) {
    const b = toolButton(ICON_LINK, t('copyLink'))
    b.addEventListener('click', async (e) => {
      e.stopPropagation()
      const ok = await copyText(w.url)
      flash(box, ok ? t('copied') : w.url)
    })
    return b
  }

  // YouTube's own "copy link" button (bottom left) can't be switched off and is blocked in some
  // browsers, so a dark circle of ours covers it and swallows the click
  function linkCatcher() {
    const b = el('span', 'yt-link-catch')
    b.setAttribute('aria-hidden', 'true')
    b.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault() })
    return b
  }

  // the YouTube player tells us where it is (needs enablejsapi=1)
  const ytTime = new WeakMap()
  addEventListener('message', (e) => {
    if (!/youtube(-nocookie)?\.com$/.test(new URL(e.origin).hostname)) return
    let d
    try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data } catch { return }
    const t0 = d && d.info && d.info.currentTime
    if (typeof t0 !== 'number') return
    for (const f of document.querySelectorAll('iframe.yt')) if (f.contentWindow === e.source) ytTime.set(f, t0)
  })
  function ytFrame(w, start) {
    const f = el('iframe', 'yt')
    const u = new URL(embedUrl(w.url))
    u.searchParams.set('enablejsapi', '1')
    u.searchParams.set('origin', location.origin)
    u.searchParams.set('rel', '0')
    u.searchParams.set('fs', '0') // YouTube's own full-screen button is blocked in some browsers; ours replaces it
    if (start > 1) u.searchParams.set('start', String(Math.floor(start)))
    Object.assign(f, { src: u.href, allow: ytAllow, allowFullscreen: true, title: w.title })
    f.addEventListener('load', () => {
      // ask the player to send its time
      try { f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*') } catch {}
    })
    return f
  }

  function openBigYt(w, start, onClose) {
    const dlg = el('dialog', 'vbox wide')
    const box = el('div', 'lf-big')
    const f = ytFrame(w, start)
    const tools = el('div', 'lf-tools')
    const full = toolButton(ICON_FULL, t('fullscreen'))
    full.addEventListener('click', () => {
      if (document.fullscreenElement) return document.exitFullscreen()
      if (dlg.classList.contains('max')) return dlg.classList.remove('max')
      // real full screen where the browser allows it, otherwise fill the whole window
      // (some in-app browsers never answer the request, so don't wait for it)
      try { Promise.resolve((box.requestFullscreen || box.webkitRequestFullscreen).call(box)).catch(() => {}) } catch {}
      setTimeout(() => { if (!document.fullscreenElement) dlg.classList.add('max') }, 300)
    })
    tools.append(copyButton(w, box), full)
    box.append(f, tools, linkCatcher())
    const close = el('button', 'lb-close', '×')
    close.type = 'button'
    close.setAttribute('aria-label', t('close'))
    close.addEventListener('click', () => dlg.close())
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close() })
    dlg.addEventListener('close', () => { onClose(ytTime.get(f) || start); dlg.remove() })
    dlg.append(close, box, el('p', 'vbox-cap', [w.title, w.brand].filter(Boolean).join(' · ')))
    document.body.append(dlg)
    dlg.showModal()
  }

  if ((S.longform || []).length) {
    $('#longform').hidden = false
    if (S.longformNote) $('#longform-note').textContent = S.longformNote
    for (const w of S.longform) {
      const card = el('article', 'card lf-card')
      const media = el('div', 'media wide')
      const poster = el('button', 'poster')
      poster.type = 'button'
      poster.setAttribute('aria-label', w.title)
      if (w.cover) {
        const img = el('img')
        Object.assign(img, { src: w.cover, alt: '', loading: 'lazy' })
        poster.append(img)
      }
      poster.append(el('span', 'play'))
      let resumeAt = 0
      const play = () => {
        const f = ytFrame(w, resumeAt)
        poster.replaceWith(f)
      }
      poster.addEventListener('click', play)
      media.append(poster)

      // buttons on top of the player, always visible, also while it plays
      const tools = el('div', 'lf-tools')
      const big = toolButton(ICON_BIG, t('expand'))
      big.addEventListener('click', (e) => {
        e.stopPropagation()
        const f = media.querySelector('iframe')
        const at = f ? ytTime.get(f) || resumeAt : resumeAt
        // stop the small player so only one plays
        if (f) f.replaceWith(poster)
        openBigYt(w, at, (endAt) => { resumeAt = endAt || 0 })
      })
      tools.append(big, copyButton(w, media))
      media.append(tools, linkCatcher())

      const meta = el('div', 'meta')
      meta.append(el('h3', '', w.title), el('p', '', [w.brand, w.type].filter(Boolean).join(' · ')))
      const links = el('div', 'ig-links')
      const yt = el('a', '', t('watchYt'))
      Object.assign(yt, { href: w.url, target: '_blank', rel: 'noopener' })
      links.append(yt)
      if (w.channel) {
        const ch = el('a', '', w.channel.label + ' ↗')
        Object.assign(ch, { href: w.channel.url, target: '_blank', rel: 'noopener' })
        links.append(ch)
      }
      meta.append(links)
      card.append(media, meta)
      $('#longform-list').append(card)
    }
  }

  S.services.forEach((s, i) => {
    const d = el('div', 'service')
    d.append(el('span', 'num', String(i + 1).padStart(2, '0')), el('h3', '', s.title), el('p', '', s.text))
    $('#services-list').append(d)
  })
  for (const p of S.about) $('#about-text').append(el('p', '', p))
  if ((S.languages || []).length) {
    const row = el('div', 'langs')
    row.append(el('span', 'pl-label', t('languages')))
    for (const l of S.languages) {
      const pill = el('span', 'pill' + (l.strong ? ' pl-main' : ''), l.name)
      if (l.level) pill.append(el('small', '', l.level))
      row.append(pill)
    }
    $('#about-text').append(row)
  }
  if (S.photo) {
    const img = el('img')
    Object.assign(img, { src: S.photo, alt: S.name, loading: 'lazy' })
    $('#avatar').append(img)
  } else $('#avatar').textContent = S.name.slice(0, 1)
  renderResults()
  for (const t of S.testimonials) {
    const q = el('figure', 'quote')
    q.append(el('blockquote', '', `“${t.quote}”`), el('figcaption', '', t.name))
    $('#quotes').append(q)
  }

  // ---------- results, campaigns, accounts, chart ----------
  function renderResults() {
    const nf = new Intl.NumberFormat(LOCALE)
    const compact = (n) => new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n)
    const ym = (m) => m.split('-').map(Number)
    const monthName = (m, year) => {
      const [y, mo] = ym(m)
      return new Date(y, mo - 1, 1).toLocaleString(LOCALE, year ? { month: 'short', year: 'numeric' } : { month: 'short' })
    }
    const longMonth = (m) => {
      const [y, mo] = ym(m)
      return new Date(y, mo - 1, 1).toLocaleString(LOCALE, { month: 'long', year: 'numeric' })
    }
    const monthsSince = (m) => {
      const [y, mo] = ym(m)
      const now = new Date()
      return Math.max(1, now.getFullYear() * 12 + now.getMonth() - (y * 12 + mo - 1))
    }

    if (example)
      for (const id of ['#results', '#campaigns', '#accounts']) {
        const note = el('p', 'example-note', 'Example numbers, only shown on your computer. Put your real numbers in content.js and they replace these.')
        $(id).querySelector('.section-head').after(note)
      }

    if (R.since) $('#since-line').textContent = t('sinceLine', longMonth(R.since))

    const tiles = [
      totalViews && { value: compact(totalViews), label: t('lifetime'), title: nf.format(totalViews) + ' ' + t('views') },
      R.campaigns.length && { value: String(R.campaigns.length), label: R.campaigns.length === 1 ? t('campaign') : t('campaigns') },
      R.accounts.length && { value: String(R.accounts.length), label: R.accounts.length === 1 ? t('accountGrown') : t('accountsGrown') },
      R.followers && { value: compact(R.followers), label: t('followers'), title: nf.format(R.followers) + ' ' + t('followers') },
    ]
      .filter(Boolean)
      .concat(S.results || [])
    for (const tile of tiles) {
      const d = el('div', 'stat')
      if (tile.title) d.title = tile.title
      d.append(el('strong', '', tile.value), el('span', '', tile.label))
      $('#stats').append(d)
    }

    // best reel: cover from the Instagram insights, the numbers, and the screenshot as proof
    if (S.topReel && !example) {
      const tr = S.topReel
      const d = el('article', 'top-reel')
      if (tr.cover) {
        const c = el('figure', 'tr-cover')
        const img = el('img')
        Object.assign(img, { src: tr.cover, alt: tr.title || t('bestReel'), loading: 'lazy' })
        c.append(img, el('span', 'tr-views', (tr.metrics || [])[0]?.value + ' ' + t('views')))
        d.append(c)
      }
      const body = el('div', 'tr-body')
      body.append(el('p', 'eyebrow', t('bestReel')))
      const top = el('div', 'c-top')
      top.append(el('h3', '', tr.title || t('bestReel')))
      if (tr.platform) top.append(el('span', 'pill', tr.platform))
      body.append(top)
      const sub = el('p', 'c-sub', tr.sub || '')
      body.append(sub)
      if (tr.offline) body.append(offlineBadge())
      const grid = el('div', 'tr-grid')
      for (const m of tr.metrics || []) {
        const v = el('div', 'tr-metric')
        if (m.title) v.title = m.title
        v.append(el('strong', '', m.value), el('span', '', m.label))
        grid.append(v)
      }
      body.append(grid)
      if (tr.proof) {
        const btn = el('button', 'btn btn-ghost btn-small tr-proof', t('proof'))
        btn.type = 'button'
        btn.addEventListener('click', () => {
          const dlg = el('dialog', 'lightbox')
          const img = el('img')
          Object.assign(img, { src: tr.proof, alt: t('proofAlt') })
          const close = el('button', 'lb-close', '×')
          close.setAttribute('aria-label', t('close'))
          close.addEventListener('click', () => dlg.close())
          dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close() })
          dlg.addEventListener('close', () => dlg.remove())
          dlg.append(close, img)
          document.body.append(dlg)
          dlg.showModal()
        })
        body.append(btn)
      }
      d.append(body)
      $('#stats').after(d)
    }

    // campaigns
    for (const c of R.campaigns) {
      const d = el('article', 'campaign')
      const top = el('div', 'c-top')
      top.append(el('h3', '', c.name))
      if (c.status) {
        const live = /run|live|active|ongoing|läuft|aktiv/i.test(c.status)
        const st = el('span', 'status' + (live ? ' live' : ''))
        st.append(el('i'), document.createTextNode(c.status))
        top.append(st)
      }
      d.append(top, el('p', 'c-sub', [c.platform, c.type, c.period].filter(Boolean).join(' · ')))
      if (c.offline) d.append(offlineBadge())
      const foot = el('div', 'c-foot')
      if (c.stat) {
        const v = el('div', 'c-views')
        if (c.stat.title) v.title = c.stat.title
        v.append(el('strong', '', c.stat.value), el('span', '', c.stat.label))
        foot.append(v)
      } else if (c.views != null) {
        const v = el('div', 'c-views')
        v.title = nf.format(c.views) + ' ' + t('views')
        v.append(el('strong', '', compact(c.views)), el('span', '', t('views')))
        foot.append(v)
      }
      if (c.result) foot.append(el('p', 'c-result', c.result))
      d.append(foot)
      $('#campaign-list').append(d)
    }

    // platforms I grow accounts on
    if (S.platforms && R.accounts.length) {
      const p = $('#platforms')
      p.append(el('span', 'pl-label', t('growOn')))
      for (const n of S.platforms.main || []) p.append(el('span', 'pill pl-main', n))
      for (const n of S.platforms.onRequest || []) p.append(el('span', 'pill pl-req', n + ' ' + t('onRequest')))
      if (S.platforms.note) p.append(el('span', 'pl-note', S.platforms.note))
    }

    // accounts
    for (const a of R.accounts) {
      const d = el('article', 'account')
      const top = el('div', 'c-top')
      const h = el('h3')
      if (a.url && !a.offline) {
        // live account: the handle opens the profile
        const link = el('a', 'acc-link', a.handle + ' ↗')
        Object.assign(link, { href: a.url, target: '_blank', rel: 'noopener' })
        h.append(link)
      } else h.textContent = a.handle
      top.append(h)
      if (a.platform) top.append(el('span', 'pill', a.platform))
      d.append(top)
      d.append(el('p', 'c-sub', [a.niche, a.since && `${t('since')} ${monthName(a.since, true)}`].filter(Boolean).join(' · ')))
      if (a.followers != null) {
        const start = a.startFollowers || 0
        const g = el('div', 'growth')
        g.append(el('strong', '', `+${compact(a.followers - start)}`), el('span', '', t('followersGained')))
        d.append(g)
        const months = a.months ?? (a.since ? monthsSince(a.since) : null)
        d.append(el('p', 'c-sub', `${nf.format(start)} → ${nf.format(a.followers)}` + (months ? t('inMonths', months) : '')))
      }
      if (a.views != null) {
        const v = el('p', 'acc-views')
        v.append(el('strong', '', compact(a.views)), document.createTextNode(' ' + t('views')))
        d.append(v)
      }
      if (a.note) d.append(el('p', 'c-note', a.note))
      if ((a.links || []).length) {
        const links = el('div', 'ig-links')
        for (const l of a.links) {
          const x = el('a', '', l.label)
          Object.assign(x, { href: l.url, target: '_blank', rel: 'noopener' })
          links.append(x)
        }
        d.append(links)
      }
      if (a.offline) d.append(offlineBadge())
      $('#account-list').append(d)
    }

    // chart: views per month
    const data = R.monthlyViews.filter((d) => d && d.month && d.views != null)
    if (data.length < 2) return
    const first = data[0].month
    const last = data[data.length - 1].month
    $('#chart-sub').textContent = t('chartSub', monthName(first, true), monthName(last, true)) + (example ? ' · example data' : '')

    const table = $('#chart-table')
    const thead = el('thead')
    const hr = el('tr')
    for (const h of [t('month'), t('views'), t('change')]) hr.append(el('th', '', h))
    thead.append(hr)
    const tbody = el('tbody')
    data.forEach((d, i) => {
      const tr = el('tr')
      tr.append(el('td', '', longMonth(d.month)), el('td', '', nf.format(d.views)), el('td', '', [change(i), d.note].filter(Boolean).join(' · ') || '–'))
      tbody.append(tr)
    })
    table.append(thead, tbody)
    $('#table-toggle').addEventListener('click', (e) => {
      const open = table.hidden
      table.hidden = !open
      $('#chart').hidden = open
      e.currentTarget.textContent = open ? t('chart.toChart') : t('chart.toTable')
      e.currentTarget.setAttribute('aria-expanded', String(open))
    })

    function change(i) {
      if (i === 0 || !data[i - 1].views) return ''
      const pct = Math.round(((data[i].views - data[i - 1].views) / data[i - 1].views) * 100)
      return `${pct > 0 ? '+' : ''}${nf.format(pct)}% ${t('vs')} ${monthName(data[i - 1].month)}`
    }

    const NS = 'http://www.w3.org/2000/svg'
    const svgEl = (tag, attrs, text) => {
      const e = document.createElementNS(NS, tag)
      for (const k in attrs) e.setAttribute(k, attrs[k])
      if (text != null) e.textContent = text
      return e
    }
    const niceStep = (raw) => {
      const p = 10 ** Math.floor(Math.log10(raw || 1))
      const f = raw / p
      return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p
    }
    const box = $('#chart')
    const tip = $('#chart-tip')

    function draw() {
      const W = Math.max(300, box.clientWidth)
      const narrow = W < 560
      const H = narrow ? 230 : 290
      const m = { t: 30, r: 10, b: 30, l: 46 }
      const iw = W - m.l - m.r
      const ih = H - m.t - m.b
      const max = Math.max(...data.map((d) => d.views))
      const step = niceStep(max / 4)
      const top = Math.ceil(max / step) * step || 1
      const y = (v) => m.t + ih - (v / top) * ih
      const slot = iw / data.length
      const bw = Math.min(24, slot * 0.62)
      const axisFmt = (v) => (top >= 10000 ? compact(v) : nf.format(v))
      const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'img', 'aria-label': t('chartAria', monthName(first, true), monthName(last, true)) })

      for (let v = 0; v <= top + 1e-9; v += step) {
        svg.append(svgEl('line', { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v), class: 'grid' + (v === 0 ? ' base' : '') }))
        svg.append(svgEl('text', { x: m.l - 10, y: y(v) + 4, 'text-anchor': 'end', class: 'tick' }, axisFmt(v)))
      }

      const maxI = data.findIndex((d) => d.views === max)
      const bars = []
      data.forEach((d, i) => {
        const cx = m.l + slot * i + slot / 2
        const x = cx - bw / 2
        const y0 = y(0)
        const yt = y(d.views)
        const r = Math.min(4, (y0 - yt) / 1, bw / 2)
        const path = d.views > 0 ? `M${x},${y0}V${yt + r}Q${x},${yt} ${x + r},${yt}H${x + bw - r}Q${x + bw},${yt} ${x + bw},${yt + r}V${y0}Z` : ''
        const bar = svgEl('path', { d: path, class: 'bar' })
        svg.append(bar)
        bars.push(bar)

        const [yy, mo] = ym(d.month)
        const showYear = i === 0 || mo === 1
        const skip = narrow && data.length > 8 && i % 2 === 1 && i !== data.length - 1
        if (!skip) svg.append(svgEl('text', { x: cx, y: H - 10, 'text-anchor': 'middle', class: 'tick' }, showYear && !narrow ? `${monthName(d.month)} ${String(yy).slice(2)}` : monthName(d.month)))

        if (!d.views && d.note) svg.append(svgEl('text', { x: cx, y: y(0) - 8, 'text-anchor': 'middle', class: 'tick' }, '–'))
        if (i === data.length - 1 || i === maxI)
          svg.append(svgEl('text', { x: cx, y: yt - 9, 'text-anchor': 'middle', class: 'val' }, compact(d.views)))

        const hit = svgEl('rect', { x: m.l + slot * i, y: m.t - 20, width: slot, height: ih + 20, class: 'hit', tabindex: 0, 'aria-label': `${longMonth(d.month)}: ${nf.format(d.views)} ${t('views')}${d.note ? ', ' + d.note : ''}` })
        const show = () => {
          bars.forEach((b, j) => b.classList.toggle('dim', j !== i))
          tip.replaceChildren(el('strong', '', longMonth(d.month)), el('span', '', `${nf.format(d.views)} ${t('views')}`))
          const c = change(i)
          if (c) tip.append(el('em', '', c))
          if (d.note) tip.append(el('small', '', d.note))
          tip.hidden = false
          const bx = box.offsetLeft + cx
          const tw = tip.offsetWidth
          tip.style.left = Math.min(Math.max(bx - tw / 2, 8), box.offsetLeft + box.clientWidth - tw - 8) + 'px'
          tip.style.top = box.offsetTop + Math.max(yt - tip.offsetHeight - 14, 0) + 'px'
        }
        const hide = () => {
          bars.forEach((b) => b.classList.remove('dim'))
          tip.hidden = true
        }
        hit.addEventListener('pointerenter', show)
        hit.addEventListener('pointerleave', hide)
        hit.addEventListener('focus', show)
        hit.addEventListener('blur', hide)
        svg.append(hit)
      })
      box.replaceChildren(svg)
    }
    draw()
    let raf = 0
    new ResizeObserver(() => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(draw)
    }).observe(box)
  }

  // after a language switch, go back to where the visitor was
  let restoreY = null
  try { restoreY = sessionStorage.getItem('restoreY'); sessionStorage.removeItem('restoreY') } catch {}
  if (restoreY != null) {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    const y = Number(restoreY) || 0
    const go = () => window.scrollTo({ top: y, behavior: 'instant' })
    requestAnimationFrame(go)
    window.addEventListener('load', go, { once: true })
  }
})()
