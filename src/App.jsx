import { useEffect, useState } from 'react'
import { nav, social, profiles, facts, projects, skills, achievements, contacts, resume, education } from './data.js'

const wrap = 'mx-auto w-[min(70rem,92%)]'
const card = 'h-full rounded-2xl bg-box p-6 text-ice transition duration-300 hover:-translate-y-1 hover:shadow-[0_0.75rem_1.75rem_rgb(0_0_0/0.25)]'
const heading = 'mb-2 font-head text-[clamp(1.25rem,1.8vw,1.45rem)] font-bold leading-snug text-ocean'
const pill = 'inline-flex items-center justify-center rounded-[10em] bg-ice px-4 py-2 text-[0.8125rem] font-bold text-ocean'
const button = 'inline-flex min-h-14 items-center justify-center rounded-[1.25rem] border-[0.125rem] border-cyan px-6 py-3 font-head text-base font-bold transition hover:-translate-y-1 sm:text-lg'
const outline = `${button} text-ice hover:bg-cyan/15`
const small = 'inline-flex min-h-10 items-center justify-center rounded-xl border-[0.125rem] border-cyan px-4 py-2 font-head text-sm font-bold text-ice transition hover:-translate-y-1 hover:bg-cyan/15'
const external = { target: '_blank', rel: 'noopener noreferrer' }
const slug = (s) => s.toLowerCase().replace(/ /g, '-')

const Links = ({ items, className = outline }) => items.map(({ name, url }) => (
  <a key={name} href={url} className={className} {...external}>{name} ↗</a>
))

