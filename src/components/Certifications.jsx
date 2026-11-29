import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, FileCode } from 'lucide-react'

const certs = [
  {
    title: 'Diploma of Computer Applications (DCA) – Python',
    icon: FileCode,
    iconBg: 'rgba(0,212,255,0.1)', iconColor: '#00D4FF',
  },
  {
    title: 'Certificate of Merit – C Language',
    icon: Award,
    iconBg: 'rgba(124,92,252,0.1)', iconColor: '#7C5CFC',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.12, ease: 'easeOut' }
  })
}

const Certifications = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="relative">
      <div className="section-container" ref={ref}>
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp}>
          <h2 className="section-heading">
            Certifications & <span className="gradient-text">Achievements</span>
          </h2>
          <p className="section-subheading">
            Recognized certifications and academic achievements
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
          {certs.map((cert, idx) => {
            const Icon = cert.icon
            return (
              <motion.div
                key={cert.title}
                custom={idx + 1}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                variants={fadeUp}
                className="glass-card p-6 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center" style={{ background: cert.iconBg }}>
                  <Icon size={30} style={{ color: cert.iconColor }} />
                </div>
                <h3 className="font-space font-semibold text-sm leading-snug">{cert.title}</h3>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Certifications
