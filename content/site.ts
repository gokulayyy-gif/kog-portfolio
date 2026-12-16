/**
 * ============================================================================
 *  SITE CONTENT: edit everything about your website from this one file.
 * ============================================================================
 *
 *  - Text, prices, projects and testimonials all live here.
 *  - Components read from this file, so you never need to touch them to update
 *    your content.
 *  - Anything marked [PLACEHOLDER] is sample content you should replace.
 *  - Images live in /public/images. Paths below start with "/images/...".
 */

/* ----------------------------------------------------------------------------
 *  Types (you normally don't need to edit these)
 * ------------------------------------------------------------------------- */

export type Price = {
  /** Starting price in Indian Rupees */
  inr: number;
  /** Starting price in US Dollars (shown to international visitors) */
  usd: number;
  /** Optional suffix, e.g. "/month" for recurring services */
  per?: string;
};

export type Service = {
  title: string;
  description: string;
  includes: string[];
  price: Price;
};

export type Project = {
  /** Used in the URL: /work/<slug>. Lowercase, words separated by dashes. */
  slug: string;
  title: string;
  /** One or two sentences shown on the project card */
  summary: string;
  /** Kind of project, e.g. "E-commerce" */
  category: string;
  year: string;
  /** Short tags shown on the card */
  tags: string[];
  /** Live site URL. Leave "" to hide the "Live site" button. */
  liveUrl: string;
  /** true shows a "Placeholder" badge until you add real details */
  isPlaceholder?: boolean;
  /**
   * Optional short screen recording that plays when someone hovers the card.
   * Put an .mp4 (5–10 seconds, muted, under ~3 MB) in /public/videos and
   * write its path here, e.g. "/videos/restaurant.mp4". Leave "" for none.
   */
  previewVideo?: string;
  /**
   * Optional full video for the case study page: a YouTube or Vimeo link,
   * e.g. "https://www.youtube.com/watch?v=..." or "https://vimeo.com/123".
   */
  video?: string;
  /**
   * Your design presentation, shown Behance-style on the case study page
   * (full-width, one after another) and as a full-screen slideshow.
   * - Images: 1600 px wide or more (PNG/JPG). Put them in /public/images/work.
   * - Videos: short .mp4 screen recordings in /public/videos, with
   *   type: "video". They autoplay muted and loop, like GIFs.
   */
  slides: { src: string; alt: string; caption?: string; type?: "image" | "video" }[];
  images: {
    cover: string;
    desktop: string;
    mobile: string;
    /** Describe the images for screen readers and SEO */
    alt: string;
  };
  caseStudy: {
    brief: string;
    role: string[];
    process: { title: string; text: string }[];
    highlights: string[];
    results: { value: string; label: string }[];
    stack: string[];
  };
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Keep true until you have a real quote, so the site shows it is a sample */
  isPlaceholder: boolean;
};

/* ----------------------------------------------------------------------------
 *  1. About you
 * ------------------------------------------------------------------------- */