const Section = ({ id, title, children }) => (
  <section id={id} className="py-16">
    <div className={wrap}>
      <h2 className="reveal mb-7 font-title text-[clamp(1.7rem,4vw,2.4rem)] uppercase tracking-[0.05em] [-webkit-text-stroke:0.02em_currentColor]">{title}</h2>
      {children}
    </div>
  </section>
)

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-10 border-b-[0.0625rem] border-ice/15 bg-ocean/95 backdrop-blur-[1rem]">
      <div className={`${wrap} flex min-h-18 flex-wrap items-center justify-between gap-3 py-3`}>
        <a href="#home" className="font-brand text-lg">RC.</a>
        <button className={`${pill} lg:hidden`} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav aria-label="Main navigation" className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-3 font-head lg:flex lg:w-auto lg:flex-row`}>
          {nav.map(({ name }) => <a key={name} href={`#${slug(name)}`} className={pill} onClick={() => setOpen(false)}>{name}</a>)}
          <a href={resume} className={pill} {...external}>Resume ↗</a>
        </nav>
      </div>
    </header>
  )
}

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) }
    }), { threshold: 0.08 })
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Header />
      <main id="home">
        <section className="pt-7 pb-16">
          <div className={wrap}>
            <h1 className="font-hero">
              <span className="block text-[clamp(1.4rem,3vw,2.25rem)] font-semibold">Hi, I'm</span>
              <span className="block text-[clamp(2.2rem,6vw,4.75rem)] font-extrabold leading-[1.12] tracking-[-0.04em] text-cyan">Nijampudi Ram Charan</span>
              <span className="mt-4 mb-9 block max-w-[50rem] text-[clamp(1.2rem,2.8vw,2.1rem)] font-semibold leading-snug">I build for the web, solve problems and explore machine learning.</span>
            </h1>
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className={`${button} bg-cyan text-[#06384B]`}>Explore my work ↗</a>
              <Links items={social} />
            </div>
            <div className="mt-6 flex flex-wrap gap-3"><Links items={profiles} className={small} /></div>
          </div>
        </section>

        <Section id="about" title="About Me">
          <div className="grid gap-4 md:grid-cols-[1.25fr_0.75fr]">
            <div className="reveal"><div className={`${card} space-y-4`}>
              <p>I'm a third-year Computer Science and Engineering student at NIT Durgapur. I enjoy exploring technology and building projects that turn what I learn into something useful.</p>
              <p>I work on full-stack web development, mainly with the MERN stack, and have recently been exploring machine learning. I like understanding how things work behind the scenes and how different technologies fit together. I also practise data structures and algorithms regularly.</p>
              <p>I learn best by building. Personal projects, hackathons and coding contests push me beyond the classroom. I was a Flipkart GRiD 8.0 semifinalist, and my team was selected for the next stage of Smart India Hackathon 2026.</p>
              <p>I'm always looking for opportunities to learn, experiment and keep improving.</p>
              <p className="font-head text-lg font-bold">Dream. Learn. Build. Repeat.</p>
            </div></div>
            <div className="reveal"><div className={`${card} grid auto-rows-fr grid-cols-2 gap-3 !p-3`}>
              {facts.map(({ value, label }) => <div key={label} className="flex min-h-32 flex-col items-center justify-center rounded-xl bg-[#17678A] p-2 text-center"><strong className="font-head text-[clamp(1.5rem,2.6vw,1.9rem)]">{value}</strong><span className="text-sm">{label}</span></div>)}
            </div></div>
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((p, i) => (
              <div key={p.title} className="reveal"><article className={`${card} flex flex-col items-start`}>
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className={pill}>0{i + 1}</span>
                  <span className="text-xs font-bold uppercase tracking-wider">{p.label}</span>
                </div>
                <h3 className={heading}>{p.title}</h3>
                <p className="mb-4 text-sm">{p.text}</p>
                <ul className="mt-auto flex flex-wrap gap-2">{p.tags.map((t) => <li key={t} className={pill}>{t}</li>)}</ul>
                <div className="mt-4 flex flex-wrap gap-4 text-sm font-bold">
                  {Object.entries(p.links).map(([label, url]) => <a key={label} href={url} className="hover:underline" {...external}>{label} ↗</a>)}
                </div>
              </article></div>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          {[false, true].map((wide) => (
            <div key={String(wide)} className={wide ? 'mt-4' : 'grid auto-rows-fr gap-4 sm:grid-cols-2 md:grid-cols-3'}>
              {skills.filter((s) => Boolean(s.wide) === wide).map(({ name, items }) => (
                <div key={name} className="reveal"><div className={card}>
                  <h3 className={heading}>{name}</h3>
                  <ul className="flex flex-wrap gap-2">{items.map((t) => <li key={t} className={pill}>{t}</li>)}</ul>
                </div></div>
              ))}
            </div>
          ))}
        </Section>

        <Section id="achievements" title="Achievements">
          <div className="grid gap-4 md:grid-cols-3">
            {achievements.map(({ name, items }) => (
              <div key={name} className="reveal"><div className={card}>
                <h3 className={heading}>{name}</h3>
                {items.map((line) => <p key={line} className="text-sm">{line}</p>)}
              </div></div>
            ))}
          </div>
        </Section>
        <Section id="education" title="Academics">
          <div className="grid gap-4">
            {education.map((e) => (
              <div key={e.name + e.course} className="reveal"><div className={`${card} flex flex-wrap items-start justify-between gap-4`}>
                <div><h3 className={heading}>{e.name}</h3><p className="text-sm">{e.course}</p></div>
                {e.score && <span className={pill}>{e.score}</span>}
              </div></div>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact Me">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {contacts.map((c) => {
              const Tag = c.href ? 'a' : 'div'
              return (
                <div key={c.title} className="reveal"><Tag href={c.href} {...(c.href?.startsWith('https') ? external : {})} className={`${card} flex gap-4`}>
                  <span aria-hidden="true" className={`${pill} size-11 shrink-0 px-0`}><c.icon className="size-5" /></span>
                  <span className="min-w-0 wrap-anywhere">
                    <h3 className={heading}>{c.title}</h3><p className="text-sm">{c.text}</p>
                    <span className="mt-2 block text-xs font-bold">{c.hint}</span>
                  </span>
                </Tag></div>
              )
            })}
          </div>
        </Section>
      </main>
      <footer className="border-t-[0.0625rem] border-ice/15 py-7 text-xs">
        <div className={`${wrap} flex justify-center`}><a href="#home">Back to top ↑</a></div>
      </footer>
    </>
  )
}
