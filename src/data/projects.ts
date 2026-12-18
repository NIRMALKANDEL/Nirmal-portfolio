export type ProjectLinks = {
  github?: string;
  githubFrontend?: string;
  githubBackend?: string;
  live?: string;
};

export type ProjectTheme = {
  /** Brand colour taken from the project's own UI / preview art. */
  accent: string;
  /** Deep background tone for the card's 3D scene. */
  deep: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  technologies: string[];
  features: string[];
  implementation: string[];
  links: ProjectLinks;
  status: "live" | "completed" | "in-progress";
  featured: boolean;
  builtWithClaude?: boolean;
  category: "Full Stack / Mobile" | "AI / Full Stack" | "Full Stack" | "Full Stack CRUD" | "Frontend";
  image: string;
  theme: ProjectTheme;
};

// Content verified directly against github.com/NIRMALKANDEL repositories
// (package.json + source tree) and the resume. No invented features,
// metrics, or URLs. Ordered by completeness and quality, strongest first.
export const projects: Project[] = [
  {
    slug: "paylog",
    title: "Paylog",
    tagline: "A personal finance tracker for Android, iPhone and the web, with a home-screen quick-note widget",
    description: "A personal finance tracker with a Flask + SQLite backend that serves both the website and a JSON API (/api/v1), and a native Android + iOS app built with React Native and Expo. Users log expenses and income, set budgets and savings goals, schedule recurring transactions, scan payment receipts, and add entries in plain text like \"250 lunch\" — including straight from a home-screen widget without opening the app. Built using Claude AI.",
    problem: "Know where your money goes — with logging fast enough to actually keep up. Paylog is the next version of Spendly: a real native mobile app, a home-screen widget, and sign-ins that last 30 days, fixing the old app's habit of logging Android users out.",
    technologies: [
      "Python",
      "Flask",
      "SQLite",
      "Jinja",
      "Chart.js",
      "Tesseract.js",
      "React Native",
      "Expo",
      "Expo Router",
      "TypeScript",
      "Kotlin",
      "pytest",
      "GitHub Actions",
    ],
    features: [
      "Accounts: register, sign in, forgot/reset password by email, email confirmation, change email/password, CSV + full JSON backup export, delete account",
      "Expenses and income with categories, search, filter, sort and CSV import",
      "Budgets (overall + per category), savings goals and recurring transactions",
      "Analytics with charts and plain-language insights",
      "5 calculators: savings growth, goal planner, time to goal, emergency fund and loan EMI",
      "Quick note: type \"250 lunch\", \"salary 65000\" or \"2k rent yesterday\" — one entry per line, with a live preview",
      "Android home-screen widget: a note card that saves entries without opening the app, with Undo and offline queueing",
      "Receipt scanning for GPay / PhonePe / Paytm / BHIM screenshots and bills, read on the phone",
      "Light / dark / system mode, 6 colour themes and 7 currencies (₹ with Indian grouping)",
    ],
    implementation: [
      "Flask backend split into routes (auth, transactions, budgets, goals, recurring, receipts, analytics, settings, api) and services; one server powers the website and the /api/v1 JSON API the mobile app uses.",
      "Mobile app (Expo SDK 57, React Native 0.86, Expo Router, TypeScript) stores a random 30-day sign-in token in Android Keystore / iOS Keychain that renews on every use; the server keeps only a SHA-256 hash of each token.",
      "A custom Expo module written in Kotlin powers the Android widget's note card and background sync, so offline notes are sent later and keep the day they were written.",
      "Receipt text is read on-device (Google ML Kit / Apple Vision on mobile, Tesseract.js on the web); an optional mode can read receipt images with Claude, and every field is re-validated before the user confirms.",
      "Backend tested with pytest; GitHub Actions CI runs the backend tests plus the mobile TypeScript typecheck and lint on every push.",
    ],
    links: {
      github: "https://github.com/NIRMALKANDEL/Paylog",
      live: "https://devnirmal.pythonanywhere.com",
    },
    status: "live",
    featured: true,
    builtWithClaude: true,
    category: "Full Stack / Mobile",
    image: "/projects/paylog.svg",
    theme: { accent: "#e8a33d", deep: "#062b27" },
  },
  {
    slug: "devtinder",
    title: "DevTinder",
    tagline: "A Tinder-style networking app for developers",
    description: "A full-stack developer-networking application — think Tinder, but for developers to discover and connect with each other. The frontend (devTinder-web) is a React + Redux Toolkit SPA; the backend (devTinder) is a Node.js/Express REST API with MongoDB, JWT authentication, and a connection-request system.",
    problem: "Build a complete two-sided MERN application — secure auth, a feed with actionable cards, and a request/connection workflow — split cleanly across separate frontend and backend repositories.",
    technologies: [
      "React 19",
      "Redux Toolkit",
      "React Router",
      "Tailwind CSS",
      "DaisyUI",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt",
    ],
    features: [
      "JWT-based authentication with protected routes and auth middleware",
      "User signup, login, and profile editing",
      "Developer feed of discoverable profiles (UserCard)",
      "Send, view, and respond to connection requests",
      "Connections list of accepted matches",
      "RESTful API with dedicated auth, profile, request and user routes",
    ],
    implementation: [
      "Backend: Express app (app.js) wires config/Database.js, models (user.js, connectionRequest.js), middlewares/auth.js, and routes (auth, profile, request, user).",
      "Passwords hashed with bcryptjs; sessions handled via JWT stored in an httpOnly cookie (cookie-parser).",
      "Frontend: Redux Toolkit slices (userSlice, feedSlice, requestSlice, connectionSlice) manage feed, requests and connections, consumed by Feed, Requests, Connections, Profile and EditProfile components.",
      "Containerized and deployed on AWS ECS.",
    ],
    links: {
      githubFrontend: "https://github.com/NIRMALKANDEL/devTinder-web",
      githubBackend: "https://github.com/NIRMALKANDEL/devTinder",
      live: "https://www.projectdev.in",
    },
    status: "live",
    featured: true,
    category: "Full Stack",
    image: "/projects/devtinder.svg",
    theme: { accent: "#2dd4bf", deep: "#0a1424" },
  },
  {
    slug: "the-commonplace-book",
    title: "The Commonplace Book",
    tagline: "A poetry and stories portfolio for a published poet, with a private writing desk only she can publish from",
    description: "A live portfolio and journal for the poet Vandana Basnet, built with Next.js 15 and TypeScript. Visitors browse her poems, stories and articles on a 3D bookshelf of six shelves, read them as postcards in a searchable journal, and find her debut collection Things I Told the Sky. Behind it sits /desk, a private writing desk she opens with Google sign-in to write, autosave, schedule and publish from her phone.",
    problem: "Give a writer one home for her work that she can update herself every day, from her phone, without touching code — while the public site stays fast, well indexed and secure.",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Framer Motion",
      "MongoDB Atlas",
      "NextAuth (Google)",
      "Cloudinary",
      "Resend",
      "Zod",
      "Playwright",
      "Vercel",
    ],
    features: [
      "Homepage hero with falling pressed petals, ink-drawn title and a typewriter line",
      "A 3D bookshelf of six shelves (Micro Poetry, Long Stanzas, Short Stories, Longer Worlds, After Hours, Articles), keyboard-operable",
      "Journal of every published piece as postcards, with shelf filter, search, share buttons and related pieces",
      "Book page for Things I Told the Sky with cover, back-cover poem, certificate and buy link",
      "Private /desk (installable as a phone app): block editor with images, autosave with an offline copy, publish, schedule, unpublish, focus mode and a daily streak",
      "Contact form that emails her through Resend, with a honeypot and per-IP rate limit",
      "\"Dusk Letter\" light theme and \"Plum dusk\" dark theme, with reduced-motion support",
      "RSS feed, sitemap, a share image per post and Schema.org data (Person, Book, BlogPosting)",
    ],
    implementation: [
      "App Router route groups separate the public site ((site)) from the desk; pages are static with 5-minute revalidation, so scheduled posts go live on their own.",
      "NextAuth Google sign-in is limited to one allowed email; every desk API call checks the session and the request's origin, and the desk is noindex.",
      "Posts are stored in MongoDB as one plain-text body; the desk edits them as text and picture blocks and joins them back on save. Images upload straight to Cloudinary with a server-signed request.",
      "Without a database the site runs on built-in sample pages, so it can be run and reviewed with no keys.",
      "Strict Content-Security-Policy and security headers; GA4 loads only after cookie consent.",
      "Playwright tests check every page at 10 screen widths in light and dark mode, plus the full desk flow: write, autosave, publish, schedule, focus mode and streak.",
    ],
    links: {
      github: "https://github.com/NIRMALKANDEL/Vandana-s-Portfolio",
      live: "https://thecommonplacebook.in",
    },
    status: "live",
    featured: true,
    category: "Full Stack",
    image: "/projects/the-commonplace-book.svg",
    theme: { accent: "#b79ad9", deep: "#221b26" },
  },
  {
    slug: "webpitch",
    title: "WebPitch",
    tagline: "A website-pitch platform where small businesses try a live demo site built for their industry",
    description: "A Next.js 16 site that sells websites to small businesses by showing rather than telling. Visitors open one of 13 live demo websites built for their industry — restaurant, salon, real estate, dental, furniture, fashion and more — then ask for one of their own through an enquiry form that arrives already filled in. It also has industry pages, a feature gallery, and pricing shown in the visitor's own currency.",
    problem: "Small businesses struggle to picture what a website could do for them. WebPitch lets them click through a working site made for their kind of business, then turn that into an enquiry in a couple of taps.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Motion",
      "React Three Fiber",
      "Three.js",
      "Lucide",
      "Web3Forms",
      "Vercel",
    ],
    features: [
      "13 separate demo websites for fictional businesses, each with its own design and interactive parts",
      "Interactive demo features such as a 3D room planner, a 3D chair configurator, a 3D tower with day/night, a dental appointment scheduler, a WhatsApp order cart and an EMI calculator",
      "A floating demo bar on every demo: all demos, previous/next, a demo switcher, \"Get a Website Like This\" and WhatsApp",
      "13 industry pages from one template and an all-demos page with an industry filter",
      "\"What's possible\" feature gallery with live 3D and video, and an \"I want this\" picker",
      "Pricing with packages, add-ons and care plans in 7 currencies, picked from the visitor's country",
      "Enquiry form prefilled from the demo, industry, package and features the visitor chose",
      "Dark / light theme and a homepage 3D demo carousel",
    ],
    implementation: [
      "App Router route groups split the main site ((site)) from the demo websites ((demo-sites)); each demo has its own layout, fonts and shared DemoShell.",
      "Content lives in plain data files (demos, industries, pricing, features, FAQ), so names, copy and prices are edited in one place.",
      "src/proxy.ts reads Vercel's x-vercel-ip-country header on the first visit and sets a currency cookie; pages stay static and prices render on the client, with a timezone fallback locally.",
      "3D scenes load through next/dynamic behind a Scene3DGate that mounts them only near the viewport and only on devices that can handle WebGL, showing a still image otherwise.",
      "The enquiry form posts to Web3Forms from the browser and only shows \"sent\" on success; on any error it keeps the visitor's text and offers a prefilled WhatsApp message.",
      "Deployed on Vercel with every push to master going to production; all demo businesses are labelled as concepts and set to noindex.",
    ],
    links: {
      github: "https://github.com/NIRMALKANDEL/webpitch",
      live: "https://webpitch.vercel.app",
    },
    status: "live",
    featured: true,
    category: "Frontend",
    image: "/projects/webpitch.svg",
    theme: { accent: "#9686ff", deep: "#0f0d22" },
  },
  {
    slug: "nibblr",
    title: "Nibblr",
    tagline: "A food-delivery app covering the full ordering flow",
    description: "A food-delivery web app built with React 18, Redux Toolkit and Tailwind CSS. Users discover restaurants with search, filters and sorting, browse menus, manage a persistent cart, check out with an interactive delivery-address map and coupon codes, and view their order history — backed by live restaurant data with an offline-friendly sample-data fallback.",
    problem: "Build a complete, resilient ordering experience on the frontend alone — real third-party data that can fail at any time, a cart and orders that survive reloads, and a checkout that feels real without a backend.",
    technologies: [
      "React 18",
      "Redux Toolkit",
      "React Router",
      "Tailwind CSS",
      "Leaflet / OpenStreetMap",
      "Parcel",
      "Jest",
      "React Testing Library",
    ],
    features: [
      "Restaurant search with combinable filters (rating, pure veg, fast delivery), sorting and cuisine chips",
      "Location picker using browser geolocation or manual search",
      "Restaurant menus with a top-picks carousel and a veg-only toggle",
      "Cart with live subtotal / fees / GST breakdown, persisted to localStorage",
      "Checkout with a Leaflet map address picker, coupon validation and a mock COD / card payment flow",
      "Order confirmation, order history and one-click reorder",
      "Favorites, recently viewed restaurants and a demo login gating checkout",
      "Shimmer loaders, offline banner, error boundary and 404 page",
    ],
    implementation: [
      "Redux Toolkit slices manage cart, favorites, orders and location; state is persisted to localStorage with every read/write wrapped in try/catch.",
      "Utils/api.js fetches live restaurant data directly, falls back through CORS proxies, and finally to bundled sample data with a visible banner — so the UI never gets stuck.",
      "Menu parsing handles both flat and nested category response shapes.",
      "Card details in the mock payment flow are format-validated (Luhn check, expiry, CVV) and then discarded — never stored or sent anywhere.",
      "Unit tests with Jest + React Testing Library; deployed on Vercel as a static SPA.",
    ],
    links: {
      github: "https://github.com/NIRMALKANDEL/Food-dilivery-app-",
      live: "https://nibblr-azure.vercel.app",
    },
    status: "live",
    featured: false,
    category: "Frontend",
    image: "/projects/nibblr.svg",
    theme: { accent: "#f97316", deep: "#1f1206" },
  },
  {
    slug: "netflix-gpt",
    title: "Netflix GPT",
    tagline: "A Netflix-style streaming UI with GPT-powered movie search",
    description: "A Netflix-inspired movie browsing app built with React and Firebase. Users sign in with Firebase Authentication, browse Now Playing / Popular / Top Rated / Upcoming titles pulled from the TMDB API, watch trailers, and use an AI-powered search bar (built on Google's Gemini API) to get movie recommendations from natural-language queries.",
    problem: "Recreate a production-grade streaming UI end-to-end — auth, live movie data, and an AI layer on top — rather than a static clone.",
    technologies: [
      "React 19",
      "Redux Toolkit",
      "React Router",
      "Tailwind CSS",
      "Firebase Auth",
      "TMDB API",
      "Google Gemini AI",
    ],
    features: [
      "Firebase Authentication (sign up, login, protected routes)",
      "Browse Now Playing, Popular, Top Rated & Upcoming movies via TMDB API",
      "AI-powered movie search using Google's Gemini API",
      "Trailer playback for movies and search results",
      "Redux Toolkit for global state (auth, movies, GPT search, UI config)",
      "Responsive, Netflix-style browse UI with header, hero banner and rows",
      "Static Help Center / Terms / Legal Notices pages",
    ],
    implementation: [
      "Custom hooks (useNowPlayingMovies, usePopularMovies, useTopRatedMovies, useUpcomingMovies, useMovieTrailer) fetch and cache TMDB data into Redux slices.",
      "geminiAi.js wraps the Gemini API call for the GPT search bar and formats the response into a movie list.",
      "firebase.js initializes Firebase Auth; auth state is synced into a userSlice and gates the Browse route.",
      "Deployed to Firebase Hosting via firebase.json / .firebaserc.",
    ],
    links: {
      github: "https://github.com/NIRMALKANDEL/netflix-gpt",
      live: "https://netflix-gpt-d8cfb.web.app",
    },
    status: "live",
    featured: false,
    category: "AI / Full Stack",
    image: "/projects/netflix-gpt.svg",
    theme: { accent: "#e50914", deep: "#1a0a0a" },
  },
  {
    slug: "brightway-solar",
    title: "Brightway Solar",
    tagline: "A lead-generation website for a solar company, with a chatbot",
    description: "A client-style MERN website for a (fictional) solar installation company, designed around lead generation. It has 13+ pages, a free-quote form on every key page, a savings calculator, a government-subsidy (PM Surya Ghar) page, and a chatbot that answers from real site data. Every enquiry is saved to MongoDB along with the page it came from.",
    problem: "Turn a basic template site into something that actually brings a local business customers — clear calls to action, plain-language pricing help, and instant answers for visitors.",
    technologies: [
      "React 18",
      "Vite",
      "React Router",
      "Tailwind CSS",
      "Axios",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Nodemailer",
    ],
    features: [
      "13+ pages: Home, About, Products (list + detail), Services, Projects, Gallery, Government Schemes, Blog, Testimonials, FAQ, Contact",
      "\"Get Free Quote\" lead form on every key page, saved to MongoDB with its source page",
      "Savings calculator that explains the benefit in plain language",
      "Keyword-matching chatbot that answers from company info, products and FAQs — with an honest fallback",
      "WhatsApp button and mobile-first responsive layout",
      "Accessibility basics: semantic HTML, skip link, focus states, labelled forms, ARIA on widgets",
    ],
    implementation: [
      "Express REST API for leads, products, testimonials, projects, blog, FAQs, contact and the chatbot, with Mongoose models and a seed script.",
      "express-rate-limit protects form endpoints; Nodemailer is wired for new-lead email notifications.",
      "React + Vite frontend with React Router; the Vite dev server proxies /api to the backend.",
      "Company details are kept in one config file so the site can be rebranded for a real client.",
    ],
    links: {
      github: "https://github.com/NIRMALKANDEL/DUMMY-client-website-",
    },
    status: "completed",
    featured: false,
    category: "Full Stack",
    image: "/projects/brightway-solar.svg",
    theme: { accent: "#f59e0b", deep: "#0a1428" },
  },
  {
    slug: "nextjs-video-app",
    title: "Next.js Video App",
    tagline: "A full-stack Next.js video-sharing app with ImageKit uploads",
    description: "A full-stack video-sharing app built entirely in Next.js with TypeScript. Users register and log in with NextAuth, upload vertical videos to ImageKit, and browse a feed of the latest uploads. User and video data are stored in MongoDB through Mongoose, and routes are protected by middleware.",
    problem: "Learn full-stack Next.js end-to-end — auth, protected API routes, a database, and secure direct-to-CDN media uploads — in a single TypeScript codebase.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "NextAuth.js",
      "MongoDB",
      "Mongoose",
      "ImageKit",
      "bcrypt",
      "Tailwind CSS",
    ],
    features: [
      "Register and login with NextAuth credentials (bcrypt-hashed passwords)",
      "Middleware-protected pages and API routes",
      "Video upload to ImageKit with server-generated auth parameters",
      "Video feed sorted by newest, with title, description and thumbnail",
      "Vertical 1080×1920 video format with configurable quality",
    ],
    implementation: [
      "App Router API routes: /api/auth (register + NextAuth), /api/imageKit-auth (upload signatures) and /api/Video (GET feed, POST new video behind getServerSession).",
      "Typed Mongoose models (User, Video) with a shared database connection helper.",
      "next-auth middleware (withAuth) guards every route except login, register and auth endpoints.",
      "Work in progress — the core flow is built; UI polish and deployment are next.",
    ],
    links: {
      github: "https://github.com/NIRMALKANDEL/NEXT-project-imagekit",
    },
    status: "in-progress",
    featured: false,
    category: "Full Stack",
    image: "/projects/nextjs-video-app.svg",
    theme: { accent: "#14b8a6", deep: "#061a1a" },
  },
  {
    slug: "mern-todo",
    title: "MERN Todo",
    tagline: "A full-stack CRUD todo application",
    description: "A classic full-stack todo app used to practice the MERN fundamentals — a React + Vite frontend talking to a Node/Express + MongoDB Atlas backend with full CRUD and toast notifications.",
    problem: "Implement a complete CRUD workflow end-to-end and deploy both the client and API independently.",
    technologies: ["React", "Vite", "Node.js", "Express.js", "MongoDB Atlas", "Tailwind CSS"],
    features: [
      "Create, edit, delete and toggle-complete todos",
      "Responsive UI with toast notifications",
      "REST API backed by MongoDB Atlas",
    ],
    implementation: [
      "Client built with React + Vite, styled with Tailwind CSS, deployed on Vercel.",
      "Server built with Express and Mongoose against a MongoDB Atlas cluster.",
    ],
    links: {
      github: "https://github.com/NIRMALKANDEL/mern-todo",
      live: "https://mern-todo-ashen.vercel.app",
    },
    status: "live",
    featured: false,
    category: "Full Stack CRUD",
    image: "/projects/mern-todo.svg",
    theme: { accent: "#34d399", deep: "#08140f" },
  },

];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Every GitHub repo linked from a project, as "owner/name". */
export function getProjectRepos(project: Project): string[] {
  return [project.links.github, project.links.githubFrontend, project.links.githubBackend]
    .filter((url): url is string => Boolean(url))
    .map((url) => url.replace("https://github.com/", ""));
}

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}