export const site = {
  /**
   * Your live website address, without a trailing slash. Used for SEO,
   * the sitemap and link previews. Change it after you buy a domain.
   * You can also set NEXT_PUBLIC_SITE_URL in Vercel instead.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kog-portfolio.vercel.app",

  brand: "KOG",
  name: "Gokul",
  role: "Freelance Web Developer",
  location: "Kerala, India",
  locationLine: "Based in Kerala, India. Working with clients worldwide.",
  timezone: "IST (UTC+5:30)",
  available: true,
  availabilityText: "Available for new projects",

  /** Short line under your name in the hero */
  headline: "I design and build fast, modern websites that bring in customers.",
  /** The supporting sentence under the headline */
  valueStatement:
    "For small businesses, startups and designers who want a site that looks premium, loads instantly and is delivered on time.",

  /** Used for Google results and link previews (about 150 characters) */
  seoDescription:
    "Gokul (KOG) is a freelance web developer in Kerala, India, building fast, modern, responsive websites for businesses, startups and designers worldwide.",

  bio: [
    "I'm Gokul, a web developer and computer science engineering student based in Kerala, working with clients worldwide.",
    "Over the last two years I've built websites for online learning centres, restaurants, e-commerce brands, clinics, salons, gyms and real estate businesses.",
    "I care about the details: clean design, fast load times, smooth animation, and solving the tricky problems properly. You get quick replies, quick delivery and fair pricing, and I do exactly what I say I'll do.",
  ],

  /** Small facts shown in the About section. Keep them true. */
  stats: [
    { value: "2", label: "Years building websites" },
    { value: "6+", label: "Websites delivered" },
    { value: "3", label: "Languages: English, Malayalam, Hindi" },
  ],

  /* --------------------------------------------------------------------------
   *  2. Contact & social links. Leave a link "" to hide it.
   * ----------------------------------------------------------------------- */
  contact: {
    email: "gokulayyy@gmail.com",
    /** WhatsApp number in international format, digits only (91 = India) */
    whatsapp: "919497878081",
    whatsappMessage: "Hi Gokul, I found your website and I'd like to discuss a project.",
  },

  socials: {
    behance: "https://www.behance.net/gokulpnairkog",
    github: "", // e.g. "https://github.com/your-username"
    linkedin: "", // e.g. "https://www.linkedin.com/in/your-name"
    instagram: "", // e.g. "https://www.instagram.com/your-handle" (great for showing AI videos)
  },

  /* --------------------------------------------------------------------------
   *  3. Contact form (Web3Forms, free)
   *  1. Go to https://web3forms.com, enter your email, and copy the Access Key.
   *  2. Paste it below (or set NEXT_PUBLIC_WEB3FORMS_KEY in Vercel).
   *  Messages will arrive in your email inbox.
   * ----------------------------------------------------------------------- */
  contactForm: {
    // This key is safe to be public: Web3Forms keys only allow sending to your inbox.
    web3formsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "1434bf2f-348f-4c39-8309-064f95aeb890",
    endpoint: "https://api.web3forms.com/submit",
    budgets: {
      inr: ["Under ₹10,000", "₹10,000 – ₹25,000", "₹25,000 – ₹50,000", "₹50,000+", "Not sure yet"],
      usd: ["Under $250", "$250 – $500", "$500 – $1,000", "$1,000+", "Not sure yet"],
    },
  },
};

/* ----------------------------------------------------------------------------
 *  4. Skills & tools (shown in About). Remove anything you don't offer.
 * ------------------------------------------------------------------------- */

export const skills: string[] = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Framer Motion",
  "Figma",
  "Git & GitHub",
  "Vercel",
  "Responsive design",
  "SEO",
  "Razorpay",
  "Stripe",
];

/* ----------------------------------------------------------------------------
 *  5. Services & starting prices
 * ------------------------------------------------------------------------- */

export const services: Service[] = [
  {
    title: "Landing pages",
    description: "One focused page that turns visitors into enquiries, sign-ups or sales.",
    includes: ["Custom design", "Mobile-first", "Contact or lead form", "Basic SEO"],
    price: { inr: 7000, usd: 149 },
  },
  {
    title: "Business websites",
    description: "A complete, professional website for your business, up to 5 pages.",
    includes: ["Up to 5 pages", "WhatsApp & contact form", "Google Maps", "SEO setup"],
    price: { inr: 15000, usd: 299 },
  },
  {
    title: "Website redesign",
    description: "Turn an outdated or slow website into a modern one your customers trust.",
    includes: ["Fresh modern design", "Content restructure", "Speed boost", "Mobile fixes"],
    price: { inr: 10000, usd: 249 },
  },
  {
    title: "E-commerce setup",
    description: "A custom online store with product pages, cart and secure payments.",
    includes: ["Product catalogue", "Cart & checkout", "Razorpay or Stripe", "Order emails"],
    price: { inr: 25000, usd: 499 },
  },
  {
    title: "Figma to website",
    description: "Your designs, built pixel-perfect, responsive and animated in code.",
    includes: ["Pixel-perfect build", "Responsive layouts", "Smooth animations", "Clean code"],
    price: { inr: 8000, usd: 199 },
  },
  {
    title: "Maintenance & speed",
    description: "Monthly care: updates, fixes, backups and performance tuning.",
    includes: ["Content updates", "Bug fixes", "Speed optimisation", "Monthly check-up"],
    price: { inr: 2500, usd: 49, per: "/month" },
  },
];

/* ----------------------------------------------------------------------------
 *  5b. AI videos (shown as a highlighted block under Services)
 * ------------------------------------------------------------------------- */

export const aiVideo = {
  title: "AI videos & reels.",
  description:
    "Beyond websites, I create scroll-stopping AI videos for Instagram, YouTube and ads: funny AI comedy skits, product promos and short-form reels that get shared.",
  includes: ["AI comedy skits", "Instagram reels", "YouTube shorts", "Product promos", "Script & concept", "Captions & music"],
  price: { inr: 1500, usd: 39, per: "/video" } as Price,
  /** Optional: link to your reels (Instagram, YouTube). Leave "" to hide. */
  showreelUrl: "",
};

/* ----------------------------------------------------------------------------
 *  6. "Why KOG." reasons
 * ------------------------------------------------------------------------- */

