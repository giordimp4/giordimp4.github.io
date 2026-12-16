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
  document.title = `${S.handle} · UGC creator`

  // hide sections that have nothing in them yet
  const has = {
    work: S.work.length > 0 || preview,
    brands: S.brands.length > 0,
    results: S.results.length > 0,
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
  items.forEach((w, i) => {
    const card = el('article', 'card' + (w.example ? ' example' : ''))
    const media = el('div', 'media')
    const file = el('span', 'file', `${String(i + 1).padStart(3, '0')}.mp4`)
    media.append(file)
    if (w.spec) media.append(el('span', 'spec', 'Spec'))
    const isFile = w.url && /\.(mp4|webm|mov)$/i.test(w.url)
    if (isFile) {
      const v = el('video')
      Object.assign(v, { src: w.url, controls: true, preload: 'metadata', playsInline: true })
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
    card.append(media, meta)
    $('#work-grid').append(card)
  })

  for (const r of S.results) {
    const d = el('div', 'stat')
    d.append(el('strong', '', r.value), el('span', '', r.label))
    $('#stats').append(d)
  }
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
  for (const t of S.testimonials) {
    const q = el('figure', 'quote')
    q.append(el('blockquote', '', `“${t.quote}”`), el('figcaption', '', t.name))
    $('#quotes').append(q)
  }
})()
