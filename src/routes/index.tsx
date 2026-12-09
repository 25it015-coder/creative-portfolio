import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  Award, BadgeCheck, Briefcase, Code2, Download, GraduationCap, Github, Linkedin,
  Mail, MapPin, Menu, Phone, Rocket, Send, Sparkles, Trophy, Users, X, ArrowUpRight,
} from "lucide-react";
import {
  profile, about, skills, projects, experience, leadership, achievements, education, certifications,
} from "@/content/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anusha S — Portfolio" },
      { name: "description", content: "Anusha S — Full Stack Developer, AI Enthusiast and B.Tech IT student at KPRIET, Coimbatore." },
    ],
  }),
  component: Index,
});

const NAV = [
  ["home", "Home"], ["about", "About"], ["skills", "Skills"], ["projects", "Projects"],
  ["experience", "Experience"], ["achievements", "Achievements"], ["education", "Education"], ["contact", "Contact"],
] as const;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Section({ id, eyebrow, title, children, muted }: { id: string; eyebrow: string; title: string; children: ReactNode; muted?: boolean }) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 sm:py-28 ${muted ? "bg-muted" : ""}`}>
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-primary sm:text-4xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  const solid = scrolled || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${solid ? "bg-background/90 shadow-sm backdrop-blur-md" : ""}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className={`font-display text-xl font-bold ${solid ? "text-primary" : "text-on-dark"}`}>Anusha<span className="text-accent">.</span></a>
        <ul className="hidden gap-6 lg:flex">
          {NAV.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className={`text-sm font-medium transition-colors hover:text-accent ${solid ? "text-foreground" : "text-on-dark-muted"}`}>{label}</a></li>
          ))}
        </ul>
        <button className={`lg:hidden ${solid ? "text-primary" : "text-on-dark"}`} onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="border-t bg-background px-5 py-3 lg:hidden">
          {NAV.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block py-2 font-medium text-foreground hover:text-accent">{label}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}

function Hero() {
  const initials = profile.name.split(" ").map((w) => w[0]).join("");
  return (
    <section id="home" className="relative overflow-hidden bg-hero pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.3fr_1fr]">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-on-dark/20 bg-on-dark/10 px-4 py-1.5 text-sm text-on-dark-muted">
            <Sparkles className="h-4 w-4 text-accent" /> B.Tech IT · KPRIET
          </span>
          <h1 className="mt-6 font-display text-5xl font-extrabold leading-tight text-on-dark sm:text-6xl">{profile.name}</h1>
          <p className="mt-4 font-display text-2xl font-semibold text-accent sm:text-3xl">{profile.tagline}</p>
          <p className="mt-4 text-lg text-on-dark-muted">{profile.roles}</p>
          <p className="mt-3 max-w-xl text-on-dark-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {profile.resumeUrl ? (
              <a href={profile.resumeUrl} download className="inline-flex items-center gap-2 rounded-lg bg-on-dark px-6 py-3 font-semibold text-primary transition hover:-translate-y-0.5 hover:shadow-lg">
                <Download className="h-4 w-4" /> Download Resume
              </a>
            ) : (
              <span title="Resume coming soon" className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg bg-on-dark/70 px-6 py-3 font-semibold text-primary">
                <Download className="h-4 w-4" /> Resume coming soon
              </span>
            )}
            <a href="#contact" className="inline-flex items-center gap-2 rounded-lg border border-on-dark/40 px-6 py-3 font-semibold text-on-dark transition hover:-translate-y-0.5 hover:bg-on-dark/10">
              <Mail className="h-4 w-4" /> Contact Me
            </a>
          </div>
        </div>
        <div className="animate-rise mx-auto [animation-delay:200ms]">
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-linear-to-tr from-accent to-on-dark/40 opacity-70 blur-md" />
            {profile.photoUrl ? (
              <img src={profile.photoUrl} alt={profile.name} className="relative h-64 w-64 rounded-full border-4 border-on-dark object-cover sm:h-80 sm:w-80" />
            ) : (
              <div className="relative flex h-64 w-64 items-center justify-center rounded-full border-4 border-on-dark/80 bg-primary font-display text-7xl font-bold text-on-dark sm:h-80 sm:w-80">{initials}</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ListCard({ icon, text }: { icon: ReactNode; text: string }) {
  return (
    <div className="reveal flex items-center gap-4 rounded-xl border bg-card p-5 transition hover:-translate-y-1 hover:border-accent hover:shadow-card">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">{icon}</span>
      <span className="min-w-0 font-medium">{text}</span>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  const field = "w-full rounded-lg border bg-background px-4 py-3 outline-hidden transition focus:border-accent focus:ring-3 focus:ring-ring/30";
  return (
    <form onSubmit={submit} className="reveal space-y-4 rounded-2xl border bg-card p-6 shadow-card sm:p-8">
      <label className="block text-sm font-medium">Name
        <input required className={`${field} mt-1.5`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </label>
      <label className="block text-sm font-medium">Email
        <input required type="email" className={`${field} mt-1.5`} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </label>
      <label className="block text-sm font-medium">Message
        <textarea required rows={5} className={`${field} mt-1.5 resize-none`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </label>
      <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90">
        <Send className="h-4 w-4" /> Send Message
      </button>
    </form>
  );
}

function Index() {
  useReveal();
  const contacts = [
    { icon: <Mail className="h-5 w-5" />, label: profile.email, href: `mailto:${profile.email}` },
    { icon: <Phone className="h-5 w-5" />, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: <MapPin className="h-5 w-5" />, label: profile.location },
  ];
  const socials = [
    { icon: <Linkedin className="h-5 w-5" />, label: "LinkedIn", href: profile.linkedinUrl },
    { icon: <Github className="h-5 w-5" />, label: "GitHub", href: profile.githubUrl },
  ].filter((s) => s.href);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />
      <main>
        <Hero />

        <Section id="about" eyebrow="About me" title="Curious mind, builder at heart">
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
            <p className="reveal text-lg leading-relaxed text-muted-foreground">{about}</p>
            <div className="reveal grid grid-cols-2 gap-3">
              {["Software Development", "Artificial Intelligence", "Cybersecurity", "Innovation"].map((t) => (
                <div key={t} className="rounded-xl bg-secondary p-4 text-sm font-semibold text-primary">{t}</div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="skills" eyebrow="Skills" title="What I work with" muted>
          <div className="grid gap-6 md:grid-cols-2">
            {Object.entries(skills).map(([group, list]) => (
              <div key={group} className="reveal rounded-2xl border bg-card p-6">
                <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-primary">
                  {group === "Technical" ? <Code2 className="h-5 w-5 text-accent" /> : <Users className="h-5 w-5 text-accent" />} {group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {list.map((s) => (
                    <span key={s} className="rounded-full border bg-secondary px-4 py-1.5 text-sm font-medium text-primary transition hover:border-accent hover:bg-accent hover:text-on-dark">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="Projects" title="Selected work">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <article key={p.title} className="reveal group relative overflow-hidden rounded-2xl border bg-card p-8 transition hover:-translate-y-1.5 hover:shadow-card">
                <div className="absolute inset-x-0 top-0 h-1 bg-hero" />
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-hero text-on-dark">
                    {i === 0 ? <Rocket className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition group-hover:rotate-45 group-hover:text-accent" />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-accent">{p.tag}</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-primary">{p.title}</h3>
                <p className="mt-3 text-muted-foreground">{p.description}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" eyebrow="Experience & Events" title="Learning by doing" muted>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {experience.map((e) => <ListCard key={e} icon={<Briefcase className="h-5 w-5" />} text={e} />)}
          </div>
          <h3 className="reveal mt-16 mb-6 font-display text-2xl font-bold text-primary">Leadership</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {leadership.map((l) => <ListCard key={l} icon={<Users className="h-5 w-5" />} text={l} />)}
          </div>
        </Section>

        <Section id="achievements" eyebrow="Achievements" title="Milestones so far">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((a) => (
              <div key={a.label} className="reveal rounded-2xl bg-hero p-6 text-on-dark transition hover:-translate-y-1 hover:shadow-card">
                <Trophy className="h-6 w-6 text-accent" />
                <p className="mt-4 font-display text-4xl font-extrabold">{a.value}</p>
                <p className="mt-1 text-sm text-on-dark-muted">{a.label}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="education" eyebrow="Education & Certification" title="Academic journey" muted>
          <div className="grid gap-6 md:grid-cols-[1.5fr_1fr]">
            <ol className="relative space-y-6 border-l-2 border-accent/40 pl-8">
              {education.map((ed) => (
                <li key={ed.title} className="reveal relative rounded-2xl border bg-card p-6">
                  <span className="absolute top-7 -left-[43px] flex h-6 w-6 items-center justify-center rounded-full bg-accent text-on-dark"><GraduationCap className="h-3.5 w-3.5" /></span>
                  <h3 className="font-display text-lg font-semibold text-primary">{ed.title}</h3>
                  <p className="text-muted-foreground">{ed.place}</p>
                  <p className="mt-2 text-sm font-semibold text-accent">{ed.detail}</p>
                </li>
              ))}
            </ol>
            <div className="reveal rounded-2xl border bg-card p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-primary"><Award className="h-5 w-5 text-accent" /> Certification</h3>
              <ul className="mt-4 space-y-3">
                {certifications.map((c) => (
                  <li key={c} className="flex items-center gap-3 rounded-lg bg-secondary p-4 font-medium text-primary"><BadgeCheck className="h-5 w-5 shrink-0 text-accent" /> {c}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Let's build something together">
          <div className="grid gap-10 md:grid-cols-2">
            <div className="reveal space-y-4">
              <p className="text-lg text-muted-foreground">Open to internships, collaborations, hackathons and conversations about technology.</p>
              {contacts.map((c) => {
                const inner = (<><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">{c.icon}</span><span className="min-w-0 break-all font-medium">{c.label}</span></>);
                return c.href ? (
                  <a key={c.label} href={c.href} className="flex items-center gap-4 rounded-xl border bg-card p-4 transition hover:border-accent">{inner}</a>
                ) : (<div key={c.label} className="flex items-center gap-4 rounded-xl border bg-card p-4">{inner}</div>);
              })}
              {socials.length > 0 && (
                <div className="flex gap-3 pt-2">
                  {socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground transition hover:bg-accent">{s.icon}</a>
                  ))}
                </div>
              )}
            </div>
            <ContactForm />
          </div>
        </Section>
      </main>

      <footer className="bg-hero text-on-dark">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-display text-xl font-bold">Anusha<span className="text-accent">.</span></p>
            <p className="text-sm text-on-dark-muted">{profile.tagline}</p>
          </div>
          <p className="text-sm text-on-dark-muted">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