export const reasons = [
  { title: "Replies within hours", text: "No chasing. You'll always know where your project stands." },
  { title: "Delivered fast", text: "Most landing pages go live within a week, without cutting corners." },
  { title: "Modern by default", text: "Clean, premium design that makes your business look established." },
  { title: "Fair, clear pricing", text: "A fixed quote before we start. No surprise invoices." },
  { title: "One person, start to finish", text: "Design, build and launch handled by me, so nothing gets lost." },
];

/* ----------------------------------------------------------------------------
 *  7. Process
 * ------------------------------------------------------------------------- */

export const processSteps = [
  { title: "Discuss", text: "A quick call or chat to understand your business, goals, budget and timeline." },
  { title: "Design", text: "I plan the pages and design the look, and you give feedback before any code." },
  { title: "Build", text: "I build it fast, responsive and SEO-ready, sharing progress as I go." },
  { title: "Launch", text: "We go live on your domain, and I make sure everything works perfectly." },
];

/* ----------------------------------------------------------------------------
 *  8. Projects (Selected work + case study pages)
 *  To add a project: copy one block, give it a new unique slug, and add its
 *  images to /public/images/work. See README for details.
 * ------------------------------------------------------------------------- */

/** Shared placeholder case study text. Replace per project with real details. */
const placeholderCaseStudy = (focus: string): Project["caseStudy"] => ({
  brief: `[PLACEHOLDER] Describe the client's business and what they needed. For example: they needed ${focus}, and their old setup was slow, hard to update or not working on mobile.`,
  role: ["Design", "Front-end development", "Responsive build", "Launch & SEO"],
  process: [
    { title: "Discovery", text: "[PLACEHOLDER] What you learned about the client, their customers and goals." },
    { title: "Design", text: "[PLACEHOLDER] How you planned the layout, style and key pages." },
    { title: "Build", text: "[PLACEHOLDER] How you built it, and any challenges you solved." },
    { title: "Launch", text: "[PLACEHOLDER] How you launched it and handed it over." },
  ],
  highlights: [
    "[PLACEHOLDER] A technical detail you're proud of (e.g. fast image loading).",
    "[PLACEHOLDER] A feature that made the client's life easier.",
    "[PLACEHOLDER] How you made it work perfectly on phones.",
  ],
  results: [
    { value: "[—]", label: "PLACEHOLDER: e.g. Lighthouse score" },
    { value: "[—]", label: "PLACEHOLDER: e.g. More enquiries" },
    { value: "[—]", label: "PLACEHOLDER: e.g. Days to launch" },
  ],
  stack: ["Next.js", "Tailwind CSS", "Vercel"],
});

/** Shared placeholder slides. Replace per project with your real designs. */
const placeholderSlides: Project["slides"] = [
  { src: "/images/work/slides/slide-1.jpg", alt: "Placeholder slide: homepage design", caption: "Homepage" },
  { src: "/images/work/slides/slide-2.jpg", alt: "Placeholder slide: style guide", caption: "Colours & type" },
  { src: "/images/work/slides/slide-3.jpg", alt: "Placeholder slide: inner page design", caption: "Inner pages" },
  { src: "/images/work/slides/slide-4.jpg", alt: "Placeholder slide: mobile screens", caption: "Mobile screens" },
];

