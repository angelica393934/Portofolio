"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import { useLang } from "@/lib/useLang";
import { profile, skills, projects, experience, certs, education, t } from "@/data/content";
import FloatingNav from "./FloatingNav";
import { Photo } from "./Photo";
import DevScene from "./DevScene";
import SkillIcon from "./SkillIcon";
import Certificates from "./Certificates";
import ProjectCard from "./ProjectCard";

const ids = ["about", "skills", "projects", "experience", "contact"];
const strip = ["App Design", "Website Development", "Mobile Development", "Database"];
const groupColor = ["from-blue-400 to-blue-600", "from-emerald-400 to-teal-600", "from-sky-400 to-blue-500", "from-teal-300 to-emerald-500"];
const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, y = 36, className = "" }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.75, delay, ease }}>{children}</motion.div>
  );
}

function Counter({ to, dec = 0 }: { to: number; dec?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const a = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: setV });
    return () => a.stop();
  }, [inView, to]);
  return <span ref={ref}>{v.toFixed(dec)}</span>;
}

function Section({ id, title, children, className = "" }: { id: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative scroll-mt-4 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-20">
        <Reveal className="mb-10">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">{title}</h2>
          <div className="mt-3 h-1.5 w-20 rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-blue-600" />
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export default function Portfolio() {
  const [lang, setLang] = useLang();
  const c = t[lang];
  const { scrollY } = useScroll();
  const wmY = useTransform(scrollY, [0, 700], [0, 140]);
  const links = ids.map((id, i) => ({ href: `#${id}`, label: c.nav[i] }));
  const btn1 = "rounded-full bg-brand px-6 py-3 font-semibold text-onbrand shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5";
  const btn2 = "rounded-full border border-ink/25 bg-surface/60 px-6 py-3 font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:border-ink";
  const DownloadIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" /></svg>
  );
  return (
    <main className="relative overflow-x-clip">
      <FloatingNav lang={lang} onLang={setLang} links={links} />

      {/* HERO: nama kiri, foto tengah, deskripsi kanan */}
      <section className="relative isolate overflow-hidden" style={{ background: "linear-gradient(108deg, rgb(var(--hl)) 0 46%, rgb(var(--hr)) 46% 100%)" }}>
        {/* PORTFOLIO - fokus utama */}
        <motion.div
          style={{ y: wmY }}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-20 px-6 select-none text-center text-[15vw] font-black leading-none text-white/70 dark:text-white/10"
        >
          PORTFOLIO
        </motion.div>

        {/* PORTFOLIO - bayangan bawah */}
        <motion.div
          style={{ y: wmY }}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[8rem] px-6 select-none text-center text-[15vw] font-black leading-none text-white/20 dark:text-white/[0.025]"
        >
          PORTFOLIO
        </motion.div>

          <svg
            className="pointer-events-none absolute inset-0 -z-0 h-full w-full text-white/80 dark:text-white/15"
            viewBox="0 0 1200 700"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden
          >
            <motion.path
              d="M-20 600 C 180 520, 280 420, 450 450 S 700 520, 820 380 S 1000 200, 1220 80"
              fill="none"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.5, delay: 0.4, ease: "easeInOut" }}
            />
          </svg>
        <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 animate-float rounded-full bg-emerald-300/40 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute right-0 top-10 h-80 w-80 animate-float rounded-full bg-blue-400/30 blur-3xl [animation-delay:2s]" aria-hidden />
        
        <div className="relative mx-auto grid min-h-[100svh] max-w-6xl translate-y-10 items-center gap-10 px-4 pb-20 pt-36 lg:translate-y-0 lg:items-stretch lg:gap-10 lg:px-4 lg:pb-0 lg:pt-36 lg:grid-cols-[1fr_auto_1fr]">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease }} className="order-2 lg:order-1 lg:pt-40 lg:pb-12">
            <h1 className="text-5xl lg:pt-8 font-extrabold leading-[1.1] tracking-tight text-ink/80 md:text-6xl">{profile.name},</h1>
            <p className="mt-12 bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-3xl font-extrabold text-transparent dark:from-emerald-300 dark:to-sky-300 md:text-4xl">{c.role}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease }}
            className="order-1 mx-auto lg:order-2 lg:self-end lg:-mb-[14px]"
          >
            <Photo className="w-60 animate-float md:w-72 lg:w-[420px]" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.3, ease }} className="order-3 lg:self-end lg:pt-12 lg:pb-8">
            <p className="max-w-sm text-lg leading-relaxed text-muted">{c.hero}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#projects" className={btn1}>{c.cta1}</a><a href="#contact" className={btn2}>{c.cta2}</a>
            </div>
          </motion.div>
        </div>
      </section>


      {/* Pita berjalan dengan efek overlapping */}
      <div className="relative isolate">
        {/* Pita solid miring di belakang */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 translate-y-2 -rotate-1 scale-x-[1.02] bg-emerald-500 dark:bg-emerald-950"
        />

        {/* Pita utama */}
        <div
          className="relative overflow-hidden bg-gradient-to-r from-emerald-300 via-teal-300 to-sky-400 py-4 text-navy-900 dark:from-emerald-800 dark:via-teal-800 dark:to-blue-800 dark:text-white"
          aria-hidden
        >
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-2xl font-extrabold md:text-3xl">
            {[0, 1].map((k) => (
              <div key={k} className="flex gap-10">
                {strip.map((s) => (
                  <span key={s} className="flex items-center gap-10">
                    {s}
                    <span className="opacity-60">✱</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TENTANG: bento */}
      
    <Section id="about" title={c.aboutT}>
      <div className="grid gap-5 md:grid-cols-3">
        <Reveal className="md:col-span-2 md:row-span-3">
          <div className="relative h-full overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-emerald-100 via-surface to-sky-100 p-8 shadow-sm dark:from-emerald-950 dark:via-surface dark:to-blue-950 md:p-10">
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-sky-400/25 blur-2xl" aria-hidden />
            <p className="relative max-w-xl text-xl leading-relaxed md:text-2xl">{c.about}</p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <a href="/CV-Angelica-Regina-Irvan-ID.pdf" download className={`${btn1} inline-flex items-center gap-2`}>
                <DownloadIcon />{c.cvId}
              </a>
              <a href="/CV-Angelica-Regina-Irvan-EN.pdf" download className={`${btn2} inline-flex items-center gap-2`}>
                <DownloadIcon />{c.cvEn}
              </a>
            </div>
          </div>
        </Reveal>

        {c.aboutInfo.map((x, i) => (
          <Reveal key={x.label} delay={0.1 + i * 0.08}>
            <div className="h-full rounded-[2rem] border border-line bg-surface p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-300/30">
              <p className="font-mono text-xs uppercase tracking-wide text-muted">{x.label}</p>
              <p className="mt-2 bg-gradient-to-br from-emerald-500 to-blue-600 bg-clip-text text-xl font-extrabold text-transparent">{x.value}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>

      {/* KEAHLIAN + laptop & ponsel */}
      <Section id="skills" title={c.skillsT} className="bg-gradient-to-b from-transparent via-emerald-200/30 to-transparent dark:via-emerald-900/20">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div className="space-y-8">
            {skills.map((g, gi) => (
              <Reveal key={g.group.en} delay={gi * 0.08}>
                <h3 className="mb-4 text-lg font-bold">{g.group[lang]}</h3>
                <div className="flex flex-wrap gap-4">
                  {g.items.map((it, k) => (
                    <motion.div key={it} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: k * 0.07, type: "spring", stiffness: 200, damping: 16 }}
                      whileHover={{ y: -8 }} className="flex w-28 flex-col items-center gap-3 rounded-[2.2rem] border border-line bg-surface/80 px-3 py-5 shadow-sm backdrop-blur">
                      <SkillIcon name={it} color={groupColor[gi % 4]} />
                      <span className="text-center text-sm font-semibold leading-tight">{it}</span>
                    </motion.div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="flex justify-center lg:-mt-10"><DevScene /></Reveal>
        </div>
      </Section>

      {/* PROYEK */}
      <Section id="projects" title={c.projectsT}>
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.1}>
            <ProjectCard p={p} i={i} lang={lang} view={c.view} />
          </Reveal>
        ))}
      </div>
    </Section>

      {/* PENGALAMAN */}
      <Section id="experience" title={c.expT} className="bg-gradient-to-b from-transparent via-sky-200/30 to-transparent dark:via-blue-900/20">
        <ol className="relative space-y-8 pl-9 before:absolute before:left-[11px] before:top-2 before:h-[calc(100%-1rem)] before:w-0.5 before:bg-gradient-to-b before:from-emerald-400 before:to-blue-600">
          {experience.map((e, i) => (
            <li key={e.org} className="relative">
              <span className="absolute -left-9 top-6 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-blue-600 ring-4 ring-bg"><span className="h-2 w-2 rounded-full bg-white" /></span>
              <Reveal delay={i * 0.1} y={28}>
                <div className="rounded-3xl border border-line bg-surface p-6 shadow-sm transition hover:shadow-xl hover:shadow-sky-300/20 md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><h3 className="text-xl font-bold md:text-2xl">{e.org}</h3><p className="font-medium text-brand">{e.role[lang]}</p></div>
                    <span className="rounded-full bg-gradient-to-r from-emerald-400/20 to-blue-500/20 px-4 py-1.5 font-mono text-xs font-medium">{e.period[lang]}</span>
                  </div>
                  <ul className="mt-5 grid gap-3 md:grid-cols-2">
                    {e.points.map((pt) => (
                      <li key={pt.en} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500" />{pt[lang]}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
         </ol>

        {/* PENDIDIKAN */}
        <div className="mt-16">
          <Reveal><h3 className="mb-5 text-2xl font-bold">{c.eduT}</h3></Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {education.map((e, i) => {
              const on = i === 0; // yang terbaru disorot
              return (
                <Reveal key={e.school} delay={i * 0.1}>
                  <div className={`h-full rounded-3xl p-7 ${on ? "bg-gradient-to-br from-blue-700 to-blue-500 text-white shadow-lg" : "border border-line bg-surface"}`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-3 py-1 font-mono text-xs font-medium ${on ? "bg-white/20" : "bg-gradient-to-r from-emerald-400/20 to-blue-500/20"}`}>{e.period[lang]}</span>
                      {e.status && <span className="rounded-full bg-emerald-300 px-3 py-1 text-xs font-semibold text-navy-900">{e.status[lang]}</span>}
                    </div>
                    <h4 className="mt-4 text-xl font-bold">{e.school}</h4>
                    <p className={`mt-1 font-medium ${on ? "text-white/90" : "text-brand"}`}>{e.program[lang]}</p>
                    <p className={`mt-1 text-sm ${on ? "text-white/70" : "text-muted"}`}>{e.place}</p>
                    {e.thesis && (
                      <div className="mt-5 border-t border-line pt-4">
                        <p className="font-mono text-xs uppercase tracking-wide text-muted">{c.thesisT}</p>
                        <p className="mt-1 text-sm leading-relaxed">{e.thesis[lang]}</p>
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* SERTIFIKAT */}
        <div className="mt-20">
          <Reveal><h3 className="mb-10 text-2xl font-bold">{c.certT}</h3></Reveal>
          <Certificates hint={c.certHint} />
        </div>
      </Section>

      {/* KONTAK */}
<Section id="contact" title={c.contactT}>
  <Reveal>
    <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-navy-900 via-blue-800 to-emerald-600 p-8 text-white shadow-2xl shadow-blue-500/30 md:p-14">
      {/* dekorasi */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 animate-float rounded-full bg-sky-300/25 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 animate-float rounded-full bg-emerald-300/25 blur-3xl [animation-delay:2s]" aria-hidden />
      <span className="pointer-events-none absolute -bottom-24 right-4 select-none text-[18rem] font-black leading-none text-white/[0.07]" aria-hidden>@</span>

      <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        {/* kiri: headline */}
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
            </span>
            {c.avail}
          </span>

          <h3 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl">
            {c.contactHead1}
            <span className="block bg-gradient-to-r from-emerald-200 to-sky-200 bg-clip-text text-transparent">{c.contactHead2}</span>
          </h3>

          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/85">{c.contact}</p>
          <a href={`mailto:${profile.email}`} className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-navy-900 shadow-lg transition hover:-translate-y-0.5">
            {c.email} <span aria-hidden>→</span>
          </a>
        </div>

        {/* kanan: kartu kontak */}
        <div className="min-w-0 space-y-4">
          <a href={`mailto:${profile.email}`} className="group flex items-center gap-4 rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/20">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-blue-700">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs uppercase tracking-wide text-white/70">Email</span>
              <span className="block break-all font-semibold">{profile.email}</span>
            </span>
            <span className="transition group-hover:translate-x-1" aria-hidden>→</span>
          </a>

          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/20">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-lg font-black text-blue-700">in</span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs uppercase tracking-wide text-white/70">LinkedIn</span>
              <span className="block truncate font-semibold">Angelica Regina Irvan</span>
            </span>
            <span className="transition group-hover:translate-x-1" aria-hidden>→</span>
          </a>
        </div>
      </div>
    </div>
  </Reveal>
</Section>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">© {new Date().getFullYear()} {profile.name}</footer>
    </main>
  );
}