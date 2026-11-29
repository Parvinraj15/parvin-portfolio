import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, School } from 'lucide-react'

const educationData = [
  {
    degree: 'Bachelor of Technology – Information Technology',
    institution: 'Kalasalingam Academy of Research and Education',
    duration: '2022 – 2026',
    grade: 'CGPA: 7.77 / 10',
    icon: GraduationCap,
    iconBg: 'rgba(0,212,255,0.1)', iconColor: '#00D4FF',
  },
  {
    degree: 'Higher Secondary – Maths-Biology',
    institution: 'Kanchi Sri Sankara AMHSS',
    duration: 'Completed',
    grade: 'Percentage: 66.6%',
    icon: School,
    iconBg: 'rgba(124,92,252,0.1)', iconColor: '#7C5CFC',
  },
  {
    degree: 'SSLC',
    institution: 'Kanchi Sri Sankara AMHSS',
    duration: 'Completed',
    grade: 'Percentage: 64.2%',
    icon: School,
    iconBg: 'rgba(0,212,255,0.1)', iconColor: '#00D4FF',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.12, ease: 'easeOut' }
  })
}

const Education = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="education" className="relative">
      <div className="section-container" ref={ref}>
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp}>
          <h2 className="section-heading">
            Academic <span className="gradient-text">Background</span>
          </h2>
          <p className="section-subheading">
            My educational journey in technology and science
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <div className="timeline">
            {educationData.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={idx}
                  custom={idx + 1}
                  initial="hidden"
                  animate={inView ? 'visible' : 'hidden'}
                  variants={fadeUp}
                  className="timeline-item"
                >
                  <div className="timeline-dot" />
                  <div className="glass-card p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: item.iconBg }}>
                        <Icon size={22} style={{ color: item.iconColor }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-space font-semibold text-[0.95rem] mb-1">{item.degree}</h3>
                        <p className="text-text-secondary text-sm mb-1">{item.institution}</p>
                        <div className="flex flex-wrap items-center gap-3 mt-2">
                          <span className="tech-tag">{item.duration}</span>
                          <span className="text-accent text-xs font-semibold">{item.grade}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
