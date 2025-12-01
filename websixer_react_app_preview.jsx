import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight, Phone, Mail, MapPin, ChevronRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ————————————————————————————————————————————————
// THEME
// Quickly adjust brand feel here. Swap Tailwind classes to match websixer.com's palette.
const theme = {
  bg: "bg-white",
  text: "text-neutral-800",
  mutedText: "text-neutral-500",
  primary: "text-indigo-600",
  primaryBg: "bg-indigo-600",
  primaryHover: "hover:bg-indigo-700",
  ring: "ring-indigo-200",
  card: "bg-white/90 backdrop-blur border border-neutral-200",
  darkBg: "bg-neutral-950",
  darkText: "text-neutral-50",
};

// ————————————————————————————————————————————————
// UTILS
function classNames(...xs) { return xs.filter(Boolean).join(" "); }

const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.25 }
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// ————————————————————————————————————————————————
// LAYOUT
function Shell({ children }) {
  return (
    <div className={classNames(theme.bg, theme.text, "min-h-screen flex flex-col")}> 
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/70 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="size-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-sky-500"></div>
          <span className="font-semibold tracking-tight text-lg">Websixer</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.path} to={l.path} label={l.label} />
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+8801849362887" className="inline-flex items-center gap-2 text-sm font-medium px-3 py-2 rounded-xl border border-neutral-200 hover:border-neutral-300 transition">
            <Phone className="size-4"/> +880 184 936 2887
          </a>
          <Link to="/contact" className={classNames("inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-2xl text-white",
            theme.primaryBg, theme.primaryHover)}>
            Start a Project <ArrowRight className="size-4"/>
          </Link>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-xl border border-neutral-200">
          {open ? <X className="size-5"/> : <Menu className="size-5"/>}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div {...pageTransition} className="md:hidden border-t border-neutral-200">
            <div className="px-4 py-3 grid">
              {NAV_LINKS.map((l) => (
                <Link key={l.path} to={l.path} onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-xl hover:bg-neutral-100">
                  {l.label}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setOpen(false)} className={classNames("mt-2 inline-flex items-center justify-center gap-2 text-sm font-semibold px-4 py-3 rounded-2xl text-white", theme.primaryBg, theme.primaryHover)}>
                Start a Project <ArrowRight className="size-4"/>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({ to, label }) {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <Link to={to} className={classNames("px-3 py-2 rounded-xl text-sm font-medium transition", active ? classNames("bg-neutral-900 text-white") : "hover:bg-neutral-100")}>{label}</Link>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-sky-500"/>
            <span className="font-semibold tracking-tight text-lg">Websixer</span>
          </div>
          <p className={classNames("mt-3 text-sm", theme.mutedText)}>
            We design and build high‑performing websites, web apps, and ecommerce experiences.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Services</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/services" className="hover:underline">Web Design</Link></li>
            <li><Link to="/services" className="hover:underline">WordPress</Link></li>
            <li><Link to="/services" className="hover:underline">Shopify / Ecommerce</Link></li>
            <li><Link to="/services" className="hover:underline">QA & Testing</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:underline">About</Link></li>
            <li><Link to="/projects" className="hover:underline">Projects</Link></li>
            <li><Link to="/careers" className="hover:underline">Careers</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <div className="space-y-2 text-sm">
            <p className="flex items-center gap-2"><Phone className="size-4"/> +880 184 936 2887</p>
            <p className="flex items-center gap-2"><Mail className="size-4"/> nowshintabassum35@gmail.com</p>
            <p className="flex items-center gap-2"><MapPin className="size-4"/> Chittagong, Bangladesh</p>
          </div>
        </div>
      </div>
      <div className="border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} Websixer. All rights reserved.</p>
          <p>Built with ❤️ in React & Tailwind.</p>
        </div>
      </div>
    </footer>
  );
}

// ————————————————————————————————————————————————
// PAGES
function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-30 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-200 via-white to-white"/>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.h1 initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.35}} className="text-4xl md:text-5xl font-extrabold tracking-tight">
                We craft websites that convert & perform.
              </motion.h1>
              <p className={classNames("mt-4 text-lg", theme.mutedText)}>
                Strategy, design, development, and rigorous QA—bundled into one partner. Move faster with Websixer.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link to="/contact" className={classNames("inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-white font-semibold", theme.primaryBg, theme.primaryHover)}>
                  Start a Project <ArrowRight className="size-4"/>
                </Link>
                <Link to="/projects" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-neutral-200 font-semibold hover:bg-neutral-50">
                  View Projects <ChevronRight className="size-4"/>
                </Link>
              </div>
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {[
                  ["60+", "Web Projects"],
                  ["5+", "Years Experience"],
                  ["100%", "Client Focused"],
                  ["QA", "Tested Delivery"],
                ].map(([k,v]) => (
                  <div key={k} className={classNames("p-4 rounded-2xl", theme.card)}>
                    <div className="text-2xl font-bold">{k}</div>
                    <div className="text-xs text-neutral-500">{v}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="aspect-[16/11] rounded-3xl overflow-hidden shadow-2xl border border-neutral-200">
                <img src="https://placehold.co/1200x820/png" alt="Showcase" className="w-full h-full object-cover"/>
              </div>
              <div className="mt-4 text-xs text-neutral-500">Replace with real Websixer hero/project imagery.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight">Services</h2>
          <p className="mt-2 text-neutral-500">Full‑stack expertise—from idea to launch.</p>
          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s) => (
              <div key={s.title} className={classNames("p-5 rounded-2xl border border-neutral-200 hover:shadow-md transition", theme.card)}>
                <div className="text-lg font-semibold">{s.title}</div>
                <p className="mt-2 text-sm text-neutral-500">{s.desc}</p>
                <Link to="/services" className={classNames("mt-4 inline-flex items-center gap-1 text-sm font-semibold", theme.primary)}>
                  Learn more <ChevronRight className="size-4"/>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Featured Projects</h2>
              <p className="mt-2 text-neutral-500">Recent work across web, ecommerce & apps.</p>
            </div>
            <Link to="/projects" className="text-sm font-semibold underline">See all</Link>
          </div>
          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({length:6}).map((_,i) => (
              <Link to="/projects" key={i} className="group">
                <div className="aspect-[16/10] rounded-xl overflow-hidden border border-neutral-200">
                  <img src={`https://placehold.co/800x500?text=Project+${i+1}`} alt="Project" className="w-full h-full object-cover group-hover:scale-[1.02] transition"/>
                </div>
                <div className="mt-2 font-semibold">Project {i+1}</div>
                <div className="text-sm text-neutral-500">Category</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-neutral-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight">What clients say</h2>
          <p className="mt-2 text-neutral-500">A few words from partners we’ve shipped with.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className={classNames("p-6 rounded-2xl border border-neutral-200", theme.card)}>
                <p className="text-sm leading-relaxed">“{t.quote}”</p>
                <div className="mt-3 text-sm font-semibold">{t.author}</div>
                <div className="text-xs text-neutral-500">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-neutral-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="p-8 rounded-3xl border border-neutral-200 bg-gradient-to-tr from-indigo-50 to-white">
            <h3 className="text-2xl font-bold">Ready to build something great?</h3>
            <p className="mt-2 text-neutral-600">Tell us about your goals. We’ll reply with a plan & estimate.</p>
            <Link to="/contact" className={classNames("mt-4 inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-white font-semibold", theme.primaryBg, theme.primaryHover)}>
              Get a Free Quote <ArrowRight className="size-4"/>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Services() {
  return (
    <Page title="Services" subtitle="Design, build, test, and optimize—end to end.">
      <div className="grid md:grid-cols-2 gap-6">
        {SERVICES.map((s) => (
          <div key={s.title} className={classNames("p-6 rounded-2xl border border-neutral-200", theme.card)}>
            <div className="text-lg font-semibold">{s.title}</div>
            <p className="mt-2 text-sm text-neutral-600">{s.long}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {s.points.map((p) => (
                <li key={p} className="flex items-start gap-2"><CheckCircle2 className="size-4 mt-0.5"/> {p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Page>
  );
}

function Projects() {
  return (
    <Page title="Projects" subtitle="A rotating selection of recent work.">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({length:9}).map((_,i) => (
          <div key={i} className="group border border-neutral-200 rounded-2xl overflow-hidden">
            <img src={`https://placehold.co/900x560?text=Case+Study+${i+1}`} alt="Case" className="w-full h-auto group-hover:scale-[1.02] transition"/>
            <div className="p-4">
              <div className="font-semibold">Case Study {i+1}</div>
              <div className="text-sm text-neutral-500">Industry • Outcome</div>
            </div>
          </div>
        ))}
      </div>
    </Page>
  );
}

function Pricing() {
  return (
    <Page title="Pricing" subtitle="Transparent packages; custom quotes on request.">
      <div className="grid md:grid-cols-3 gap-6">
        {PRICING.map((tier) => (
          <div key={tier.name} className={classNames("p-6 rounded-2xl border border-neutral-200", theme.card)}>
            <div className="text-lg font-semibold">{tier.name}</div>
            <div className="mt-2 text-3xl font-extrabold">{tier.price}</div>
            <div className="text-xs text-neutral-500">{tier.note}</div>
            <ul className="mt-4 space-y-2 text-sm">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-2"><CheckCircle2 className="size-4 mt-0.5"/> {f}</li>
              ))}
            </ul>
            <Link to="/contact" className={classNames("mt-5 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-white font-semibold w-full", theme.primaryBg, theme.primaryHover)}>Choose</Link>
          </div>
        ))}
      </div>
    </Page>
  );
}

function About() {
  return (
    <Page title="About" subtitle="Bangladesh‑based studio led by Nowshin Tabassum.">
      <div className="prose max-w-none">
        <p>
          Websixer blends design thinking with robust engineering and rigorous QA. We’ve delivered dozens of websites and web apps across sectors—education, SaaS, ecommerce, and more.
        </p>
        <p>
          Our approach is simple: understand your audience, move quickly with prototypes, and validate with testing.
        </p>
      </div>
    </Page>
  );
}

function Blog() {
  return (
    <Page title="Blog" subtitle="Stories, tips, and case notes.">
      <div className="grid md:grid-cols-2 gap-6">
        {Array.from({length:6}).map((_,i) => (
          <article key={i} className="p-5 rounded-2xl border border-neutral-200">
            <img src={`https://placehold.co/1200x650?text=Post+${i+1}`} alt="Post" className="w-full h-auto rounded-xl"/>
            <h3 className="mt-3 font-semibold">Post Title {i+1}</h3>
            <p className="text-sm text-neutral-600">Short excerpt that teases the post content. Replace with actual blog copy.</p>
            <Link to="#" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold underline">Read</Link>
          </article>
        ))}
      </div>
    </Page>
  );
}

function Contact() {
  return (
    <Page title="Contact" subtitle="Tell us about your project. We’ll respond with a plan & estimate.">
      <form className="grid md:grid-cols-2 gap-4">
        <div className="grid gap-2">
          <label className="text-sm font-medium">Name</label>
          <input className="px-3 py-2 rounded-xl border border-neutral-300 focus:outline-none focus:ring-4 focus:ring-indigo-200" placeholder="Your name"/>
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Email</label>
          <input type="email" className="px-3 py-2 rounded-xl border border-neutral-300 focus:outline-none focus:ring-4 focus:ring-indigo-200" placeholder="you@example.com"/>
        </div>
        <div className="md:col-span-2 grid gap-2">
          <label className="text-sm font-medium">Project details</label>
          <textarea rows={6} className="px-3 py-2 rounded-xl border border-neutral-300 focus:outline-none focus:ring-4 focus:ring-indigo-200" placeholder="Goals, pages, references, budget, timeline"/>
        </div>
        <div className="md:col-span-2">
          <button type="button" className={classNames("inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-white font-semibold", theme.primaryBg, theme.primaryHover)}>
            Submit <ArrowRight className="size-4"/>
          </button>
          <p className="mt-2 text-xs text-neutral-500">This demo button does not send yet. Hook it to your backend or form tool.</p>
        </div>
      </form>
    </Page>
  );
}

function FAQ() {
  return (
    <Page title="FAQ" subtitle="Common questions about process & pricing.">
      <div className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200">
        {FAQS.map((f,i) => (
          <details key={i} className="p-5 group">
            <summary className="font-semibold cursor-pointer flex items-center justify-between">
              {f.q}
              <ChevronRight className="size-4 group-open:rotate-90 transition"/>
            </summary>
            <p className="mt-2 text-sm text-neutral-600">{f.a}</p>
          </details>
        ))}
      </div>
    </Page>
  );
}

function Careers() {
  return (
    <Page title="Careers" subtitle="Join a small, fast team shipping real products.">
      <div className="space-y-4">
        {JOBS.map((j) => (
          <div key={j.title} className="p-5 rounded-2xl border border-neutral-200">
            <div className="font-semibold">{j.title}</div>
            <div className="text-sm text-neutral-500">{j.location} • {j.type}</div>
            <ul className="mt-3 text-sm list-disc list-inside text-neutral-600">
              {j.req.map((r) => <li key={r}>{r}</li>)}
            </ul>
            <Link to="/contact" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold underline">Apply</Link>
          </div>
        ))}
      </div>
    </Page>
  );
}

function TestimonialsPage() {
  return (
    <Page title="Testimonials" subtitle="Feedback from our clients.">
      <div className="grid md:grid-cols-2 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <div key={i} className={classNames("p-6 rounded-2xl border border-neutral-200", theme.card)}>
            <p className="text-sm leading-relaxed">“{t.quote}”</p>
            <div className="mt-3 font-semibold">{t.author}</div>
            <div className="text-xs text-neutral-500">{t.role}</div>
          </div>
        ))}
      </div>
    </Page>
  );
}

function NotFound() {
  return (
    <Page title="Page not found" subtitle="The page you’re looking for doesn’t exist.">
      <Link to="/" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-neutral-200 font-semibold">Go Home</Link>
    </Page>
  );
}

function Page({ title, subtitle, children }) {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-2 text-neutral-600">{subtitle}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

// ————————————————————————————————————————————————
// DATA (Edit these to mirror your current website)
const NAV_LINKS = [
  { path: "/", label: "Home" },
  { path: "/services", label: "Services" },
  { path: "/projects", label: "Projects" },
  { path: "/pricing", label: "Pricing" },
  { path: "/blog", label: "Blog" },
  { path: "/about", label: "About" },
  { path: "/testimonials", label: "Testimonials" },
  { path: "/faq", label: "FAQ" },
  { path: "/careers", label: "Careers" },
  { path: "/contact", label: "Contact" },
];

const SERVICES = [
  {
    title: "Custom Web Design",
    desc: "Beautiful, fast, accessible interfaces.",
    long: "From UX research to high‑fidelity UI and design systems.",
    points: ["Wireframes & prototypes", "Responsive design", "Design systems", "Accessibility"],
  },
  {
    title: "WordPress Development",
    desc: "Flexible CMS you can manage.",
    long: "Modern WordPress builds with performance best practices.",
    points: ["FSE & block themes", "Custom post types", "ACF/Headless", "Speed & security"],
  },
  {
    title: "Ecommerce (Shopify)",
    desc: "Sell with premium storefronts.",
    long: "Conversion‑oriented Shopify builds and optimizations.",
    points: ["Theme customization", "App integrations", "Checkout optimization", "Analytics"],
  },
  {
    title: "QA & Software Testing",
    desc: "Ship with confidence.",
    long: "Manual & automated testing for web apps and sites.",
    points: ["Test planning", "Cross‑browser/device", "Regression suites", "Bug reporting"],
  },
];

const PRICING = [
  { name: "Starter", price: "$999+", note: "Simple sites and landing pages.", features: ["1–3 pages", "Custom design", "Basic SEO", "1 week QA"] },
  { name: "Business", price: "$2,999+", note: "SMB websites & ecommerce.", features: ["Up to 10 pages", "CMS setup", "Performance pass", "2 weeks QA"] },
  { name: "Pro", price: "Custom", note: "Complex apps or large sites.", features: ["Unlimited pages", "Integrations", "Design system", "Ongoing QA"] },
];

const TESTIMONIALS = [
  { quote: "They delivered ahead of schedule and nailed the details.", author: "Client A", role: "Founder, SaaS" },
  { quote: "Performance improved dramatically after launch.", author: "Client B", role: "Head of Marketing" },
  { quote: "Great communication and thorough testing.", author: "Client C", role: "Product Manager" },
];

const FAQS = [
  { q: "How quickly can you start?", a: "Typically within 1–2 weeks depending on scope." },
  { q: "Do you offer maintenance?", a: "Yes—ongoing support, updates, and optimization packages." },
  { q: "What tech do you use?", a: "React, Next.js, WordPress, Shopify, Tailwind, and robust testing tools." },
];

const JOBS = [
  { title: "Frontend Engineer (React)", location: "Remote/BD", type: "Full‑time", req: ["3+ years React", "TailwindCSS", "Testing mindset"] },
  { title: "QA Engineer", location: "Remote/BD", type: "Contract", req: ["Manual + automation", "Cross‑browser/device", "Bug reporting"] },
];

// ————————————————————————————————————————————————
// APP
function RoutesView() {
  return (
    <AnimatePresence mode="wait">
      <motion.div key={useLocation().pathname} {...pageTransition}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/services" element={<Services/>} />
          <Route path="/projects" element={<Projects/>} />
          <Route path="/pricing" element={<Pricing/>} />
          <Route path="/blog" element={<Blog/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/testimonials" element={<TestimonialsPage/>} />
          <Route path="/faq" element={<FAQ/>} />
          <Route path="/careers" element={<Careers/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="*" element={<NotFound/>} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop/>
      <Shell>
        <RoutesView/>
      </Shell>
    </Router>
  );
}
