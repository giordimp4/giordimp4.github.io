# giordi.mp4 · portfolio

My UGC portfolio. Plain HTML, no build step, hosted free on GitHub Pages.

## Update it
Everything you see comes from **`content.js`**. Open it, change the text, save, push.

- **Add a video:** copy its TikTok, Instagram Reel or YouTube Shorts link into `work`:
  ```js
  work: [
    { title: 'Editing a reel in 60 seconds', brand: 'CapCut', type: 'UGC ad', url: 'https://www.tiktok.com/@giordi.mp4/video/123…' },
  ],
  ```
  Or put an `.mp4` in `videos/` and use `url: 'videos/my-ad.mp4'` (keep it under ~20 MB; GitHub refuses files over 100 MB).
  Add `spec: true` to a video you made as a sample, not for a paying brand.
- **Your photo:** put it in `images/` and set `photo: 'images/giordi.jpg'`.
- **Media kit:** drop `media-kit.pdf` in this folder and set `mediaKit: 'media-kit.pdf'`.
- **Results and testimonials** appear as soon as you add some. Empty lists hide their section.

The three dashed "Example" video slots only show on your own computer, never on the live site.

## Preview on your Mac
```bash
python3 -m http.server 5318
```
then open http://localhost:5318
