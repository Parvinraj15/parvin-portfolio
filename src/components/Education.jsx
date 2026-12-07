import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, School, MapPin } from 'lucide-react'
import kalasalingamCampusImg from '../assets/kalasalingam-campus.jpg'

const educationData = [
  {
    degree: 'Bachelor of Technology – Information Technology',
    institution: 'Kalasalingam Academy of Research and Education',
    address: 'Anand Nagar, Krishnankoil – 626126, Virudhunagar District, Tamil Nadu, India',
    duration: '2022 – 2026',
    grade: 'CGPA: 7.77 / 10',
    icon: GraduationCap,
    image: kalasalingamCampusImg,
    imageAlt: 'Kalasalingam Academy of Research and Education – TIFAC-CORE in Network Engineering campus building',
    badgeLabel: 'Krishnankoil, Tamil Nadu',
    accentVar: 'var(--accent-1)',
    softVar: 'var(--accent-soft)',
    bgVar: 'rgba(var(--accent-rgb), 0.12)',
  },
  {
    degree: 'Higher Secondary – Maths-Biology',
    institution: 'Kanchi Sri Sankara AMHSS',
    duration: 'Completed',
    grade: 'Percentage: 66.6%',
    icon: School,
    accentVar: 'var(--accent-2)',
    softVar: 'var(--accent-soft)',
    bgVar: 'rgba(var(--accent2-rgb), 0.12)',
  },
  {
    degree: 'SSLC',
    institution: 'Kanchi Sri Sankara AMHSS',
    duration: 'Completed',
    grade: 'Percentage: 64.2%',
    icon: School,
    accentVar: 'var(--accent-1)',
    softVar: 'var(--accent-soft)',
    bgVar: 'rgba(var(--accent-rgb), 0.12)',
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
                  <div className="glass-card p-5 sm:p-6 overflow-hidden">
                    {item.image && (
                      <div className="relative mb-5 rounded-xl overflow-hidden border border-white/[0.08] bg-black/30 aspect-[860/394]">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          width={860}
                          height={394}
                          loading="lazy"
                          className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                        />
                        <div
                          className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
                          style={{ background: 'linear-gradient(to top, rgba(8, 11, 18, 0.88), transparent)' }}
                        />
                        {item.badgeLabel && (
                          <div className="absolute bottom-2.5 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium text-white bg-black/60 backdrop-blur-md border border-white/15">
                            <MapPin size={12} style={{ color: 'var(--accent-soft)' }} aria-hidden="true" />
                            <span>{item.badgeLabel}</span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex items-start gap-4">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: item.bgVar }}
                      >
                        <Icon size={22} style={{ color: item.accentVar }} aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-space font-semibold text-[0.95rem] mb-1">{item.degree}</h3>
                        <p className="text-text-secondary text-sm mb-1">{item.institution}</p>
                        {item.address && (
                          <p className="text-[#A0AAB8]/85 text-xs flex items-start gap-1.5 mt-1.5 leading-relaxed">
                            <MapPin size={13} className="mt-0.5 flex-shrink-0" style={{ color: item.softVar }} aria-hidden="true" />
                            <span>{item.address}</span>
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-3 mt-3">
                          <span className="tech-tag">{item.duration}</span>
                          <span className="text-xs font-semibold" style={{ color: item.softVar }}>{item.grade}</span>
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
