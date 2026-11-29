import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Phone, MapPin, Linkedin, Send, User, AtSign, FileText, MessageSquare, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

const contactInfo = [
  { icon: User,     label: 'Name',     value: 'M. Parvin' },
  { icon: Mail,     label: 'Email',    value: 'parvinbavin145@gmail.com', href: 'mailto:parvinbavin145@gmail.com' },
  { icon: Phone,    label: 'Phone',    value: '+91 9025084941',           href: 'tel:+919025084941' },
  { icon: MapPin,   label: 'Location', value: 'Velachery, Chennai, India' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/parvin-m-37359236b', href: 'https://www.linkedin.com/in/parvin-m-37359236b/' },
]

const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' }
  })
}

// ─── Web3Forms access key ───
// Get your FREE access key:
//   1. Go to https://web3forms.com
//   2. Enter your email: parvinbavin145@gmail.com
//   3. Check your inbox for the access key
//   4. Paste it below
const WEB3FORMS_KEY = 'YOUR_ACCESS_KEY_HERE'

const Contact = () => {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const [form,   setForm]   = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('') // '' | 'sending' | 'success' | 'error'

  const validate = () => {
    const errs = {}
    if (!form.name.trim())    errs.name    = 'Name is required'
    if (!form.email.trim())   errs.email   = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email address'
    if (!form.subject.trim()) errs.subject = 'Subject is required'
    if (!form.message.trim()) errs.message = 'Message is required'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    // If key hasn't been set yet, fall back to mailto
    if (WEB3FORMS_KEY === 'YOUR_ACCESS_KEY_HERE') {
      const mailto = `mailto:parvinbavin145@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
      window.location.href = mailto
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus(''), 5000)
      return
    }

    setStatus('sending')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name:       form.name,
          email:      form.email,
          subject:    form.subject,
          message:    form.message,
          from_name:  'Portfolio Contact Form',
        }),
      })

      const data = await res.json()

      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setStatus(''), 6000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus(''), 5000)
      }
    } catch {
      setStatus('error')
      setTimeout(() => setStatus(''), 5000)
    }
  }

  const inputCls = (f) =>
    `w-full bg-white/[0.03] border ${errors[f] ? 'border-red-500/50 focus:border-red-500/70' : 'border-white/[0.08] focus:border-[#FF4444]/40'} rounded-xl px-4 py-3 text-sm text-white placeholder-[#A0AAB8]/50 focus:outline-none focus:bg-white/[0.05] transition-all duration-200`

  return (
    <section id="contact" className="relative">
      <div className="section-container" ref={ref}>
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp}>
          <h2 className="section-heading">Let's <span className="gradient-text">Connect</span></h2>
          <p className="section-subheading">
            Have an opportunity or want to discuss a project? Feel free to connect with me.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-8 max-w-4xl mx-auto">
          {/* Contact Info Cards */}
          <motion.div custom={1} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp} className="space-y-3">
            {contactInfo.map((item, i) => {
              const Icon = item.icon
              const inner = (
                <div className="glass-card p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(255,68,68,0.1)' }}>
                    <Icon size={18} style={{ color: '#FF6B6B' }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#A0AAB8] mb-0.5">{item.label}</p>
                    <p className="text-sm font-semibold truncate">{item.value}</p>
                  </div>
                </div>
              )
              return item.href ? (
                <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="block hover:scale-[1.02] transition-transform">
                  {inner}
                </a>
              ) : <div key={i}>{inner}</div>
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div custom={2} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp}>
            <form onSubmit={handleSubmit} noValidate className="glass-card p-6 sm:p-8 space-y-4">
              {/* Name + Email row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <div className="relative">
                    <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0AAB8]/50 pointer-events-none" />
                    <input type="text" placeholder="Your Name" value={form.name}
                      onChange={e => { setForm({ ...form, name: e.target.value }); setErrors(prev => ({...prev, name: ''})) }}
                      className={`${inputCls('name')} !pl-10`} />
                  </div>
                  {errors.name && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.name}</p>}
                </div>
                <div>
                  <div className="relative">
                    <AtSign size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0AAB8]/50 pointer-events-none" />
                    <input type="email" placeholder="Your Email" value={form.email}
                      onChange={e => { setForm({ ...form, email: e.target.value }); setErrors(prev => ({...prev, email: ''})) }}
                      className={`${inputCls('email')} !pl-10`} />
                  </div>
                  {errors.email && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.email}</p>}
                </div>
              </div>

              {/* Subject */}
              <div>
                <div className="relative">
                  <FileText size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0AAB8]/50 pointer-events-none" />
                  <input type="text" placeholder="Subject" value={form.subject}
                    onChange={e => { setForm({ ...form, subject: e.target.value }); setErrors(prev => ({...prev, subject: ''})) }}
                    className={`${inputCls('subject')} !pl-10`} />
                </div>
                {errors.subject && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.subject}</p>}
              </div>

              {/* Message */}
              <div>
                <div className="relative">
                  <MessageSquare size={15} className="absolute left-4 top-4 text-[#A0AAB8]/50 pointer-events-none" />
                  <textarea rows={5} placeholder="Your Message" value={form.message}
                    onChange={e => { setForm({ ...form, message: e.target.value }); setErrors(prev => ({...prev, message: ''})) }}
                    className={`${inputCls('message')} !pl-10 resize-none`} />
                </div>
                {errors.message && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.message}</p>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn-primary w-full !justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <><Loader2 size={16} className="animate-spin" /> Sending…</>
                ) : (
                  <><Send size={16} /> Send Message</>
                )}
              </button>

              {/* Success message */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2 text-green-400 text-sm py-2 px-4 rounded-xl bg-green-500/10 border border-green-500/20"
                >
                  <CheckCircle2 size={16} />
                  Message sent successfully! I'll get back to you soon.
                </motion.div>
              )}

              {/* Error message */}
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2 text-red-400 text-sm py-2 px-4 rounded-xl bg-red-500/10 border border-red-500/20"
                >
                  <AlertCircle size={16} />
                  Failed to send. Please try again or email me directly.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
