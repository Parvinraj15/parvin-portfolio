import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  SiOpenjdk, SiJavascript, SiHtml5, SiCss, SiReact, SiSpringboot,
  SiNodedotjs, SiBootstrap, SiMysql, SiPostgresql,
  SiGit, SiGithub, SiEclipseide, SiPostman
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import {
  Brain, Users, MessageSquare, Handshake, Zap, Code2, Database,
  Wrench, Lightbulb, Server, Globe, Boxes, Cpu, Sparkles, Terminal
} from 'lucide-react'

const AiOrbitLogo = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="12" cy="12" r="3" fill="currentColor" />
    <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(35 12 12)" />
    <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-35 12 12)" />
  </svg>
)

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code2,
    badge: 'LANG',
    skills: [
      { name: 'Java',       Icon: SiOpenjdk },
      { name: 'JavaScript', Icon: SiJavascript },
      { name: 'HTML5',      Icon: SiHtml5 },
      { name: 'CSS3',       Icon: SiCss },
    ]
  },
  {
    title: 'Frameworks & Tech',
    icon: Lightbulb,
    badge: 'STACK',
    skills: [
      { name: 'React.js',    Icon: SiReact },
      { name: 'Spring Boot', Icon: SiSpringboot },
      { name: 'Node.js',     Icon: SiNodedotjs },
      { name: 'Bootstrap 5', Icon: SiBootstrap },
      { name: 'REST APIs',   Icon: Globe },
    ]
  },
  {
    title: 'Backend Development',
    icon: Server,
    badge: 'API',
    skills: [
      { name: 'Core Java',       Icon: SiOpenjdk },
      { name: 'OOP Concepts',    Icon: Boxes },
      { name: 'Spring Boot',     Icon: SiSpringboot },
      { name: 'REST API Design', Icon: Globe },
      { name: 'API Development', Icon: Cpu },
    ]
  },
  {
    title: 'Databases',
    icon: Database,
    badge: 'DATA',
    skills: [
      { name: 'MySQL',      Icon: SiMysql },
      { name: 'SQL',        Icon: Terminal },
      { name: 'PostgreSQL', Icon: SiPostgresql },
    ]
  },
  {
    title: 'Developer & AI Tools',
    icon: Wrench,
    badge: 'TOOLS',
    skills: [
      { name: 'Git',            Icon: SiGit },
      { name: 'GitHub',         Icon: SiGithub },
      { name: 'Eclipse IDE',    Icon: SiEclipseide },
      { name: 'VS Code',        Icon: VscVscode },
      { name: 'Postman',        Icon: SiPostman },
      { name: 'Cursor AI',      Icon: Sparkles },
      { name: 'Antigravity AI', Icon: AiOrbitLogo },
    ]
  },
  {
    title: 'Professional Skills',
    icon: Users,
    badge: 'SOFT',
    skills: [
      { name: 'Analytical Thinking', Icon: Brain },
      { name: 'Problem Solving',     Icon: Lightbulb },
      { name: 'Communication',       Icon: MessageSquare },
      { name: 'Team Collaboration',  Icon: Handshake },
      { name: 'Quick Learning',      Icon: Zap },
    ]
  },
]

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }
const cardVar   = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y:  0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }
}

const Skills = () => {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="skills" className="relative">
      <div className="section-container" ref={ref}>
        <motion.div variants={cardVar} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          <h2 className="section-heading">Technical <span className="gradient-text">Expertise</span></h2>
          <p className="section-subheading">Technologies and tools I work with to build full stack applications</p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {skillCategories.map((cat) => {
            const CatIcon = cat.icon
            return (
              <motion.div key={cat.title} variants={cardVar} className="glass-card p-6 group/card">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover/card:scale-110"
                      style={{
                        background: 'linear-gradient(135deg, rgba(var(--accent-rgb), 0.18), rgba(var(--accent2-rgb), 0.14))',
                        border: '1px solid rgba(var(--accent-rgb), 0.25)',
                      }}
                    >
                      <CatIcon size={19} style={{ color: 'var(--accent-soft)' }} />
                    </div>
                    <h3 className="font-outfit font-bold text-sm">{cat.title}</h3>
                  </div>
                  <span
                    className="text-[10px] font-code font-semibold px-2 py-0.5 rounded-md"
                    style={{
                      background: 'rgba(var(--accent-rgb), 0.08)',
                      color: 'var(--accent-soft)',
                      border: '1px solid rgba(var(--accent-rgb), 0.18)',
                    }}
                  >
                    {cat.badge}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(({ name, Icon }) => (
                    <div
                      key={name}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-white/20 hover:bg-white/[0.06] transition-all duration-200 group cursor-default"
                    >
                      <Icon
                        className="w-[15px] h-[15px] transition-colors"
                        style={{ color: 'var(--accent-soft)' }}
                      />
                      <span className="text-xs font-medium text-[#A0AAB8] group-hover:text-white transition-colors">
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
