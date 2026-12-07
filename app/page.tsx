import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { CHANNEL, CONTACT } from "./site";

const services = [
  { n:"01", title:"Telegram systems", desc:"Useful bots for communities and businesses — moderation, membership, music, utilities and admin workflows.", tags:["Python","Telegram API","Automation"] },
  { n:"02", title:"APIs & platforms", desc:"Turn working scripts into dependable services with clean endpoints, access control and practical dashboards.", tags:["REST APIs","Auth","Backend"] },
  { n:"03", title:"Web experiences", desc:"Fast, responsive websites and product interfaces with considered details and a reason for every interaction.", tags:["Next.js","React","UI engineering"] },
];
const projects = [
  { n:"01", name:"API Factory Pro", type:"API PLATFORM", desc:"A control centre for managing, shaping and publishing API services.", state:"In development", style:"lime", mark:"AF" },
  { n:"02", name:"NumInfo Pro", type:"TELEGRAM SYSTEM", desc:"A structured lookup experience with clean results, access controls and bot-first workflows.", state:"Bot system", style:"blue", mark:"NI" },
  { n:"03", name:"KanhaMusic", type:"TELEGRAM MUSIC", desc:"A music-bot experience focused on dependable controls and a simple chat interface.", state:"Bot system", style:"orange", mark:"KM" },
  { n:"04", name:"DUKAAN", type:"COMMERCE EXPERIENCE", desc:"A lightweight storefront and order flow designed to make buying straightforward.", state:"Web product", style:"pink", mark:"D." },
];
const principles = [
  ["Clarity before code","A useful product starts with a clear problem, not a pile of features."],
  ["Details are the product","Loading states, empty screens, mobile spacing and error messages matter."],
  ["Built to be operated","Readable code, sensible defaults and practical handover are part of the work."],
];
const Arrow = () => <span aria-hidden="true" className="arrow-mark">↗</span>;

function WorkspacePreview() {
  const bars=[34,52,42,74,57,88,68,95,62,79,48,86,66,100,72,90,58,78,48,69,92,62,84,54];
  return <div className="workspace" aria-label="Abstract software workspace preview">
    <div className="workspace-top"><span className="window-dots"><i/><i/><i/></span><span>WORKSPACE / OVERVIEW</span><span className="live-label"><b/> SYSTEM ONLINE</span></div>
    <div className="workspace-content"><aside className="workspace-rail"><b>a<span>.</span></b><i className="rail-active">⌂</i><i>▦</i><i>⌘</i><i>◷</i><i>⚙</i></aside>
      <div className="workspace-main"><div className="workspace-heading"><div><small>MONDAY, 09:41 AM</small><h3>Good work starts<br/>with a clear system.</h3></div><span className="avatar">AX</span></div>
        <div className="workspace-stats"><div><small>ACTIVE SERVICES</small><strong>08</strong><em>+2 this month</em></div><div><small>UPTIME</small><strong>99.9<span>%</span></strong><em>Last 30 days</em></div></div>
        <div className="workspace-chart"><div className="chart-title"><span>Activity overview</span><small>LAST 7 DAYS</small></div><div className="chart-bars">{bars.map((v,i)=><i key={i} style={{height:v+"%"}}/>)}</div><div className="chart-days"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div></div>
        <div className="workspace-foot"><span><b/> All systems operational</span><span>LIVE PREVIEW ↗</span></div>
      </div>
    </div><div className="workspace-stamp">DESIGNED<br/>TO WORK.</div>
  </div>;
}

