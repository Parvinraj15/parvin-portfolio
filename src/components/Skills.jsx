import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  SiOpenjdk, SiJavascript, SiHtml5, SiCss, SiReact, SiSpringboot,
  SiNodedotjs, SiBootstrap, SiMysql, SiPostgresql,
  SiGit, SiGithub, SiEclipseide, SiPostman
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { Brain, Users, MessageSquare, Handshake, Zap, Code2, Database, Wrench, Lightbulb, Server } from 'lucide-react'

const skillCategories = [
  {
    title: 'Programming Languages', icon: Code2, accent: '#00D4FF',
    skills: [
      { name: 'Java',       Icon: SiOpenjdk    },
      { name: 'JavaScript', Icon: SiJavascript },
      { name: 'HTML5',      Icon: SiHtml5      },
      { name: 'CSS3',       Icon: SiCss        },
    ]
  },
  {
    title: 'Frameworks & Tech', icon: Lightbulb, accent: '#7C5CFC',
    skills: [
      { name: 'React.js',   Icon: SiReact      },
      { name: 'Spring Boot',Icon: SiSpringboot },
      { name: 'Node.js',    Icon: SiNodedotjs  },
      { name: 'Bootstrap 5',Icon: SiBootstrap  },
      { name: 'REST APIs',  Icon: null         },
    ]
  },
  {
    title: 'Backend Development', icon: Server, accent: '#00D4FF',
    skills: [
      { name: 'Core Java',       Icon: SiOpenjdk    },
      { name: 'OOP Concepts',    Icon: null         },
      { name: 'Spring Boot',     Icon: SiSpringboot },
      { name: 'REST API Design', Icon: null         },
      { name: 'API Development', Icon: null         },
    ]
  },
  {
    title: 'Databases', icon: Database, accent: '#7C5CFC',
    skills: [
      { name: 'MySQL',      Icon: SiMysql      },
      { name: 'SQL',        Icon: null         },
      { name: 'PostgreSQL', Icon: SiPostgresql },
    ]
  },
  {
    title: 'Developer Tools', icon: Wrench, accent: '#00D4FF',
    skills: [
      { name: 'Git',           Icon: SiGit       },
      { name: 'GitHub',        Icon: SiGithub    },
      { name: 'Eclipse IDE',   Icon: SiEclipseide},
      { name: 'VS Code',       Icon: VscVscode   },
      { name: 'Postman',       Icon: SiPostman   },
      { name: 'Cursor AI',     Icon: null        },
      { name: 'Antigravity AI',Icon: null        },
    ]
  },
  {
    title: 'Professional Skills', icon: Users, accent: '#7C5CFC',
    skills: [
      { name: 'Analytical Thinking', Icon: Brain         },
      { name: 'Problem Solving',      Icon: Lightbulb    },
      { name: 'Communication',        Icon: MessageSquare },
      { name: 'Team Collaboration',   Icon: Handshake    },
      { name: 'Quick Learning',       Icon: Zap          },
    ]
  },
]

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }
const cardVar   = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y:  0, transition: { duration: 0.55, ease: [0.22,1,0.36,1] } }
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
              <motion.div key={cat.title} variants={cardVar} className="glass-card p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${cat.accent}18` }}>
                    <CatIcon size={20} style={{ color: cat.accent }} />
                  </div>
                  <h3 className="font-outfit font-bold text-sm">{cat.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(({ name, Icon }) => (
                    <div key={name}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.05] hover:border-[#00D4FF]/20 hover:bg-[#00D4FF]/[0.04] transition-all duration-200 group cursor-default">
                      {Icon && <Icon className="w-[14px] h-[14px] text-[#A0AAB8] group-hover:text-[#00D4FF] transition-colors" />}
                      <span className="text-xs font-medium text-[#A0AAB8] group-hover:text-white transition-colors">{name}</span>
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
