import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Layers3, Sparkles } from 'lucide-react'
import { chapters, profile } from './data/portfolio'
import './App.css'

function App() {
  const [active, setActive] = useState(chapters[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(visible.target.id)
    }, { threshold: [0.2, 0.45, 0.7] })
    document.querySelectorAll<HTMLElement>('[data-chapter]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })

  return <>
    <header className="topbar"><a className="wordmark" href="#home">AJ<span>®</span></a><nav aria-label="Chapter navigation">{chapters.map((chapter, index) => <button key={chapter.id} className={active === chapter.id ? 'nav-dot active' : 'nav-dot'} onClick={() => goTo(chapter.id)} aria-label={`Go to ${chapter.label}`} title={chapter.label}><span>{String(index + 1).padStart(2, '0')}</span></button>)}</nav><a className="top-link" href="#contact">LET’S TALK <ArrowUpRight size={15} /></a></header>
    <main>
      <section className="hero chapter" id="home" data-chapter>
        <div className="hero-copy"><p className="eyebrow"><span className="live-dot" /> PERSONAL PORTFOLIO · 2026 EDITION</p><h1>Built with<br /><em>curiosity.</em></h1><p className="hero-intro">A year in building, learning, and making things for the web.</p><button className="explore" onClick={() => goTo('about')}>EXPLORE THE RECAP <ArrowDown size={16} /></button></div>
        <div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-disc"><span>THE<br />MAKER<br />MINDSET</span><Sparkles className="disc-spark" size={28}/></div><div className="art-sticker">2026<br/><b>IN MOTION</b></div><div className="art-index">01 — 09</div></div>
        <div className="hero-footer"><span>SCROLL TO DISCOVER</span><span>INDEPENDENTLY MADE · ALWAYS IN PROGRESS</span></div>
      </section>
      <section className="about chapter" id="about" data-chapter><div className="chapter-meta">01 / A LITTLE CONTEXT <span>ABOUT THE BUILDER</span></div><div className="about-grid"><div><p className="eyebrow">HELLO, I’M</p><h2>{profile.name}<span className="green-period">.</span></h2><p className="role">{profile.headline}</p></div><div className="about-text"><p className="lead">The best work starts with a question—and gets better with every iteration.</p><p>{profile.bio}</p><p className="placeholder-note">A more personal introduction is on its way.</p></div></div><div className="about-mark">AJ<span>↗</span></div></section>
      <section className="projects chapter" id="projects" data-chapter><div className="chapter-meta">02 / OUT IN THE WORLD <span>SELECTED PROJECTS</span></div><div className="section-title"><h2>Made to<br/><em>matter.</em></h2><p>Real ideas deserve thoughtful execution.<br/>A closer look at what’s taking shape.</p></div><article className="project-feature"><div className="project-visual"><div className="project-placeholder"><Layers3 size={40}/><span>PROJECT VISUAL<br/>COMING SOON</span><b>01</b></div></div><div className="project-details"><span className="eyebrow">FEATURED WORK · DETAILS TBD</span><h3>Good things<br/>are in progress.</h3><p>Project details, role, and verified links will appear here once confirmed.</p><div className="project-tags"><span>PROJECT NAME TBD</span><span>STATUS TBD</span></div></div></article></section>
      <section className="ai chapter" id="ai" data-chapter><div className="chapter-meta">03 / THE TOOLKIT <span>AI, WITH INTENTION</span></div><div className="ai-layout"><div><p className="eyebrow">A WORK IN PROGRESS</p><h2>Better tools.<br/><em>Better questions.</em></h2><p className="ai-copy">AI is part of the conversation around building—but the specifics belong to the person doing the work. Agents, workflow, and model preferences will be added after confirmation.</p></div><div className="ai-stack"><div className="stack-row"><span>01</span><div><b>AI AGENTS</b><p>Names and use cases · to be confirmed</p></div><Sparkles size={20}/></div><div className="stack-row"><span>02</span><div><b>AI HARNESS</b><p>Workflow and environment · to be confirmed</p></div><Layers3 size={20}/></div><div className="stack-row"><span>03</span><div><b>AI MODELS</b><p>No ranking published without an approved basis</p></div><span className="rank">—</span></div></div></div><div className="ai-footnote">NO MADE-UP LEADERBOARDS. NO MYSTERY METRICS. JUST THE REAL STORY.</div></section>
      <section className="stack chapter" id="stack" data-chapter><div className="chapter-meta">04 / THE MATERIALS <span>TOOLS & TECHNOLOGY</span></div><div className="stack-heading"><h2>Part of the<br/><em>process.</em></h2><p>Tools and technologies are waiting for owner confirmation before they’re listed here.</p></div><div className="stack-empty"><span>YOUR TOOLKIT</span><span>COMING INTO FOCUS <b>↗</b></span></div></section>
      <section className="experience chapter" id="experience" data-chapter><div className="chapter-meta">05 / THE JOURNEY <span>EXPERIENCE & MILESTONES</span></div><div className="experience-content"><p className="eyebrow">STILL WRITING THIS CHAPTER</p><h2>Progress<br/>over <em>posturing.</em></h2><p>Experience and achievements will be shared here once the details are verified and approved.</p><div className="timeline-line"><span>PAST</span><i/><span>IN PROGRESS</span><i/><span>NEXT</span></div></div><div className="experience-stamp">NO<br/>SHORTCUTS<br/><span>JUST THE WORK</span></div></section>
      <section className="contact chapter" id="contact" data-chapter><div className="chapter-meta">06 / YOUR MOVE <span>LET’S CONNECT</span></div><div className="contact-main"><p className="eyebrow">GOT SOMETHING IN MIND?</p><h2>Let’s make<br/><em>it happen.</em></h2><p>Contact details and social links will be added once confirmed.</p><span className="contact-placeholder">PUBLIC CONTACT · COMING SOON</span></div><div className="contact-bottom"><span>ALVIN JAUHARI · 2026</span><a href="https://github.com/alvinjauharidev" target="_blank" rel="noreferrer"><span aria-hidden="true">⌘</span> GITHUB PROFILE <ArrowUpRight size={15}/></a><span>THANKS FOR MAKING IT THIS FAR <span className="heart">✳</span></span></div></section>
    </main>
  </>
}

export default App
