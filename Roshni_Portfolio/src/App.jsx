import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Download,
  Eye,
  GraduationCap,
  Mail,
  Menu,
  MessageCircle,
  Palette,
  Sparkles,
  X,
} from 'lucide-react'
import './App.css'

const experience = [
  {
    role: 'UI/UX Designer',
    company: 'Izon Innovation Pvt Ltd',
    period: '03 Jun 2025 – 05 Nov 2025',
    location: 'Chennai',
    points: [
      'Assisted in designing intuitive and user-friendly interfaces for web and mobile applications.',
      'Created wireframes, prototypes and design mockups using Figma and Adobe XD.',
      'Conducted user research and gathered feedback to improve design solutions.',
      'Collaborated with developers to maintain design consistency and responsiveness.',
    ],
  },
  {
    role: 'Photography & Photoshop Intern',
    company: 'Trichy',
    period: '23 May 2024 – 05 Jun 2024',
    location: 'Trichy',
    points: [
      'Completed hands-on training in digital photography and photo editing using Adobe Photoshop.',
      'Developed experience in visual aesthetics, image enhancement and basic design principles.',
    ],
  },
]

const skills = [
  { name: 'HTML', level: 'Core' },
  { name: 'CSS', level: 'Core' },
  { name: 'JavaScript', level: 'Core' },
  { name: 'Bootstrap', level: 'Framework' },
  { name: 'Figma', level: 'UI/UX' },
  { name: 'Adobe XD', level: 'UI/UX' },
  { name: 'Canva', level: 'Design' },
  { name: 'Illustrator', level: 'Design' },
  { name: 'Git', level: 'Tools' },
  { name: 'Visual Studio Code', level: 'Tools' },
]

