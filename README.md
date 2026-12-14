# Vivek Ramola — Video Editor Portfolio

A static portfolio site for **Vivek Ramola, Video Editor & Motion Graphics Designer**.
Plain HTML, CSS and JavaScript: no build step, no framework, no backend. It runs on GitHub Pages as it is.

```
portfolio/
├── index.html          ← page structure and all text content
├── style.css           ← design (colors, fonts and spacing are variables at the top)
├── script.js           ← projects list, showreel URL, filters, video player, form
├── README.md
├── .nojekyll           ← tells GitHub Pages to serve the files as they are
└── assets/
    ├── images/         ← portrait, favicon
    ├── videos/         ← optional: your own MP4 files
    └── thumbnails/     ← project thumbnails and showreel poster
```

---

## 1. Deploy to GitHub Pages

1. Create a new repository on GitHub. For example, name it `portfolio`.
   If you name it `<your-username>.github.io`, the site is served at the root of that address.
2. Upload the **contents** of this `portfolio/` folder to the repository root, so that `index.html` sits at the top level.
   - **On the website:** open the repo, click **Add file → Upload files**, drag everything in, then click **Commit changes**.
   - **With Git:**
     ```bash
     cd portfolio
     git init
     git add .
     git commit -m "Portfolio site"
     git branch -M main
     git remote add origin https://github.com/<your-username>/<repo-name>.git
     git push -u origin main
     ```
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, then choose **Branch: `main`** and folder **`/ (root)`**. Click **Save**.
5. After a minute or two the site is live at
   `https://<your-username>.github.io/<repo-name>/`
   (or `https://<your-username>.github.io/` for a `<username>.github.io` repo).

Every path in the site is relative, so it also works from a sub-folder URL.

**Custom domain (optional):** add the domain in **Settings → Pages → Custom domain** and create the DNS records GitHub shows you.

**Test locally:** open `index.html` in a browser. To serve it the way GitHub does, run `python -m http.server` inside the folder and visit `http://localhost:8000`.

---

## 2. Replace the videos

All video links are in the first section of **`script.js`**.

### Showreel and hero preview
```js
const SITE = {
  showreel: "https://www.youtube.com/watch?v=XXXXXXXXXXX",   // big 16:9 player
  showreelPoster: "assets/thumbnails/showreel-poster.jpg",   // image shown before play
  heroPreview: "assets/videos/hero-loop.mp4"                 // muted loop in the hero frame
};
```

### Supported video URL formats
| Source | Example |
|---|---|
| File in this repo | `assets/videos/my-edit.mp4` |
| Direct MP4/WebM link | `https://cdn.example.com/my-edit.mp4` |
| YouTube | `https://www.youtube.com/watch?v=XXXXXXXXXXX`, `https://youtu.be/XXXXXXXXXXX` or `https://www.youtube.com/shorts/XXXXXXXXXXX` |
| Vimeo | `https://vimeo.com/123456789` |

YouTube and Vimeo links open in their embedded players automatically.

> **Tips**
> - GitHub rejects files over **100 MB** and recommends repos under 1 GB. For long or high-resolution videos, host them on **YouTube** (Unlisted works), **Vimeo** or a CDN, and paste the link.
> - `heroPreview` and the per-project `preview` clips must be **MP4/WebM files**, not YouTube links. Keep them short (5–10 s), muted, 720p, and ideally under 3–5 MB.
> - The placeholder clip (`SAMPLE_VIDEO` → `assets/videos/sample.mp4`) is a generated "SHOWREEL — placeholder" card. Replace every use of it before you share the site, then delete the file.

---

## 3. Edit projects

Projects are generated from the `PROJECTS` list in `script.js`. Each entry looks like this:

```js
{
  title: "Podcast Clip to Vertical Reel",
  category: "reels",                     // reels | youtube | talking | motion | cinematic | brand
  description: "One or two short sentences about the edit.",
  thumbnail: "assets/thumbnails/podcast-reel.jpg",
  video: "https://youtu.be/XXXXXXXXXXX", // what plays when the card is clicked
  preview: "assets/videos/podcast-reel-preview.mp4", // optional hover clip, or ""
  format: "9:16"                         // label on the card; "9:16" also opens a vertical player
}
```

