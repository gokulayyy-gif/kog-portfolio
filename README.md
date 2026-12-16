# KOG · Gokul's portfolio

Personal portfolio website for **Gokul (KOG)**, a freelance web developer based in Kerala, India.

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4** and **Framer Motion** (`motion`). Every page is pre-rendered as static HTML, so it's fast and hosts for free on Vercel.

---

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install        # first time only
npm run dev        # start the site at http://localhost:3000
```

Other commands:

```bash
npm run build      # production build (checks for errors)
npm run start      # run the production build locally
npm run lint       # check code style
```

---

## 2. Edit your content

**Everything you'll want to change is in one file: [`content/site.ts`](content/site.ts).**
You never need to touch the components.

| What | Where in `content/site.ts` |
|---|---|
| Name, headline, bio, stats, availability | `site` |
| Email, WhatsApp number, Behance/GitHub/LinkedIn/Instagram | `site.contact`, `site.socials` (leave a link `""` to hide it) |
| Contact form key and budget ranges | `site.contactForm` |
| Skills / tools | `skills` |
| Services and starting prices (₹ and $) | `services` |
| AI videos block | `aiVideo` |
| "Why KOG." reasons | `reasons` |
| Process steps | `processSteps` |
| Projects and case studies | `projects` |
| Testimonials | `testimonials` |

Anything marked **`[PLACEHOLDER]`** is sample text. Projects and testimonials with `isPlaceholder: true` show a red **Placeholder** badge on the site, so visitors know they're samples. Set it to `false` once you've added the real details.

### Images

- Hero character: `public/images/kog-character.png` (transparent PNG). Replace with a file of the same name to change it.
- Project images: `public/images/work/` (one `-cover`, `-desktop` and `-mobile` image per project). Current images are labelled placeholders.
  - Cover and desktop: **1600 × 1000 px** (16:10)
  - Mobile: **800 × 1400 px**
  - JPG or PNG. Next.js automatically resizes and converts them to modern formats.
- Link preview image (WhatsApp, LinkedIn): `app/opengraph-image.png` and `app/twitter-image.png` (1200 × 630 px).
- Favicon / app icon: `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`.

### Connect the contact form (2 minutes, free)

1. Go to <https://web3forms.com>, enter your email (`gokulayyy@gmail.com`) and click **Create Access Key**.
2. Copy the key from the email they send you.
3. Either paste it into `content/site.ts` → `contactForm.web3formsAccessKey`, **or** (better) add it in Vercel as an environment variable named `NEXT_PUBLIC_WEB3FORMS_KEY`.
4. Messages from the form now arrive in your inbox. Until a key is set, the form tells visitors to email you instead.

---

## 3. Add a new project

1. Add three images to `public/images/work/`, for example:
   `my-project-cover.jpg`, `my-project-desktop.jpg`, `my-project-mobile.jpg`
2. In `content/site.ts`, copy one of the blocks inside `projects: [...]` and paste it where you want it to appear (order on the site = order in the list).
3. Change:
   - `slug`: a unique URL name like `"my-project"` → the page will be `/work/my-project`
   - `title`, `summary`, `category`, `year`, `tags`, `liveUrl`
   - the three image paths and `alt`
   - `caseStudy`: replace `placeholderCaseStudy(...)` with your own object:

```ts
caseStudy: {
  brief: "What the client needed and why.",
  role: ["Design", "Development", "SEO"],
  process: [
    { title: "Discovery", text: "..." },
    { title: "Design", text: "..." },
    { title: "Build", text: "..." },
    { title: "Launch", text: "..." },
  ],
  highlights: ["Loads in under 1 second", "Online booking in 3 taps"],
  results: [
    { value: "98", label: "Lighthouse performance" },
    { value: "2×", label: "More enquiries" },
    { value: "7", label: "Days to launch" },
  ],
  stack: ["Next.js", "Tailwind CSS", "Vercel"],
},
```

4. Add your design presentation in `slides` (images and short .mp4 videos, shown full width and as a slideshow):

```ts
slides: [
  { src: "/images/work/my-project/home.jpg", alt: "Homepage design", caption: "Homepage" },
  { src: "/videos/my-project-scroll.mp4", alt: "Scrolling through the site", caption: "Motion", type: "video" },
],
```

   Optional: `previewVideo: "/videos/my-project-hover.mp4"` plays on the card when hovered, and `video: "https://youtu.be/..."` embeds a YouTube or Vimeo video on the case study page.
5. Set `isPlaceholder: false` (or delete that line).

The case study page, sitemap and link previews are created automatically. To remove a project, delete its block.

---

## 4. Deploy to Vercel (free)

1. Push this project to GitHub (it's already in your private repo `kog-portfolio`).
2. Go to <https://vercel.com>, sign up with GitHub, click **Add New → Project** and import `kog-portfolio`.
3. Leave the settings as they are (Vercel detects Next.js). Optionally add environment variables:
   - `NEXT_PUBLIC_SITE_URL` = your live address, e.g. `https://kog-portfolio.vercel.app`
   - `NEXT_PUBLIC_WEB3FORMS_KEY` = your Web3Forms key