export const projects: Project[] = [
  {
    slug: "kog-learning-center",
    title: "KOG Learning Center",
    summary: "A free video learning app for engineering students: pick your branch, find your subject and start learning in three taps.",
    category: "Education · Web app",
    year: "2025",
    tags: ["Next.js", "Firebase", "Web app", "Admin panel"],
    liveUrl: "https://kog-learning-center.vercel.app",
    isPlaceholder: false,
    previewVideo: "/videos/learning-center-hover.mp4",
    images: {
      cover: "/images/work/learning-center/cover.jpg",
      desktop: "/images/work/learning-center/desktop.jpg",
      mobile: "/images/work/learning-center/mobile.jpg",
      alt: "KOG Learning Center shown on desktop and mobile",
    },
    slides: [
      { src: "/images/work/learning-center/01-cover.jpg", alt: "KOG Learning Center cover slide", caption: "KOG Learning Center" },
      { src: "/images/work/learning-center/02-overview.jpg", alt: "Overview: the problem, the idea and the numbers", caption: "Overview" },
      { src: "/images/work/learning-center/03-landing.jpg", alt: "Landing page design on desktop", caption: "Landing page" },
      { src: "/images/work/learning-center/04-onboarding.jpg", alt: "Onboarding flow: choose branch, semester and scheme", caption: "Onboarding in three taps" },
      { src: "/videos/learning-center-flow.mp4", alt: "Screen recording of the flow from landing page to video lesson", caption: "The full flow", type: "video" },
      { src: "/images/work/learning-center/05-dashboard.jpg", alt: "Student dashboard with subjects and progress", caption: "Dashboard" },
      { src: "/images/work/learning-center/06-player.jpg", alt: "Subject page with video player and module list", caption: "Video lessons" },
      { src: "/images/work/learning-center/07-mobile.jpg", alt: "Mobile screens of the app", caption: "Mobile first" },
      { src: "/images/work/learning-center/08-dark.jpg", alt: "Dark mode screens", caption: "Dark mode" },
      { src: "/images/work/learning-center/09-tech.jpg", alt: "How it is built: stack and architecture", caption: "Under the hood" },
    ],
    caseStudy: {
      brief:
        "Engineering students waste time hunting for good lecture videos across YouTube playlists, WhatsApp groups and drives. KOG Learning Center puts them in one place, organised by branch, semester and subject, so a student can open the site and start learning in seconds.",
      role: ["Product idea", "UI/UX design", "Full-stack development", "Admin tools", "Launch"],
      process: [
        { title: "Discovery", text: "Mapped the full syllabus (10 branches, 124 subjects) and looked at how students actually search for lectures: on their phones, between classes." },
        { title: "Design", text: "Designed a clean, mobile-first flow: choose your branch, semester and scheme once, then land on a dashboard with only your subjects. Light and dark themes from day one." },
        { title: "Build", text: "Built with Next.js and TypeScript, Firebase for sign-in and data, and a protected admin panel so new videos and notes can be added without touching code." },
        { title: "Launch", text: "Deployed on Vercel with locked-down database rules and server-checked admin routes, so only the admin can change content." },
      ],
      highlights: [
        "Google sign-in or guest mode: students can start learning without creating an account.",
        "Progress tracking so students can see which lessons they've finished.",
        "Admin panel with drag-and-drop ordering and bulk add, so a whole module goes live in minutes.",
        "Video uploads through a streaming service and PDF notes stored in the cloud.",
        "Secure by design: database rules plus server-side admin checks.",
      ],
      results: [
        { value: "10", label: "Engineering branches covered" },
        { value: "124", label: "Subjects organised" },
        { value: "3", label: "Taps from landing page to lesson" },
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase Auth", "Firestore", "Vercel", "Vercel Blob", "Bunny Stream"],
    },
  },
  {
    slug: "nupura-dance-school",
    title: "Nupura School of Classical Dance",
    summary: "A website concept for a Bharatanatyam and Kuchipudi school in Kerala: achievements, performance videos and online admissions.",
    category: "Concept · Dance school",
    year: "2026",
    tags: ["Web design", "Concept", "Mobile", "Admissions"],
    liveUrl: "",
    isPlaceholder: false,
    previewVideo: "/videos/nupura-hover.mp4",
    images: {
      cover: "/images/work/nupura/cover.jpg",
      desktop: "/images/work/nupura/desktop.jpg",
      mobile: "/images/work/nupura/mobile.jpg",
      alt: "Nupura dance school website design on desktop and mobile",
    },
    slides: [
      { src: "/images/work/nupura/01-cover.jpg", alt: "Nupura cover slide", caption: "Nupura" },
      { src: "/images/work/nupura/02-brief.jpg", alt: "The brief and the three goals", caption: "The brief" },
      { src: "/images/work/nupura/03-style.jpg", alt: "Colours, fonts and photo style", caption: "Colour, type & image" },
      { src: "/images/work/nupura/04-home.jpg", alt: "Home page design on desktop", caption: "Home" },
      { src: "/videos/nupura-flow.mp4", alt: "Scrolling through the Nupura website design", caption: "Scroll through the site", type: "video" },
      { src: "/images/work/nupura/05-classes.jpg", alt: "Guru and classes page designs", caption: "The guru & classes" },
      { src: "/images/work/nupura/06-achievements.jpg", alt: "Achievements section design", caption: "Achievements" },
      { src: "/images/work/nupura/07-videos.jpg", alt: "Performance videos section design", caption: "Performance videos" },
      { src: "/images/work/nupura/08-register.jpg", alt: "Student registration form design", caption: "Online registration" },
      { src: "/images/work/nupura/09-mobile.jpg", alt: "Mobile screens", caption: "Made for phones" },
      { src: "/images/work/nupura/10-closing.jpg", alt: "Closing slide", caption: "Thank you" },
    ],
    caseStudy: {
      brief:
        "A concept project: a classical dance school in Thrissur, Kerala, teaching Bharatanatyam and Kuchipudi, needs one beautiful place to show its achievements, share performance videos and take new student registrations online instead of over the phone.",
      role: ["Concept", "UI/UX design", "Brand style", "Mobile design"],
      process: [
        { title: "Discovery", text: "Listed what parents look for before joining a dance class: the guru, class timings, results on stage, and an easy way to sign up." },
        { title: "Style", text: "Built a look from the stage itself: dancers toned in one deep red on black, with kasavu off-white Bodoni headings and zari-gold borders, like an Onam set-mundu." },
        { title: "Design", text: "Designed every section: home, the guru, classes and timings, achievements, performance videos, and a short registration form." },
        { title: "Mobile", text: "Reworked each screen for phones, since most parents will find the school through Instagram or WhatsApp." },
      ],
      highlights: [
        "A hero where the dancer's hand rises in front of the school's name, for a layered, editorial feel.",
        "Class cards with ages, days and timings, so parents can pick a batch at a glance.",
        "An achievements section with numbers and a timeline of awards.",
        "A short, six-field registration form that books a free trial class.",
      ],
      results: [
        { value: "7", label: "Sections designed" },
        { value: "2", label: "Layouts: desktop and mobile" },
        { value: "6", label: "Fields in the registration form" },
      ],
      stack: ["UI design", "Responsive layout", "Bodoni Moda", "Inter"],
    },
  },
  {
    slug: "ecommerce-store",
    title: "E-commerce Store",
    summary: "An online store for clothing, jewellery and handmade products, with secure checkout.",
    category: "E-commerce",
    year: "2025",
    tags: ["Next.js", "Payments", "Cart"],
    liveUrl: "",
    isPlaceholder: true,
    images: {
      cover: "/images/work/ecommerce-store-cover.jpg",
      desktop: "/images/work/ecommerce-store-desktop.jpg",
      mobile: "/images/work/ecommerce-store-mobile.jpg",
      alt: "E-commerce store shown on desktop and mobile",
    },
    slides: placeholderSlides,
    caseStudy: placeholderCaseStudy("to sell their products online with secure payments"),
  },
  {
    slug: "booking-website",
    title: "Clinic, Salon & Gym Booking",
    summary: "Booking websites that let customers see services and reserve a slot in seconds.",
    category: "Booking",
    year: "2024",
    tags: ["React", "Booking flow", "WhatsApp"],
    liveUrl: "",
    isPlaceholder: true,
    images: {
      cover: "/images/work/booking-website-cover.jpg",
      desktop: "/images/work/booking-website-desktop.jpg",
      mobile: "/images/work/booking-website-mobile.jpg",
      alt: "Booking website for a clinic, salon or gym shown on desktop and mobile",
    },
    slides: placeholderSlides,
    caseStudy: placeholderCaseStudy("customers to book appointments online instead of calling"),
  },
  {
    slug: "real-estate-listings",
    title: "Real Estate Listings",
    summary: "A property listings website with search, filters and enquiry forms.",
    category: "Real estate",
    year: "2024",
    tags: ["Next.js", "Filters", "Listings"],
    liveUrl: "",
    isPlaceholder: true,
    images: {
      cover: "/images/work/real-estate-listings-cover.jpg",
      desktop: "/images/work/real-estate-listings-desktop.jpg",
      mobile: "/images/work/real-estate-listings-mobile.jpg",
      alt: "Real estate listings website shown on desktop and mobile",
    },
    slides: placeholderSlides,
    caseStudy: placeholderCaseStudy("to showcase properties and collect enquiries from buyers"),
  },
];

/* ----------------------------------------------------------------------------
 *  9. Testimonials
 *  These are clearly marked samples. Replace with real quotes from clients
 *  (ask permission first), then set isPlaceholder to false.
 * ------------------------------------------------------------------------- */

export const testimonials: Testimonial[] = [
  {
    quote: "Your client's quote goes here. Ask a happy client for 2–3 sentences about working with you.",
    name: "Client name",
    role: "Role, Company",
    isPlaceholder: true,
  },
  {
    quote: "A second client quote. Mention something specific, like speed, communication or results.",
    name: "Client name",
    role: "Role, Company",
    isPlaceholder: true,
  },
  {
    quote: "A third client quote. Short and genuine works best.",
    name: "Client name",
    role: "Role, Company",
    isPlaceholder: true,
  },
];

/* ----------------------------------------------------------------------------
 *  10. Navigation
 * ------------------------------------------------------------------------- */

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

/** Builds the WhatsApp chat link from the number and message above. */
export const whatsappUrl = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
  site.contact.whatsappMessage,
)}`;
