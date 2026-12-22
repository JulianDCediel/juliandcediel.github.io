"use client";

import { useEffect, useState } from "react";
import { content, links, type Lang } from "../lib/content";
import Gallery from "../components/Gallery";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="py-16 border-t border-zinc-100 dark:border-zinc-900">
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-8">{title}</h2>
      {children}
    </section>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 mt-4">
      {tags.map((t) => (
        <li
          key={t}
          className="font-mono text-[11px] px-2 py-0.5 rounded border border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

const linkClass =
  "underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-800 dark:decoration-zinc-700 dark:hover:decoration-zinc-200 transition-colors";

export default function Home() {
  const [lang, setLang] = useState<Lang>("es");

  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved === "es" || saved === "en") setLang(saved);
    else if (!navigator.language.toLowerCase().startsWith("es")) setLang("en");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);
  }, [lang]);

  const t = content[lang];

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur dark:bg-zinc-950/80">
        <nav className="mx-auto max-w-3xl px-6 h-16 flex items-center justify-between">
          <a href="#" className="font-semibold text-zinc-900 dark:text-zinc-100">
            JC
          </a>
          <div className="flex items-center gap-5 text-sm">
            <a href="#proyectos" className="hidden sm:inline hover:text-zinc-950 dark:hover:text-white">{t.nav.projects}</a>
            <a href="#habilidades" className="hidden sm:inline hover:text-zinc-950 dark:hover:text-white">{t.nav.skills}</a>
            <a href="#formacion" className="hidden sm:inline hover:text-zinc-950 dark:hover:text-white">{t.nav.education}</a>
            <a href="#contacto" className="hidden sm:inline hover:text-zinc-950 dark:hover:text-white">{t.nav.contact}</a>
            <div className="flex font-mono text-xs border border-zinc-200 dark:border-zinc-800 rounded overflow-hidden" role="group" aria-label="Idioma / Language">
              {(["es", "en"] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`px-2 py-1 uppercase ${
                    lang === l
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                      : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-6">
        <section className="pt-16 pb-20 sm:pt-24">
          <p className="font-mono text-xs text-zinc-500 mb-4">{t.hero.location}</p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Julián Cediel
          </h1>
          <p className="mt-3 text-lg text-zinc-500">{t.hero.role}</p>
          <p className="mt-8 max-w-2xl leading-relaxed">{t.hero.intro}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href={links.cv}
              download
              className="px-4 py-2 rounded bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white transition-colors"
            >
              {t.hero.cv}
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className={linkClass}>GitHub</a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn</a>
            <a href={`mailto:${links.email}`} className={linkClass}>{links.email}</a>
          </div>
        </section>

        <Section id="proyectos" title={t.featured.label}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">{t.featured.title}</h3>
            <span className="font-mono text-xs text-zinc-500">{t.featured.date}</span>
          </div>
          <div className="mt-6 space-y-4 leading-relaxed">
            {t.featured.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <Tags tags={t.featured.tags} />
          <div className="mt-10">
            <Gallery shots={t.featured.shots} closeLabel={t.close} />
          </div>
          {t.featured.links && (
            <div className="mt-6 flex gap-4 text-sm">
              {t.featured.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          )}
        </Section>

        <Section id="otros" title={t.projects.title}>
          {[
            { label: t.projects.dev, items: t.projects.dev_items },
            { label: t.projects.infra, items: t.projects.infra_items },
          ].map((group) => (
            <div key={group.label} className="mb-12 last:mb-0">
              <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-6">{group.label}</h3>
              <div className="space-y-10">
                {group.items.map((p) => (
                  <article key={p.title}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-medium text-zinc-900 dark:text-zinc-100">{p.title}</h4>
                      <span className="font-mono text-xs text-zinc-500">{p.date}</span>
                    </div>
                    <p className="mt-2 leading-relaxed">{p.description}</p>
                    <Tags tags={p.tags} />
                    {p.links && (
                      <div className="mt-3 flex gap-4 text-sm">
                        {p.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                            {l.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </Section>

        <Section id="habilidades" title={t.skills.title}>
          <dl className="divide-y divide-zinc-100 dark:divide-zinc-900">
            {t.skills.groups.map((g) => (
              <div key={g.name} className="grid sm:grid-cols-[10rem_1fr] gap-1 sm:gap-6 py-3">
                <dt className="text-sm text-zinc-500">{g.name}</dt>
                <dd>{g.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="formacion" title={t.education.title}>
          <div className="space-y-6">
            {t.education.items.map((e) => (
              <div key={e.degree}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-medium text-zinc-900 dark:text-zinc-100">{e.degree}</h3>
                  <span className="font-mono text-xs text-zinc-500">{e.date}</span>
                </div>
                <p className="text-zinc-500">{e.school}</p>
                {e.note && <p className="text-sm text-zinc-500">{e.note}</p>}
              </div>
            ))}
          </div>

          <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mt-12 mb-4">{t.education.certsTitle}</h3>
          <ul className="divide-y divide-zinc-100 dark:divide-zinc-900">
            {t.education.certs.map((c) => (
              <li key={c.name} className="flex flex-wrap justify-between gap-2 py-3">
                <span>
                  {c.name} <span className="text-zinc-500">· {c.issuer}</span>
                </span>
                <span className="font-mono text-xs text-zinc-500">{c.date}</span>
              </li>
            ))}
          </ul>

          <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mt-12 mb-2">{t.education.langsTitle}</h3>
          <p>{t.education.langs}</p>
        </Section>

        <Section id="contacto" title={t.contact.title}>
          <p className="max-w-xl leading-relaxed">{t.contact.text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href={`mailto:${links.email}`}
              className="px-4 py-2 rounded bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white transition-colors"
            >
              {t.contact.email}
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn</a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className={linkClass}>GitHub</a>
            <a href={links.cv} download className={linkClass}>{t.hero.cv}</a>
          </div>
        </Section>
      </main>

      <footer className="mx-auto max-w-3xl px-6 py-10 border-t border-zinc-100 dark:border-zinc-900 flex flex-wrap justify-between gap-2 font-mono text-xs text-zinc-500">
        <span>© {new Date().getFullYear()} Julián Cediel</span>
        <span>{t.footer}</span>
      </footer>
    </>
  );
}