4. Click **Deploy**. In about a minute your site is live.

From then on, every time you push a change to GitHub, Vercel redeploys automatically.

### Add your own domain later

1. Buy a domain (about ₹800–1,500 a year) from Cloudflare, Porkbun or Namecheap, e.g. `kog.dev` or `gokul.dev`.
2. In Vercel: **Project → Settings → Domains → Add**, type the domain, and follow the DNS instructions it shows.
3. Update `NEXT_PUBLIC_SITE_URL` in Vercel to the new domain and redeploy, so Google and link previews use it.

> Netlify also works: import the repo at <https://app.netlify.com>, it detects Next.js automatically.

---

## 5. How the project is organised

```
app/
  layout.tsx               fonts, SEO metadata, header/footer, theme script
  page.tsx                 home page (lists the sections in order)
  work/[slug]/page.tsx     case study pages (one per project, pre-built)
  sitemap.ts, robots.ts    sitemap.xml and robots.txt
  manifest.ts              web app manifest
  opengraph-image.png      link preview image
  icon.png, favicon.ico    icons
  globals.css              design tokens (colours, fonts), utilities, animations
components/
  layout/                  Header, MobileMenu, Footer, ThemeToggle
  sections/                Hero, Marquee, Work, Services, AiVideo, About,
                           WhyKog, Process, Testimonials, Contact, ContactForm
  ui/                      Button, SectionHeading, Reveal, ProjectCard, Tag,
                           PriceTag, CurrencyToggle, SocialLinks, Icons
  providers/               currency (₹/$) state
content/site.ts            ALL editable content
public/images/             character and project images
```

### Design system

- **Colours** are CSS variables in `app/globals.css` (`--bg`, `--ink`, `--muted`, `--line`, `--accent`…) with a light set and a `.dark` set. Change `--accent` to change the red everywhere.
- **Fonts**: Outfit (headings), Inter (body), JetBrains Mono (labels), loaded via `next/font` (self-hosted, no layout shift).
- **Light mode is the default**; the toggle remembers the visitor's choice.
- **Prices** switch between ₹ and $: visitors in India see ₹ first, everyone else sees $.

### Performance & accessibility notes

- All pages are static. Images use `next/image` (lazy-loaded, AVIF/WebP).
- Micro-interactions: toggle squash (theme and ₹/$ switches), magnetic buttons, tap feedback on every button, pill glide (desktop nav and ₹/$ switch), origin-aware mobile menu (grows out of the menu button), search expand (filter projects in Selected Work), and velocity tilt (project images lean with scroll speed).
- Hero intro and scroll reveals use CSS + IntersectionObserver; Framer Motion powers the mobile menu and loads only when it's opened. This keeps JavaScript small.
- Every animation is switched off for visitors with "reduce motion" enabled.
- Semantic HTML, skip link, visible focus rings, labelled controls, and colour contrast that passes WCAG AA.
- Local Lighthouse results: desktop 100 in all categories; mobile (slow-phone simulation) about 88–90 for performance and 100 for accessibility, best practices and SEO.
