import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { BookOpen, CheckCircle2, Clock } from 'lucide-react'
import { SiOpenjdk, SiSpringboot, SiMysql, SiPostman } from 'react-icons/si'

const trainingTopics = [
  'Core Java',
  'Object-Oriented Programming',
  'Spring Boot',
  'REST API Concepts',
  'MySQL',
  'SQL',
  'Postman API Testing',
  'Backend Application Development',
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
}

const Training = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="relative">
      <div className="section-container" ref={ref}>
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp}>
          <h2 className="section-heading">
            Professional <span className="gradient-text">Training</span>
          </h2>
          <p className="section-subheading">
            Currently strengthening my backend development expertise
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="max-w-3xl mx-auto"
        >
          <div className="glass-card p-8 relative overflow-hidden">
            {/* Status badge */}
            <div className="absolute top-6 right-6">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20">
                <Clock size={14} className="text-amber-400" />
                <span className="text-xs font-semibold text-amber-400">In Progress</span>
              </div>
            </div>

            {/* Header */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <BookOpen size={28} className="text-accent" />
              </div>
              <div>
                <h3 className="font-space font-bold text-lg">Java Backend Development Training</h3>
                <p className="text-text-secondary text-sm mt-1">FITA Academy</p>
                <p className="text-text-secondary text-xs mt-0.5">June 2026 – December 2026</p>
              </div>
            </div>

            {/* Tech Icons */}
            <div className="flex gap-3 mb-6">
              {[SiOpenjdk, SiSpringboot, SiMysql, SiPostman].map((Icon, i) => (
                <div key={i} className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
                  <Icon className="w-5 h-5 text-text-secondary" />
                </div>
              ))}
            </div>

            {/* Topics */}
            <h4 className="text-xs font-semibold uppercase tracking-wider text-accent mb-3">
              Training Topics
            </h4>
            <div className="grid sm:grid-cols-2 gap-2">
              {trainingTopics.map((topic, i) => (
                <div key={i} className="flex items-center gap-2.5 text-sm text-text-secondary">
                  <CheckCircle2 size={15} className="text-accent/60 flex-shrink-0" />
                  {topic}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Training