function App() {
  const [loading, setLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1800)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (loading) return
    gsap.fromTo(
      '.hero-word',
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: 'power4.out' },
    )
  }, [loading])

  useEffect(() => {
    const cursor = document.querySelector('.cursor-dot')
    if (!cursor) return undefined
    const moveCursor = (event) => {
      gsap.to(cursor, {
        x: event.clientX - 4,
        y: event.clientY - 4,
        duration: 0.18,
        ease: 'power2.out',
      })
    }
    window.addEventListener('mousemove', moveCursor)
    return () => window.removeEventListener('mousemove', moveCursor)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const whatsappUrl =
    'https://wa.me/917010221290?text=Hello%20Roshni%2C%20I%20found%20your%20portfolio.'

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="preloader"
            exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          >
            <div className="loader-mark">RR</div>
            <motion.div
              className="loader-line"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.25, ease: 'easeInOut' }}
            />
            <p>Product Designer</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="cursor-dot" aria-hidden="true" />
      <nav className="nav" aria-label="Primary navigation">
        <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to home">
          RR<span>.</span>
        </button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {[
            ['home', 'Home'],
            ['about', 'About'],
            ['experience', 'Experience'],
            ['work', 'Work'],
            ['contact', 'Contact'],
          ].map(([id, label]) => (
            <button key={id} onClick={() => scrollTo(id)}>{label}</button>
          ))}
        </div>
      </nav>

      <main>
        <section className="hero section" id="home">
          <div className="hero-grid" />
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.7, duration: 0.8 }}
          >
            <p className="eyebrow"><Sparkles size={14} /> Based in Chennai, India</p>
            <h1>
              <span className="hero-word">G. Reva</span>
              <span className="hero-word accent">Roshni</span>
            </h1>
            <p className="hero-role">Product Designer <span>/</span> UI/UX</p>
            <p className="hero-summary">
              Creating thoughtful digital experiences through design, research and modern web technology.
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => scrollTo('work')}>
                Explore my work <ArrowDown size={18} />
              </button>
              <button className="text-button" onClick={() => setResumeOpen(true)}>
                <Eye size={18} /> View resume
              </button>
            </div>
          </motion.div>
          <motion.div
            className="portrait-wrap"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0 0 0 0)' }}
            transition={{ delay: 1.55, duration: 1.15, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="portrait-glow" />
            <img src="/profile.png" alt="G. Reva Roshni" />
            <div className="portrait-label">
              <span>Open to opportunities</span>
              <span className="status-dot" />
            </div>
          </motion.div>
          <div className="hero-index">01 <span>/ 05</span></div>
        </section>

        <section className="about section" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 / About</p>
            <h2>Curious mind.<br /><span>Intentional design.</span></h2>
          </div>
          <div className="about-content">
            <p className="about-lead">
              I’m an enthusiastic Computer Engineering graduate focused on creating clear, useful and visually
              engaging digital experiences.
            </p>
            <p>
              My experience spans UI/UX design, wireframing, prototyping, visual design and front-end technologies.
              I enjoy combining analytical thinking with user-centered creativity to turn ideas into responsive,
              practical interfaces.
            </p>
            <div className="about-stats">
              <div><strong>2</strong><span>Design disciplines</span></div>
              <div><strong>1</strong><span>Featured project</span></div>
              <div><strong>10+</strong><span>Technical skills</span></div>
            </div>
          </div>
        </section>

        <section className="experience section" id="experience">
          <div className="section-heading">
            <p className="eyebrow">02 / Experience</p>
            <h2>Where I’ve <span>grown.</span></h2>
          </div>
          <div className="timeline">
            {experience.map((item, index) => (
              <motion.article
                className="timeline-card"
                key={item.role}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.12 }}
              >
                <div className="timeline-icon">
                  {index === 0 ? <Palette /> : <BriefcaseBusiness />}
                </div>
                <div className="timeline-meta">
                  <span>{item.period}</span>
                  <span>{item.location}</span>
                </div>
                <h3>{item.role}</h3>
                <p className="company">{item.company}</p>
                <ul>
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">03 / Capabilities</p>
            <h2>Tools for<br /><span>better products.</span></h2>
          </div>
          <div className="skill-grid">
            {skills.map((skill, index) => (
              <motion.div
                className="skill-card"
                key={skill.name}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 5) * 0.05 }}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{skill.name}</h3>
                <p>{skill.level}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="work section" id="work">
          <div className="section-heading">
            <p className="eyebrow">04 / Featured project</p>
            <h2>Designed around <span>real impact.</span></h2>
          </div>
          <motion.article
            className="project-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="project-visual">
              <div className="face-scan">
                <div className="scan-frame">
                  <div className="scan-line" />
                  <span className="scan-dot dot-one" />
                  <span className="scan-dot dot-two" />
                  <span className="scan-dot dot-three" />
                </div>
              </div>
            </div>
            <div className="project-info">
              <p className="project-type">Python / OpenCV / Attendance</p>
              <h3>Biometric Face Recognition<br />Attendance System</h3>
              <p>
                A team-developed system for real-time face detection and identity verification,
                designed to automate attendance recording accurately and efficiently.
              </p>
              <div className="project-tags">
                <span>Python</span><span>OpenCV</span><span>Face Detection</span><span>Verification</span>
              </div>
            </div>
          </motion.article>
        </section>

        <section className="education section" id="education">
          <div className="section-heading">
            <p className="eyebrow">05 / Education</p>
            <h2>Academic <span>foundation.</span></h2>
          </div>
          <motion.div
            className="education-card"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <GraduationCap size={32} />
            <div>
              <p>2022 – 2025</p>
              <h3>Diploma in Computer Engineering</h3>
              <span>Seshashayee Institute of Technology</span>
            </div>
          </motion.div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-copy">
            <p className="eyebrow">06 / Contact</p>
            <h2>Let’s create<br /><span>something memorable.</span></h2>
            <p>Have a project, opportunity or idea? I’d love to hear from you.</p>
          </div>
          <div className="contact-links">
            <a href="mailto:roshnikutty242006@gmail.com" className="contact-card">
              <Mail />
              <div><span>Email</span><strong>roshnikutty242006@gmail.com</strong></div>
              <ArrowUpRight />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="contact-card">
              <MessageCircle />
              <div><span>WhatsApp</span><strong>+91 7010221290</strong></div>
              <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <button className="brand" onClick={() => scrollTo('home')}>RR<span>.</span></button>
        <p>G. Reva Roshni · Product Designer</p>
        <button onClick={() => scrollTo('home')} aria-label="Back to top"><ArrowDown /></button>
      </footer>

      <AnimatePresence>
        {resumeOpen && (
          <motion.div
            className="resume-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Resume preview"
          >
            <button className="modal-backdrop" onClick={() => setResumeOpen(false)} aria-label="Close resume" />
            <motion.div
              className="resume-dialog"
              initial={{ y: 40, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 40, scale: 0.96 }}
            >
              <div className="modal-header">
                <h3>Resume</h3>
                <div>
                  <a href="/Roshni-Resume.pdf" download className="download-button">
                    <Download size={17} /> Download PDF
                  </a>
                  <button onClick={() => setResumeOpen(false)} aria-label="Close"><X /></button>
                </div>
              </div>
              <iframe src="/Roshni-Resume.pdf" title="G. Reva Roshni resume" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default App
