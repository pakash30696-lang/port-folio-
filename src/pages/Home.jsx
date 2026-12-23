import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Menu, Phone, X, Wrench, Cpu, Code2, GraduationCap, ExternalLink, CheckCircle2 } from 'lucide-react'
import { profile } from '../config'
import SectionTitle from '../components/SectionTitle'
import ContactForm from '../components/ContactForm'
import portrait from '../assets/akash-profile.webp'

const skills = [
  { icon: Wrench, title: 'CAD & Design', items: 'AutoCAD · Fusion 360 · Siemens NX CAD' },
  { icon: Cpu, title: 'Engineering Analysis', items: 'ANSYS Workbench' },
  { icon: Code2, title: 'Programming', items: 'Basic Python Programming' },
  { icon: CheckCircle2, title: 'Manufacturing', items: 'Lathe · Drilling · Milling · Welding · 3D Printing' },
]
const projects = [
  { number: '01', title: 'IoT-Based Air Quality Monitoring Device', tag: 'IoT · Embedded Systems', description: 'Designed and developed a device to measure environmental parameters and monitor air pollution in real time.', tools: 'Arduino IDE, ESP32, air-quality sensors, IoT technology' },
  { number: '02', title: 'Four-Legged Spider Robot', tag: 'Robotics · Mechanical Design', description: 'Developed a quadruped robot prototype using servo motors and a microcontroller, with programmed movement and basic obstacle navigation.', tools: 'Arduino IDE, Arduino UNO, servo motors, ultrasonic sensors' },
]
const certifications = ['Sensors and Actuators in Mechanical Engineering: Fundamentals to Applications', 'Industry-Assisted Value Added Software Training Programme in Siemens NX CAD', 'Autodesk Fusion 360 — 3D Modelling, CAD Design and Mechanical Component Design', 'AutoCAD — 2D Drafting and Engineering Drawing']

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Contact', '#contact']]
  return <>
    <header className="site-header"><a className="brand" href="#home" onClick={closeMenu}>AK<span>.</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>{nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}<a className="nav-resume" href={profile.resume} download="Akash-P-Resume.pdf" onClick={closeMenu}>Resume <Download size={14}/></a></nav>
    </header>
    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy"><div className="availability"><span /> OPEN TO INTERNSHIP & OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M</p><h1>Akash <span>P.</span></h1>
          <h2>Mechanical Engineering Student<span className="accent">.</span></h2>
          <p className="hero-description">An aspiring engineer interested in mechanical design, manufacturing, robotics and practical technology. I enjoy turning ideas into working prototypes.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button button-outline" href={profile.resume} download="Akash-P-Resume.pdf"><Download size={17}/> Download resume</a></div>
          <div className="hero-socials"><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={`mailto:${profile.email}?subject=Portfolio%20Contact`} aria-label="Email"><Mail/></a></div>
        </div>
        <div className="hero-visual"><div className="portrait-frame"><img src={portrait} alt="Professional portrait of Akash P" /></div><div className="portrait-caption"><span className="caption-line"/><div><strong>Akash P</strong><small>MECHANICAL ENGINEERING · III YEAR</small></div></div><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-stamp">DESIGN<br/> · BUILD<br/> · IMPROVE</div></div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
      </section>

      <section className="section-wrap section-block" id="about"><SectionTitle eyebrow="A LITTLE ABOUT ME" title="Curious by nature.\nEngineer in progress." />
        <div className="about-grid"><div className="about-copy"><p className="lead">I’m a third-year B.E. Mechanical Engineering student at <strong>Ramco Institute of Technology</strong>, focused on building a strong foundation in design and manufacturing.</p><p>I like learning by doing — from CAD modelling and workshop processes to electronics-enabled prototypes. My academic projects have given me hands-on exposure to embedded systems, sensors, servo mechanisms and programmed motion.</p><p>I’m looking forward to opportunities where I can learn from experienced teams, contribute with curiosity and grow as an engineer.</p><a className="text-link" href="#contact">Let's connect <ArrowUpRight size={16}/></a></div>
          <div className="about-facts"><div><span>01</span><strong>Mechanical Design</strong><small>CAD modelling & engineering drawings</small></div><div><span>02</span><strong>Hands-on Making</strong><small>Manufacturing & prototyping</small></div><div><span>03</span><strong>Emerging Technology</strong><small>Robotics, sensors & IoT</small></div></div></div>
      </section>

      <section className="section-wrap section-block" id="skills"><SectionTitle eyebrow="WHAT I WORK WITH" title="Skills & tools" text="A growing toolkit across mechanical engineering, digital design and prototyping." />
        <div className="skills-grid">{skills.map(({icon: Icon,title,items},i)=><article className="skill-card" key={title}><span className="skill-index">0{i+1}</span><div className="skill-icon"><Icon size={22}/></div><h3>{title}</h3><p>{items}</p></article>)}</div>
      </section>

      <section className="section-wrap section-block projects-section" id="projects"><SectionTitle eyebrow="SELECTED WORK" title="Projects & prototypes" text="Academic projects where engineering concepts meet practical implementation." />
        <div className="project-list">{projects.map(p=><article className="project-card" key={p.number}><div className="project-number">{p.number}</div><div className="project-content"><span className="project-tag">{p.tag}</span><h3>{p.title}</h3><p>{p.description}</p><div className="project-tools"><span>TOOLS & TECHNOLOGY</span>{p.tools}</div></div><ArrowUpRight className="project-arrow" size={23}/></article>)}</div>
      </section>

      <section className="section-wrap section-block" id="experience"><SectionTitle eyebrow="LEARNING IN INDUSTRY" title="Experience & education" />
        <div className="timeline"><article className="timeline-item"><div className="timeline-dot"/><div className="timeline-meta">15 DAYS · INDUSTRIAL TRAINING</div><h3>Family Plastics</h3><p className="timeline-sub">Manufacturing and Production Department</p><p>Gained practical exposure to plastic manufacturing processes, injection moulding, production operations, quality inspections, machine handling and industrial safety practices.</p></article><article className="timeline-item"><div className="timeline-dot"/><div className="timeline-meta">2027 · EXPECTED</div><h3>B.E. Mechanical Engineering</h3><p className="timeline-sub">Ramco Institute of Technology · III Year</p><p>CGPA: 6.68</p></article></div>
        <div className="education-note"><GraduationCap size={23}/><div><strong>Academic background</strong><p>HSC — 70.83% (2024) &nbsp;·&nbsp; SSLC — 78.4% (2022)</p></div></div>
      </section>

      <section className="section-wrap section-block" id="more"><SectionTitle eyebrow="BEYOND THE CLASSROOM" title="Certifications & highlights" />
        <div className="highlights-grid"><div className="cert-panel"><h3>Certifications</h3>{certifications.map((c,i)=><div className="cert-row" key={c}><span>0{i+1}</span><p>{c}</p></div>)}</div><div className="achievement-panel"><h3>Highlights</h3><div className="award"><span className="award-mark">★</span><div><strong>First Prize — Hack-IoT</strong><p>Recognised for an IoT project.</p></div></div><div className="award"><span className="award-mark">↗</span><div><strong>Paper Presentation</strong><p>Renewable Energy & Green Buildings.</p></div></div><div className="award"><span className="award-mark">⌁</span><div><strong>Workshops & exposure</strong><p>AutoCAD symposium, drone technology workshop and industrial visit to Kerala Electrical and Allied Engineering Co. Ltd. (KEL).</p></div></div><div className="interest-line">Interests: Running · Travelling · Sports · New technologies</div></div></div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap section-block"><SectionTitle eyebrow="HAVE A PROJECT IN MIND?" title="Let's talk." text="For internships, collaborations or engineering conversations, feel free to reach out." />
        <div className="contact-grid"><div className="contact-details"><a className="contact-method" href={`mailto:${profile.email}?subject=Portfolio%20Contact`}><span><Mail/></span><div><small>EMAIL ME</small><strong>{profile.email}</strong></div><ArrowUpRight/></a><a className="contact-method" href={`tel:${profile.phone}`}><span><Phone/></span><div><small>CALL ME</small><strong>{profile.displayPhone}</strong></div><ArrowUpRight/></a><div className="contact-method static"><span><MapPin/></span><div><small>BASED IN</small><strong>{profile.location}</strong></div></div>
          <div className="social-links"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={13}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ExternalLink size={13}/></a></div></div>
          <div className="form-panel"><h3>Send a message</h3><ContactForm/></div></div>
      </div></section>
    </main>
    <footer className="footer"><div className="section-wrap footer-inner"><a className="brand" href="#home">AK<span>.</span></a><p>Designed & built with curiosity by Akash P.</p><a href="#home">Back to top ↑</a></div></footer>
  </>
}