- **Add a project:** copy a block, paste it into the list and edit it. Keep the comma between blocks.
- **Remove a project:** delete its block.
- **Reorder projects:** move the blocks. Cards appear in list order.
- **Filters** update by themselves. A category with no projects is hidden.
- **Rename or add a category:** edit `CATEGORIES` in `script.js`. The key, for example `reels`, is what projects use in `category`.

The placeholder titles and descriptions describe the type of work only. Replace them with your real projects. Don't list client names or results you can't share.

### Thumbnails
- Put images in `assets/thumbnails/` and point `thumbnail` at them.
- Cards are **4:3**. Images are cropped to fit, so keep the subject centred. **1280×960 JPG or WebP**, under ~250 KB, works well.
- For a vertical reel, a frame grab with blurred edges or a mockup on a dark background looks clean.
- Thumbnails lazy-load, so only images near the screen are downloaded.

---

## 4. Other content

| What | Where |
|---|---|
| Portrait | Save your photo as `assets/images/portrait.jpg` (4:5, about 800×1000). In `index.html`, change `portrait-placeholder.svg` to `portrait.jpg`. |
| Hero text, About text, Process steps, Skills | `index.html`. Each section is marked with a comment like `<!-- ============ ABOUT ============ -->` |
| Instagram, LinkedIn and Behance links | `index.html`: search for `data-placeholder` and replace each `href="#"` with your profile URL. Do it in both the Contact section and the footer. |
| WhatsApp pre-filled message | `index.html`: the `https://wa.me/918865011567?text=…` link |
| Colors and fonts | `style.css`: the `:root` variables at the top |
| Page title and description (SEO) | `index.html`: the `<title>` and `<meta name="description">` tags |
| Social share image | `index.html`: `og:image`. Use a 1200×630 JPG. Some platforms ignore SVG, and most need an absolute URL such as `https://<you>.github.io/<repo>/assets/images/og.jpg`. |

---

## 5. Contact form

GitHub Pages can't run server code, so the form is **mailto-based** by default.
When a visitor clicks **Send Message**, the site checks the fields, then opens their email app with a message to `vivekramola119@gmail.com` already filled in. The visitor still has to press send.

The form doesn't send anything by itself, and the page says so. If a visitor has no email app set up, the email address, phone number and WhatsApp button are shown next to the form.

### To receive messages directly (optional)
Use a free form service. These steps use [Formspree](https://formspree.io); Web3Forms and Getform work the same way.

1. Create a Formspree account and a new form. You get an endpoint like `https://formspree.io/f/abcdwxyz`.
2. In `index.html`, change the form's opening tag to:
   ```html
   <form class="form" id="contactForm" action="https://formspree.io/f/abcdwxyz" method="POST" data-reveal>
   ```
3. In `script.js`, in the contact-form section, replace the two lines that build the `mailto:` link with a call to `form.submit();`. The validation stays.
4. Submit the form once on the live site to confirm your Formspree account.

---

## 6. What's built in

- Responsive layout for desktop, tablet and mobile, with a full-screen mobile menu
- Hero with an animated grid, a moving playhead, a looping preview and a running timecode
- 16:9 showreel player with a custom play button. The video loads only when someone clicks play.
- Project grid with category filters, hover video previews on desktop and a video lightbox that handles vertical 9:16 videos
- Skill cards, an About section, and a process timeline that fills in as you scroll
- Click-to-call, mailto and WhatsApp links, plus a validated mailto form
- Accessibility: skip link, keyboard focus styles, ARIA labels, a native `<dialog>` for the video player (Esc closes it) and reduced-motion support
- SEO: title, meta description, Open Graph tags and Person structured data
- Performance: no libraries, lazy-loaded images, videos that load on demand, and the hero loop pauses when it's off screen

The only external request is Google Fonts (Inter and Space Grotesk). If it's blocked, the site falls back to system fonts.