export default function Home() {
  return <>
    <Header/>
    <main id="top">
      <section className="hero-shell"><div className="hero-grid">
        <div className="hero-copy">
          <Reveal><p className="eyebrow"><span className="eyebrow-line"/> INDEPENDENT DEVELOPER <span>/</span> INDIA</p></Reveal>
          <Reveal delay={.08}><h1>Digital things,<br/><span>built with intent.</span></h1></Reveal>
          <Reveal delay={.16}><p className="hero-intro">I design and build websites, Telegram systems and APIs that solve real problems — with thoughtful interfaces and engineering that holds up beyond the demo.</p></Reveal>
          <Reveal delay={.24}><div className="hero-actions"><a className="button button-dark" href={CONTACT} target="_blank" rel="noopener noreferrer">Let&apos;s talk <Arrow/></a><a className="text-link" href="#work">Explore selected work <span>↓</span></a></div></Reveal>
          <Reveal delay={.32}><div className="hero-meta"><span>AVAILABLE FOR SELECT PROJECTS</span><span className="availability"><i/> OPEN TO WORK</span></div></Reveal>
        </div>
        <Reveal delay={.18} className="hero-art"><WorkspacePreview/></Reveal>
      </div><div className="hero-bottom"><span>STRATEGY <b>·</b> DESIGN <b>·</b> ENGINEERING</span><span>SCROLL TO EXPLORE ↓</span></div></section>

      <section className="intro-strip"><div className="section-wrap intro-inner"><p className="eyebrow">A SMALL INTRODUCTION</p><p className="intro-statement">Not another template with a shiny gradient. <span>Just useful software, made carefully — from the first sketch to the final deploy.</span></p></div></section>

      <section id="services" className="section-wrap section-block"><div className="section-heading"><div><p className="eyebrow">01 / WHAT I DO</p><h2>From idea to<br/><span>something useful.</span></h2></div><p className="section-aside">A focused set of skills for turning rough ideas into working digital products.</p></div>
        <div className="capability-list">{services.map(s=><Reveal key={s.n}><article className="capability-row"><span className="row-number">{s.n}</span><div className="capability-main"><h3>{s.title}</h3><p>{s.desc}</p><div className="tag-list">{s.tags.map(t=><span key={t}>{t}</span>)}</div></div><span className="row-arrow"><Arrow/></span></article></Reveal>)}</div>
      </section>

      <section id="work" className="work-section"><div className="section-wrap section-block"><div className="section-heading"><div><p className="eyebrow">02 / SELECTED BUILDS</p><h2>Work in<br/><span>the real world.</span></h2></div><p className="section-aside">A selection of products and systems I&apos;ve been building. Some are evolving — the work is always more than a screenshot.</p></div>
        <div className="project-grid">{projects.map(p=><Reveal key={p.n}><article className={"project-card project-"+p.style}><div className="project-visual"><div className="project-visual-top"><span>{p.type}</span><span>{p.n} / 04</span></div><div className="project-monogram">{p.mark}</div><div className="project-visual-bottom"><span>{p.state}</span><span>ANURIX LAB <Arrow/></span></div></div><div className="project-info"><div><h3>{p.name}</h3><p>{p.desc}</p></div><span className="project-number">{p.n}</span></div></article></Reveal>)}</div>
      </div></section>

      <section id="approach" className="section-wrap section-block approach-section"><div className="section-heading"><div><p className="eyebrow">03 / THE APPROACH</p><h2>Good work is<br/><span>felt in the details.</span></h2></div><p className="section-aside">The goal isn&apos;t to make something look complicated. It&apos;s to make something complex feel simple.</p></div>
        <div className="principle-grid">{principles.map((p,i)=><Reveal key={p[0]}><article><span>0{i+1}</span><h3>{p[0]}</h3><p>{p[1]}</p></article></Reveal>)}</div>
      </section>

      <section className="process-band"><div className="section-wrap process-inner"><p className="eyebrow">A SIMPLE PROCESS</p><div className="process-steps"><div><span>01</span><h3>Understand</h3><p>Get the problem, users and outcome clear.</p></div><div><span>02</span><h3>Make</h3><p>Build in small steps. Share progress early.</p></div><div><span>03</span><h3>Ship & support</h3><p>Test, deploy and keep improving what matters.</p></div></div></div></section>

      <section id="contact" className="section-wrap contact-section"><div className="contact-card"><div className="contact-left"><p className="eyebrow">04 / YOUR TURN</p><h2>Have a good<br/>problem to solve?</h2><p>Tell me what you&apos;re trying to build. We&apos;ll work out the simplest way to make it real.</p><a className="button button-light" href={CONTACT} target="_blank" rel="noopener noreferrer">Start a conversation <Arrow/></a></div><div className="contact-right"><span className="contact-orbit">A<span>X</span></span><p>GOOD IDEAS<br/>DESERVE<br/><em>GOOD EXECUTION.</em></p><a href={CHANNEL} target="_blank" rel="noopener noreferrer">Follow the updates <Arrow/></a></div></div></section>
    </main>
    <footer className="site-footer"><div className="section-wrap footer-inner"><a className="footer-brand" href="#top">ANURAG<span>X</span>NOTHING<span className="footer-dot">.</span></a><p>Independent developer · India</p><div><a href={CONTACT} target="_blank" rel="noopener noreferrer">Telegram <Arrow/></a><a href={CHANNEL} target="_blank" rel="noopener noreferrer">Channel <Arrow/></a></div><small>© {new Date().getFullYear()} ANURAGXNOTHING. BUILT WITH INTENT.</small></div></footer>
  </>;
}
