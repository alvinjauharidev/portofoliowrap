import { useEffect } from 'react'
import { ArrowDown, ArrowUpRight, Bot, Layers3, Sparkles } from 'lucide-react'
import { initScrollAnimations } from './components/animations/ScrollAnimations'
import { ProgressIndicator } from './components/layout/ProgressIndicator'
import { agentTiers, chapters, experience, harnessTiers, mcpTools, modelTiers, profile, projects, skillGroups } from './data/portfolio'
import { useChapterNavigation } from './hooks/useChapterNavigation'
import './App.css'

function App() {
  const { active, goTo } = useChapterNavigation()

  useEffect(() => {
    return initScrollAnimations()
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target
      if (target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName))) return
      const current = chapters.findIndex((chapter) => chapter.id === active)
      let next = current
      if (event.key === 'ArrowDown' || event.key === 'PageDown') next = Math.min(chapters.length - 1, current + 1)
      else if (event.key === 'ArrowUp' || event.key === 'PageUp') next = Math.max(0, current - 1)
      else if (event.key === 'Home') next = 0
      else if (event.key === 'End') next = chapters.length - 1
      else return
      event.preventDefault()
      goTo(chapters[next].id)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active, goTo])

  return <>
    <ProgressIndicator />
    <header className="topbar"><a className="wordmark" href="#home">AJ<span>®</span></a><nav aria-label="Chapter navigation">{chapters.map((chapter, index) => <button key={chapter.id} className={active === chapter.id ? 'nav-dot active' : 'nav-dot'} onClick={() => goTo(chapter.id)} aria-label={`Go to chapter ${index + 1}: ${chapter.label}`} aria-current={active === chapter.id ? 'location' : undefined} title={chapter.label}><span>{String(index + 1).padStart(2, '0')}</span></button>)}</nav><a className="top-link" href="#contact">LET’S TALK <ArrowUpRight size={15} /></a></header>
    <main>
