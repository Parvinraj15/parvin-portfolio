import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Code2, FolderKanban, Rocket } from 'lucide-react'

const highlights = [
  { icon: GraduationCap, title: 'B.Tech IT',         subtitle: 'Kalasalingam Academy', iconBg: 'rgba(0,212,255,0.09)',   iconColor: '#00D4FF' },
  { icon: Code2,         title: 'Java Backend',       subtitle: 'Development Training',  iconBg: 'rgba(124,92,252,0.09)', iconColor: '#7C5CFC' },
  { icon: FolderKanban,  title: '3 Projects',         subtitle: 'AI · ML · IoT',         iconBg: 'rgba(0,212,255,0.09)',  iconColor: '#00D4FF' },
  { icon: Rocket,        title: 'Full Stack Focus',   subtitle: 'Java + React.js',       iconBg: 'rgba(124,92,252,0.09)', iconColor: '#7C5CFC' },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
}

const item = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y:  0, transition: { duration: 0.55, ease: [0.22,1,0.36,1] } }
}

const About = () => {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="relative">
      <div className="section-container" ref={ref}>
        <motion.div variants={item} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          <h2 className="section-heading">About <span className="gradient-text">Me</span></h2>
          <p className="section-subheading">
            Passionate about building reliable and scalable software solutions
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="max-w-3xl mx-auto space-y-4 mb-14"
        >
          {[
            "I am M. Parvin, an aspiring Java Full Stack Developer pursuing a B.Tech in Information Technology from Kalasalingam Academy of Research and Education (CGPA: 7.77/10).",
            "I have foundational knowledge of Core Java, Object-Oriented Programming, Spring Boot, REST APIs, MySQL, SQL, HTML5, CSS3, JavaScript, and React.js.",
            "I have experience working on academic projects involving Artificial Intelligence, Machine Learning, Deep Learning, and IoT-based automation systems.",
            "I am currently undergoing Java Backend Development Training at FITA Academy (June 2026 – December 2026), strengthening my knowledge of Java programming, backend development, database integration, and API testing.",
            "My goal is to develop reliable, scalable, and user-friendly software applications while continuously improving my technical skills."
          ].map((text, i) => (
            <motion.p key={i} variants={item}
              className="text-[#A0AAB8] leading-relaxed text-[0.95rem] border-l-2 border-transparent hover:border-[#00D4FF]/30 pl-4 hover:pl-5 transition-all duration-300 hover:text-white/90">
              {text}
            </motion.p>
          ))}
        </motion.div>

        {/* Highlight Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {highlights.map((h) => {
            const Icon = h.icon
            return (
              <motion.div key={h.title} variants={item} className="glass-card p-6 text-center group">
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ background: h.iconBg }}>
                  <Icon size={24} style={{ color: h.iconColor }} />
                </div>
                <h3 className="font-outfit font-bold text-sm mb-1">{h.title}</h3>
                <p className="text-[#A0AAB8] text-xs">{h.subtitle}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default About
