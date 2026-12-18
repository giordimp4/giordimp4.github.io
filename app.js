// Builds the page from content.js. You shouldn't need to edit this file.
;(() => {
  const S = window.SITE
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
  $('#year').textContent = new Date().getFullYear()
  const offlineBadge = () => el('span', 'offline', 'Account offline')
  document.title = `${S.handle} · UGC creator`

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
    results: !!(totalViews || R.followers || R.campaigns.length || R.accounts.length || R.monthlyViews.length || (S.results || []).length),
    chart: R.monthlyViews.length > 1,
    campaigns: R.campaigns.length > 0,
    accounts: R.accounts.length > 0,
    services: S.services.length > 0,
    testimonials: S.testimonials.length > 0,
  }
  document.querySelectorAll('[data-needs]').forEach((n) => (n.hidden = !has[n.dataset.needs]))

  // contact
  const mailto = `mailto:${S.email}?subject=${encodeURIComponent('Collaboration with ' + S.handle)}`
  $('#mail-big').href = mailto
  $('#mail-big').textContent = S.email
  if (S.mediaKit) Object.assign($('#kit'), { href: S.mediaKit, hidden: false })
  for (const s of S.socials) {
    const li = el('li')
    const a = el('a', '', s.label)
    a.href = s.url
    a.target = '_blank'
    a.rel = 'noopener'
    li.append(a)
    $('#socials').append(li)
  }

  for (const b of S.brands) $('#brand-list').append(el('li', '', b))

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
    const isFile = w.url && /\.(mp4|webm|mov)$/i.test(w.url)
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
    if (instant) {
      // our own links: Instagram's buttons inside the embed can be blocked by some browsers
      const links = el('div', 'ig-links')
      const reel = el('a', '', 'Watch on Instagram ↗')
      Object.assign(reel, { href: w.url.split('?')[0], target: '_blank', rel: 'noopener' })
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

  S.services.forEach((s, i) => {
    const d = el('div', 'service')
    d.append(el('span', 'num', String(i + 1).padStart(2, '0')), el('h3', '', s.title), el('p', '', s.text))
    $('#services-list').append(d)
  })
  for (const p of S.about) $('#about-text').append(el('p', '', p))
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
    const nf = new Intl.NumberFormat('en')
    const compact = (n) => new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n)
    const ym = (m) => m.split('-').map(Number)
    const monthName = (m, year) => {
      const [y, mo] = ym(m)
      return new Date(y, mo - 1, 1).toLocaleString('en', year ? { month: 'short', year: 'numeric' } : { month: 'short' })
    }
    const longMonth = (m) => {
      const [y, mo] = ym(m)
      return new Date(y, mo - 1, 1).toLocaleString('en', { month: 'long', year: 'numeric' })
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

    if (R.since) $('#since-line').textContent = `Since ${longMonth(R.since)}, all my accounts together.`

    const tiles = [
      totalViews && { value: compact(totalViews), label: 'lifetime views', title: nf.format(totalViews) + ' views' },
      R.campaigns.length && { value: String(R.campaigns.length), label: R.campaigns.length === 1 ? 'campaign' : 'campaigns' },
      R.accounts.length && { value: String(R.accounts.length), label: R.accounts.length === 1 ? 'account grown' : 'accounts grown' },
      R.followers && { value: compact(R.followers), label: 'followers', title: nf.format(R.followers) + ' followers' },
    ]
      .filter(Boolean)
      .concat(S.results || [])
    for (const t of tiles) {
      const d = el('div', 'stat')
      if (t.title) d.title = t.title
      d.append(el('strong', '', t.value), el('span', '', t.label))
      $('#stats').append(d)
    }

    // best reel: cover from the Instagram insights, the numbers, and the screenshot as proof
    if (S.topReel && !example) {
      const t = S.topReel
      const d = el('article', 'top-reel')
      if (t.cover) {
        const c = el('figure', 'tr-cover')
        const img = el('img')
        Object.assign(img, { src: t.cover, alt: t.title || 'Best reel', loading: 'lazy' })
        c.append(img, el('span', 'tr-views', (t.metrics || [])[0]?.value + ' views'))
        d.append(c)
      }
      const body = el('div', 'tr-body')
      body.append(el('p', 'eyebrow', 'Best reel'))
      const top = el('div', 'c-top')
      top.append(el('h3', '', t.title || 'Best reel'))
      if (t.platform) top.append(el('span', 'pill', t.platform))
      body.append(top)
      const sub = el('p', 'c-sub', t.sub || '')
      body.append(sub)
      if (t.offline) body.append(offlineBadge())
      const grid = el('div', 'tr-grid')
      for (const m of t.metrics || []) {
        const v = el('div', 'tr-metric')
        if (m.title) v.title = m.title
        v.append(el('strong', '', m.value), el('span', '', m.label))
        grid.append(v)
      }
      body.append(grid)
      if (t.proof) {
        const btn = el('button', 'btn btn-ghost btn-small tr-proof', 'See the Instagram insights')
        btn.type = 'button'
        btn.addEventListener('click', () => {
          const dlg = el('dialog', 'lightbox')
          const img = el('img')
          Object.assign(img, { src: t.proof, alt: 'Instagram insights screenshot of this reel' })
          const close = el('button', 'lb-close', '×')
          close.setAttribute('aria-label', 'Close')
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
        const live = /run|live|active|ongoing/i.test(c.status)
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
        v.title = nf.format(c.views) + ' views'
        v.append(el('strong', '', compact(c.views)), el('span', '', 'views'))
        foot.append(v)
      }
      if (c.result) foot.append(el('p', 'c-result', c.result))
      d.append(foot)
      $('#campaign-list').append(d)
    }

    // platforms I grow accounts on
    if (S.platforms && R.accounts.length) {
      const p = $('#platforms')
      p.append(el('span', 'pl-label', 'I grow accounts on'))
      for (const n of S.platforms.main || []) p.append(el('span', 'pill pl-main', n))
      for (const n of S.platforms.onRequest || []) p.append(el('span', 'pill pl-req', n + ' on request'))
      if (S.platforms.note) p.append(el('span', 'pl-note', S.platforms.note))
    }

    // accounts
    for (const a of R.accounts) {
      const d = el('article', 'account')
      const top = el('div', 'c-top')
      top.append(el('h3', '', a.handle))
      if (a.platform) top.append(el('span', 'pill', a.platform))
      d.append(top)
      d.append(el('p', 'c-sub', [a.niche, a.since && `since ${monthName(a.since, true)}`].filter(Boolean).join(' · ')))
      if (a.followers != null) {
        const start = a.startFollowers || 0
        const g = el('div', 'growth')
        g.append(el('strong', '', `+${compact(a.followers - start)}`), el('span', '', 'followers gained'))
        d.append(g)
        const months = a.months ?? (a.since ? monthsSince(a.since) : null)
        d.append(el('p', 'c-sub', `${nf.format(start)} → ${nf.format(a.followers)}` + (months ? ` in ${months} month${months > 1 ? 's' : ''}` : '')))
      }
      if (a.views != null) {
        const v = el('p', 'acc-views')
        v.append(el('strong', '', compact(a.views)), document.createTextNode(' views'))
        d.append(v)
      }
      if (a.note) d.append(el('p', 'c-note', a.note))
      if (a.offline) d.append(offlineBadge())
      $('#account-list').append(d)
    }

    // chart: views per month
    const data = R.monthlyViews.filter((d) => d && d.month && d.views != null)
    if (data.length < 2) return
    const first = data[0].month
    const last = data[data.length - 1].month
    $('#chart-sub').textContent = `All accounts, ${monthName(first, true)} – ${monthName(last, true)}` + (example ? ' · example data' : '')

    const table = $('#chart-table')
    const thead = el('thead')
    const hr = el('tr')
    for (const h of ['Month', 'Views', 'Change']) hr.append(el('th', '', h))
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
      e.currentTarget.textContent = open ? 'Show as chart' : 'Show as table'
      e.currentTarget.setAttribute('aria-expanded', String(open))
    })

    function change(i) {
      if (i === 0 || !data[i - 1].views) return ''
      const pct = Math.round(((data[i].views - data[i - 1].views) / data[i - 1].views) * 100)
      return `${pct > 0 ? '+' : ''}${nf.format(pct)}% vs ${monthName(data[i - 1].month)}`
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
      const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'img', 'aria-label': `Views per month, ${monthName(first, true)} to ${monthName(last, true)}` })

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

        const hit = svgEl('rect', { x: m.l + slot * i, y: m.t - 20, width: slot, height: ih + 20, class: 'hit', tabindex: 0, 'aria-label': `${longMonth(d.month)}: ${nf.format(d.views)} views${d.note ? ', ' + d.note : ''}` })
        const show = () => {
          bars.forEach((b, j) => b.classList.toggle('dim', j !== i))
          tip.replaceChildren(el('strong', '', longMonth(d.month)), el('span', '', `${nf.format(d.views)} views`))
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
})()
