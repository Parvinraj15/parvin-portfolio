import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Rocket, Calendar, Building2 } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
}

const Experience = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="experience" className="relative">
      <div className="section-container" ref={ref}>
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp}>
          <h2 className="section-heading">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subheading">
            Practical learning and industry exposure
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="max-w-3xl mx-auto"
        >
          <div className="glass-card p-8 relative overflow-hidden">
            {/* Decorative gradient */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-accent-purple/10 to-transparent rounded-bl-full" />

            <div className="relative">
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-accent-purple/10 flex items-center justify-center flex-shrink-0">
                  <Rocket size={28} className="text-accent-purple" />
                </div>
                <div>
                  <h3 className="font-space font-bold text-lg">Intern – Agnirva ISRO Space Tutor</h3>
                  <div className="flex flex-wrap items-center gap-3 mt-2">
                    <div className="flex items-center gap-1.5 text-text-secondary text-sm">
                      <Building2 size={14} />
                      <span>Agnirva / IM-Space Initiative</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-text-secondary text-sm">
                      <Calendar size={14} />
                      <span>3 Months</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-text-secondary text-sm leading-relaxed mb-6">
                Completed a three-month space education internship, gaining exposure to space science, 
                satellite technology, ISRO missions, astronomy, and fundamentals of space exploration 
                through learning activities and sessions conducted as part of the initiative inaugurated by IM-Space.
              </p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-2">
                {['Space Science', 'Satellite Technology', 'ISRO Missions', 'Astronomy', 'Space Exploration'].map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-accent-purple/10 text-accent-purple border border-accent-purple/15">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