<section className="hero chapter" id="home" data-chapter>
        <div className="hero-copy" data-reveal><p className="eyebrow"><span className="live-dot" /> PERSONAL PORTFOLIO · 2026 EDITION</p><h1>Built with<br /><em>curiosity.</em></h1><p className="hero-intro">A year in building, learning, and making things for the web.</p><button className="explore" onClick={() => goTo('about')}>EXPLORE THE RECAP <ArrowDown size={16} /></button></div>
        <div className="hero-art" data-reveal><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="portrait-frame"><img className="hero-portrait" src={profile.portrait} alt={`Portrait of ${profile.name}`} fetchPriority="high"/><span className="portrait-caption">THE PERSON<br/>BEHIND THE BUILD</span></div><div className="art-sticker">2026<br/><b>IN MOTION</b></div><div className="art-index">01 — 10</div><Sparkles className="portrait-spark" size={24} aria-hidden="true"/></div>
        <div className="hero-footer"><span>SCROLL TO DISCOVER</span><span>INDEPENDENTLY MADE · ALWAYS IN PROGRESS</span></div>
      </section>
      <section className="about chapter" id="about" data-chapter><div className="chapter-meta" data-reveal>01 / A LITTLE CONTEXT <span>ABOUT THE BUILDER</span></div><div className="about-grid" data-reveal><div><p className="eyebrow">HELLO, I’M</p><h2>{profile.name}<span className="green-period">.</span></h2><p className="role">{profile.headline}</p></div><div className="about-text"><p className="lead">A little context behind the work.</p><p>{profile.bio}</p><p className="placeholder-note">A more personal introduction is on its way.</p></div></div><div className="about-mark">AJ<span>↗</span></div></section>
      <section className="projects chapter" id="projects" data-chapter><div className="chapter-meta" data-reveal>02 / OUT IN THE WORLD <span>SELECTED PROJECTS</span></div><div className="section-title" data-reveal><h2>Made to<br/><em>matter.</em></h2><p>Real ideas deserve thoughtful execution.<br/>A closer look at what’s taking shape.</p></div>{projects.length ? <div className="project-list" data-reveal>{projects.filter((project) => project.featured).map((project, index) => <article className="project-feature" key={project.id}><span className="project-number">{String(index + 1).padStart(2, '0')}</span><div className="project-visual">{project.coverImage ? <img className="project-cover" src={project.coverImage} alt={`${project.name} project preview`} loading="lazy"/> : <div className="project-placeholder"><Layers3 size={40}/><span>PROJECT VISUAL<br/>TO BE ADDED</span></div>}</div><div className="project-details"><span className="eyebrow">FEATURED WORK · {project.status.replace('-', ' ').toUpperCase()}{project.year ? ` · ${project.year}` : ''}</span><h3>{project.name}</h3><p className="project-tagline">{project.tagline}</p><p>{project.description}</p><div className="project-tags">{project.role.map((role) => <span key={role}>{role}</span>)}{project.techStack.map((tool) => <span key={tool}>{tool}</span>)}</div><div className="project-links">{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">VIEW PROJECT <ArrowUpRight size={15}/></a>}{project.repositoryUrl && <a href={project.repositoryUrl} target="_blank" rel="noreferrer">SOURCE <ArrowUpRight size={15}/></a>}</div></div></article>)}</div> : <div className="empty-state" data-reveal><span className="empty-icon"><Layers3 size={26}/></span><p>Featured projects will appear here once their details and publication status are confirmed.</p><span className="empty-label">PROJECT DETAILS · PENDING OWNER INPUT</span></div>}</section>
      <TierChapter id="agents" chapter="03" kicker="THE COLLABORATORS" title={<>Agents with<br/><em>a purpose.</em></>} subtitle="The cast in the coding loop" description="Agent names are listed as a collection—not ranked by usage or performance." picks={agentTiers} icon={<Bot size={20}/>}/>
      <TierChapter id="harness" chapter="04" kicker="THE WORKBENCH" title={<>Context.<br/><em>Tools. Flow.</em></>} subtitle="The environment around the agent" description="Harness is shown separately from agents and models. This is a collection, not a usage ranking." picks={harnessTiers} icon={<Layers3 size={20}/>}/>
      <TierChapter id="models" chapter="05" kicker="THE THINKING PARTNERS" title={<>Models, not<br/><em>made-up stats.</em></>} subtitle="The names behind the ideas" description="Model names are shown without usage statistics, provider assumptions, or popularity claims." picks={modelTiers} icon={<Sparkles size={20}/>}/>
      <TierChapter id="mcp" chapter="06" kicker="THE CONNECTORS" title={<>Tools that<br/><em>click in.</em></>} subtitle="MCP tools" description="A small collection of tools available in the workflow. Order is editorial, not a measured ranking." picks={mcpTools} icon={<Layers3 size={20}/>}/>
      <section className="stack chapter" id="stack" data-chapter><div className="chapter-meta" data-reveal>07 / THE MATERIALS <span>TOOLS & TECHNOLOGY</span></div><div className="stack-heading" data-reveal><h2>Part of the<br/><em>process.</em></h2><p>Only tools and technologies actually used will be included.</p></div>{skillGroups.length ? <div className="skill-groups" data-reveal>{skillGroups.map((group) => <div className="skill-group" key={group.category}><h3>{group.category}</h3><p>{group.items.map((item) => item.name).join(' · ')}</p></div>)}</div> : <div className="stack-empty" data-reveal><span>TOOLKIT</span><span>OWNER CONFIRMATION PENDING <b>↗</b></span></div>}</section>
      <section className="experience chapter" id="experience" data-chapter><div className="chapter-meta" data-reveal>08 / THE JOURNEY <span>EXPERIENCE & MILESTONES</span></div><div className="experience-content" data-reveal><p className="eyebrow">STILL WRITING THIS CHAPTER</p><h2>Progress<br/>over <em>posturing.</em></h2>{experience.length ? <div className="experience-list">{experience.map((item) => <article className="experience-item" key={item.id}><span>{item.category.toUpperCase()}{item.startDate ? ` · ${item.startDate}${item.endDate ? ` — ${item.endDate}` : ''}` : ''}</span><div><h3>{item.title}</h3><p>{item.organization} · {item.description}</p>{item.externalUrl && <a className="experience-link" href={item.externalUrl} target="_blank" rel="noreferrer">MORE DETAILS <ArrowUpRight size={14}/></a>}</div></article>)}</div> : <p>Experience and achievements will appear here when details are verified and approved.</p>}</div><div className="experience-stamp">NO<br/>SHORTCUTS<br/><span>JUST THE WORK</span></div></section>
      <section className="contact chapter" id="contact" data-chapter><div className="chapter-meta" data-reveal>09 / YOUR MOVE <span>LET’S CONNECT</span></div><div className="contact-main" data-reveal><p className="eyebrow">GOT SOMETHING IN MIND?</p><h2>Let’s make<br/><em>it happen.</em></h2><p>Public contact details will be added once confirmed.</p>{profile.email ? <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={16}/></a> : <span className="contact-placeholder">PUBLIC EMAIL · COMING SOON</span>}</div><div className="contact-bottom"><span>ALVIN JAUHARI · 2026</span><div className="social-links">{profile.socialLinks.length ? profile.socialLinks.map((link) => <a key={link.label} href={link.url} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={15}/></a>) : <span>SOCIAL LINKS · PENDING CONFIRMATION</span>}</div><span>THANKS FOR MAKING IT THIS FAR <span className="heart">✳</span></span></div></section>
    </main>
  </>
}

function TierChapter({ id, chapter, kicker, title, subtitle, description, picks, icon }: {
  id: string
  chapter: string
  kicker: string
  title: React.ReactNode
  subtitle: string
  description: string
  picks: Array<{ id: string; name: string; tier: string; order: number; note?: string }>
  icon: React.ReactNode
}) {
  const groups = ['SIGNATURE', 'IN ROTATION', 'ON DECK']
  return <section className={`tier-chapter chapter tier-${id}`} id={id} data-chapter>
    <div className="chapter-meta" data-reveal>{chapter} / {kicker}<span>WRAPPED COLLECTION</span></div>
    <div className="tier-heading" data-reveal><div><p className="eyebrow">{subtitle}</p><h2>{title}</h2></div><p>{description}</p></div>
    <div className="tier-groups" data-reveal>{groups.map((tier, tierIndex) => {
      const entries = picks.filter((pick) => pick.tier === tier).sort((a, b) => a.order - b.order)
      if (!entries.length) return null
      return <section className={`tier-group tier-group-${tierIndex + 1}`} key={tier} aria-label={`${tier} tier`}>
        <h3><span>{String(tierIndex + 1).padStart(2, '0')}</span>{tier}</h3>
        <div className="tier-entries">{entries.map((pick) => <article className="tier-entry" key={pick.id}><span className="tier-order">{String(pick.order).padStart(2, '0')}</span><span className="tier-entry-icon">{icon}</span><div><h4>{pick.name}</h4>{pick.note && <p>{pick.note}</p>}</div><span className="tier-tag">{tier}</span></article>)}</div>
      </section>
    })}</div>
    <div className="tier-disclaimer">A CURATED COLLECTION · NOT A USAGE LEADERBOARD</div>
  </section>
}

export default App
