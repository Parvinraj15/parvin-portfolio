import { motion } from 'framer-motion'
import { ArrowRight, Download, Linkedin, Github, Mail, Sparkles } from 'lucide-react'
import { SiOpenjdk, SiSpringboot, SiReact, SiMysql, SiJavascript } from 'react-icons/si'
import { useState } from 'react'
import profileImg from '../assets/profile.jpg'
import Logo from './Logo'
import AiProfileBackdrop from './AiProfileBackdrop'

const floatingTech = [
  { label: 'Java',        Icon: SiOpenjdk },
  { label: 'Spring Boot', Icon: SiSpringboot },
  { label: 'React.js',    Icon: SiReact },
  { label: 'MySQL',       Icon: SiMysql },
  { label: 'JavaScript',  Icon: SiJavascript },
]

const socials = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/parvin-m-37359236b/', label: 'LinkedIn' },
  { icon: Github,   href: 'https://github.com/Parvinraj15', label: 'GitHub' },
  { icon: Mail,     href: 'mailto:parvinbavin145@gmail.com', label: 'Email' },
]

const Hero = () => {
  const [hovered, setHovered] = useState(false)

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'rgba(var(--accent-rgb), 0.1)' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[100px] pointer-events-none"
        style={{ background: 'rgba(var(--accent2-rgb), 0.08)' }}
      />

      <div className="section-container w-full pt-24 flex flex-col items-center text-center">

        {/* Large Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.1, rotate: 3 }}
            className="inline-block cursor-pointer rounded-3xl"
            style={{ boxShadow: '0 0 40px rgba(var(--accent-rgb), 0.22), 0 0 80px rgba(var(--accent2-rgb), 0.12)' }}
          >
            <Logo size={100} />
          </motion.div>
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-7"
          style={{
            border: '1px solid rgba(var(--accent-rgb), 0.28)',
            background: 'rgba(var(--accent-rgb), 0.08)',
          }}
        >
          <Sparkles size={14} style={{ color: 'var(--accent-soft)' }} />
          <span className="font-space text-xs font-semibold tracking-widest uppercase" style={{ color: 'var(--accent-soft)' }}>
            Open to Opportunities
          </span>
        </motion.div>

        {/* Profile image — centered */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-10"
        >
          {/* AI Neural-Circuit Background Visual */}
          <AiProfileBackdrop />

          {/* Spinning ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-3 rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0%, var(--accent-1) 25%, transparent 50%, var(--accent-2) 75%, transparent 100%)',
              opacity: hovered ? 0.7 : 0.3,
              transition: 'opacity 0.4s',
            }}
          />

          {/* Pulsing glow */}
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -inset-6 rounded-full blur-xl pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(var(--accent-rgb), 0.28) 0%, transparent 70%)' }}
          />

          {/* Photo */}
          <motion.div
            onHoverStart={() => setHovered(true)}
            onHoverEnd={()   => setHovered(false)}
            whileHover={{ scale: 1.05, y: -6 }}
            transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-4 cursor-pointer"
            style={{
              borderColor: hovered ? 'rgba(var(--accent-rgb), 0.65)' : 'rgba(255,255,255,0.12)',
              boxShadow: hovered
                ? '0 0 50px rgba(var(--accent-rgb), 0.4), 0 20px 60px rgba(0,0,0,0.5)'
                : '0 0 30px rgba(var(--accent-rgb), 0.16), 0 16px 48px rgba(0,0,0,0.5)',
              transition: 'border-color 0.3s, box-shadow 0.3s',
            }}
          >
            <img
              src={profileImg}
              alt="M. Parvin – Java Full Stack Developer"
              className="w-full h-full object-cover object-top"
              style={{ transform: hovered ? 'scale(1.1)' : 'scale(1)', transition: 'transform 0.6s ease' }}
            />

            {/* Hover overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex flex-col items-center justify-end pb-4"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, transparent 60%)' }}
            >
              <p className="text-white text-xs font-semibold">M. Parvin</p>
              <p className="text-[10px]" style={{ color: 'var(--accent-soft)' }}>Java Full Stack Dev</p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-space font-bold text-5xl sm:text-6xl leading-[1.1] mb-3"
        >
          Hello, I'm{' '}
          <span className="gradient-text">M. Parvin</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y:  0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-[2px] w-10 rounded-full" style={{ background: 'linear-gradient(to right, var(--accent-1), var(--accent-2))' }} />
          <h2 className="font-sora text-lg sm:text-xl text-[#A0AAB8] font-medium">
            Java Full Stack Developer
          </h2>
          <div className="h-[2px] w-10 rounded-full" style={{ background: 'linear-gradient(to left, var(--accent-1), var(--accent-2))' }} />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y:  0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-[#A0AAB8] text-[0.95rem] leading-relaxed mb-8 max-w-2xl"
        >
          Building scalable backend applications and modern web experiences.
          Passionate about Core Java, Spring Boot, REST APIs, React.js, and
          solving real-world problems through clean, maintainable code.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y:  0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap gap-4 justify-center mb-10"
        >
          <a href="#projects" className="btn-primary group">
            Explore My Projects
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href={`${import.meta.env.BASE_URL}resume.pdf`} download="Parvin_Resume.pdf" className="btn-outline">
            <Download size={17} />
            Download Resume
          </a>
        </motion.div>

        {/* Tech badges with icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap justify-center gap-2.5 mb-8"
        >
          {floatingTech.map(({ label, Icon }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.08 }}
              whileHover={{ scale: 1.08, y: -3 }}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium cursor-default"
              style={{
                background: 'rgba(var(--accent-rgb), 0.07)',
                border: '1px solid rgba(var(--accent-rgb), 0.22)',
                color: 'var(--accent-soft)',
              }}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="flex items-center gap-3"
        >
          <span className="text-[#A0AAB8] text-xs tracking-wider uppercase mr-1">Connect</span>
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-xl border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-[#A0AAB8] transition-all duration-300"
              onMouseEnter={e => {
                e.currentTarget.style.color = 'var(--accent-soft)'
                e.currentTarget.style.borderColor = 'rgba(var(--accent-rgb), 0.4)'
                e.currentTarget.style.boxShadow = '0 0 16px rgba(var(--accent-rgb), 0.22)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = '#A0AAB8'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <Icon size={17} />
            </a>
          ))}
        </motion.div>

        {/* Code snippet bottom decoration */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-10 bg-white/[0.03] border border-white/[0.06] rounded-xl px-5 py-3"
        >
          <code className="text-xs font-code">
            <span style={{ color: 'var(--accent-1)' }}>class </span>
            <span style={{ color: 'var(--accent-2)' }}>Developer </span>
            <span className="text-white">{'{ '}</span>
            <span className="text-[#A0AAB8]">Java • Spring Boot • React.js</span>
            <span className="text-white">{' }'}</span>
          </code>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
