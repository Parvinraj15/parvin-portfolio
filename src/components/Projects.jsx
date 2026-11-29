import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Github, BrainCircuit, CloudSun, Sprout } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Lung Cancer Detection',
    year: '2026',
    icon: BrainCircuit,
    gradient: 'from-cyan-500/20 to-blue-700/5',
    iconBg: 'rgba(6,182,212,0.1)',
    iconColor: '#06B6D4',
    accentColor: '#06B6D4',
    description:
      'Developed an AI-based lung cancer detection system using deep learning and CNN architectures for medical image classification on CT scan images.',
    features: [
      'VGG16, MobileNet, VGG19, Xception & Inception architectures',
      'Image equalization and segmentation for CT scan preprocessing',
      'SSD object detection to identify cancer regions',
      'Model evaluation using accuracy, precision, and loss metrics',
    ],
    tech: ['Deep Learning', 'CNN', 'Python', 'VGG16', 'MobileNet', 'SSD'],
  },
  {
    id: 2,
    title: 'Weather Prediction',
    year: '2025',
    icon: CloudSun,
    gradient: 'from-amber-500/20 to-orange-700/5',
    iconBg: 'rgba(245,158,11,0.1)',
    iconColor: '#F59E0B',
    accentColor: '#F59E0B',
    description:
      'Developed a weather prediction platform using machine learning and predictive modelling techniques to analyze weather patterns and generate accurate predictions.',
    features: [
      'Graph Neural Networks (GNNs) for spatial weather modelling',
      'Ensemble Learning for improved prediction accuracy',
      'Time-Series Analysis and regression models',
      'Multi-variable predictive modelling pipeline',
    ],
    tech: ['Machine Learning', 'GNN', 'Ensemble Learning', 'Time Series', 'Python'],
  },
  {
    id: 3,
    title: 'AgriSense – Drip Automation',
    year: '2024',
    icon: Sprout,
    gradient: 'from-green-500/20 to-emerald-700/5',
    iconBg: 'rgba(16,185,129,0.1)',
    iconColor: '#10B981',
    accentColor: '#10B981',
    description:
      'Developed an IoT-based drip irrigation system integrated with real-time weather information to automate water-flow control and improve water efficiency in agriculture.',
    features: [
      'Sensor-based real-time soil & environment monitoring',
      'Automated water-flow control logic',
      'Real-time weather data integration',
      'Reduced manual intervention & optimized water usage',
    ],
    tech: ['IoT', 'Sensors', 'Automation', 'Weather API', 'Embedded Systems'],
  },
]

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }
const cardVar   = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y:  0, transition: { duration: 0.6, ease: [0.22,1,0.36,1] } }
}

const Projects = () => {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="projects" className="relative">
      <div className="section-container" ref={ref}>
        <motion.div variants={cardVar} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          <h2 className="section-heading">My <span className="gradient-text">Projects</span></h2>
          <p className="section-subheading">Academic projects showcasing AI, machine learning, and IoT solutions</p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-6"
        >
          {projects.map((p, idx) => {
            const Icon = p.icon
            return (
              <motion.div key={p.id} variants={cardVar} className="glass-card overflow-hidden">
                <div className="grid lg:grid-cols-[260px_1fr] gap-0">

                  {/* Visual panel */}
                  <div className={`relative p-8 flex flex-col items-center justify-center bg-gradient-to-br ${p.gradient} border-b lg:border-b-0 lg:border-r border-white/[0.05] min-h-[200px]`}>
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4"
                      style={{ background: p.iconBg }}>
                      <Icon size={38} style={{ color: p.iconColor }} />
                    </div>
                    <span className="text-xs font-code text-[#A0AAB8] tracking-widest uppercase">
                      Project {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[#A0AAB8] text-xs mt-1">{p.year}</span>
                  </div>

                  {/* Details */}
                  <div className="p-7 lg:p-8">
                    <h3 className="font-outfit font-bold text-xl mb-2">{p.title}</h3>
                    <p className="text-[#A0AAB8] text-sm leading-relaxed mb-5">{p.description}</p>

                    <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: p.accentColor }}>
                      Key Features
                    </p>
                    <ul className="space-y-1.5 mb-5">
                      {p.features.map((f, fi) => (
                        <li key={fi} className="text-[#A0AAB8] text-sm flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full mt-[7px] flex-shrink-0" style={{ background: p.accentColor }} />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 mb-5">
                      {p.tech.map(t => (
                        <span key={t} className="tech-tag">{t}</span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <button disabled className="btn-outline !py-2 !px-4 !text-xs opacity-50 cursor-not-allowed">
                        <ExternalLink size={13} /> View Project
                      </button>
                      <button disabled className="btn-outline !py-2 !px-4 !text-xs opacity-50 cursor-not-allowed">
                        <Github size={13} /> GitHub
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
