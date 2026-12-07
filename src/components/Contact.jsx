import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Phone, MapPin, Linkedin, Send, User, AtSign, FileText, MessageSquare, CheckCircle2, AlertCircle, Loader2, Copy, Check } from 'lucide-react'

const RECIPIENT_EMAIL = 'parvinbavin145@gmail.com'
// Get a free key at https://web3forms.com with parvinbavin145@gmail.com and paste it below:
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || ''
const WEB3FORMS_API_URL = 'https://api.web3forms.com/submit'
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`

const contactInfo = [
  { icon: User,     label: 'Name',     value: 'M. Parvin' },
  { icon: Mail,     label: 'Email',    value: RECIPIENT_EMAIL, href: `mailto:${RECIPIENT_EMAIL}` },
  { icon: Phone,    label: 'Phone',    value: '+91 9025084941', href: 'tel:+919025084941' },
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

const Contact = () => {
  const ref     = useRef(null)
  const formRef = useRef(null)
  const inView  = useInView(ref, { once: true, margin: '-60px' })

  const [form,        setForm]        = useState({ name: '', email: '', subject: '', message: '' })
  const [errors,      setErrors]      = useState({})
  const [status,      setStatus]      = useState('') // '' | 'sending' | 'success' | 'error'
  const [errorDetail, setErrorDetail] = useState('')
  const [copied,      setCopied]      = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.name.trim())    errs.name    = 'Name is required'
    if (!form.email.trim())   errs.email   = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = 'Invalid email address'
    if (!form.subject.trim()) errs.subject = 'Subject is required'
    if (!form.message.trim()) errs.message = 'Message is required'
    return errs
  }

  const focusFirstInvalid = (errs) => {
    const order = ['name', 'email', 'subject', 'message']
    const firstKey = order.find((k) => errs[k])
    if (firstKey && formRef.current) {
      const el = formRef.current.querySelector(`[name="${firstKey}"]`)
      el?.focus()
    }
  }

  const buildMailtoHref = () => {
    const subj = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry')
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    )
    return `mailto:${RECIPIENT_EMAIL}?subject=${subj}&body=${body}`
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RECIPIENT_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard API unavailable
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    setErrorDetail('')
    if (Object.keys(errs).length > 0) {
      focusFirstInvalid(errs)
      return
    }

    setStatus('sending')

    try {
      if (WEB3FORMS_ACCESS_KEY) {
        const payload = new FormData()
        payload.append('access_key', WEB3FORMS_ACCESS_KEY)
        payload.append('from_name', 'Portfolio Contact Form')
        payload.append('name', form.name.trim())
        payload.append('email', form.email.trim())
        payload.append('replyto', form.email.trim())
        payload.append('subject', `Portfolio Contact: ${form.subject.trim()}`)
        payload.append('message', form.message.trim())

        const response = await fetch(WEB3FORMS_API_URL, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: payload,
        })
        const result = await response.json().catch(() => ({}))
        if (response.ok && result.success === true) {
          setStatus('success')
          setForm({ name: '', email: '', subject: '', message: '' })
          setTimeout(() => setStatus(''), 6000)
          return
        }
        throw new Error(result.message || 'Web3Forms delivery failed.')
      }

      // Secondary relay when Web3Forms key is not yet configured
      const payload = new FormData()
      payload.append('name', form.name.trim())
      payload.append('email', form.email.trim())
      payload.append('subject', form.subject.trim())
      payload.append('message', form.message.trim())
      payload.append('_replyto', form.email.trim())
      payload.append('_subject', `Portfolio Contact: ${form.subject.trim()}`)
      payload.append('_captcha', 'false')
      payload.append('_template', 'table')
      payload.append('_url', window.location.href)

      const response = await fetch(FORMSUBMIT_AJAX_URL, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: payload,
      })
      const result = await response.json().catch(() => ({}))
      const isSuccess =
        response.ok && (result.success === true || result.success === 'true')

      if (isSuccess) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setStatus(''), 6000)
      } else {
        setStatus('error')
        setErrorDetail(
          typeof result.message === 'string' && result.message.trim()
            ? result.message.trim()
            : 'The email relay is temporarily unavailable. Use "Open Email App" below to send your message directly.'
        )
      }
    } catch {
      setStatus('error')
      setErrorDetail(
        'The email relay server is currently unreachable. Click "Open Email App" below to send your message directly.'
      )
    }
  }

  const inputCls = (f) =>
    `w-full min-h-[48px] bg-white/[0.03] border ${
      errors[f]
        ? 'border-red-500/50 focus:border-red-500/70'
        : 'border-white/[0.08] focus:border-[rgba(var(--accent-rgb),0.5)]'
    } rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder-[#A0AAB8]/50 focus:outline-none focus:bg-white/[0.05] transition-all duration-200`

  return (
    <section id="contact" className="relative">
      <div className="section-container" ref={ref}>
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp}>
          <h2 id="contact-heading" className="section-heading">Let's <span className="gradient-text">Connect</span></h2>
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
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(var(--accent-rgb), 0.1)' }}
                  >
                    <Icon size={18} style={{ color: 'var(--accent-soft)' }} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#A0AAB8] mb-0.5">{item.label}</p>
                    <p className="text-sm font-semibold truncate">{item.value}</p>
                  </div>
                </div>
              )
              return item.href ? (
                <a key={i} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="block hover:scale-[1.02] transition-transform">
                  {inner}
                </a>
              ) : <div key={i}>{inner}</div>
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div custom={2} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp}>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              aria-labelledby="contact-heading"
              noValidate
              className="glass-card p-6 sm:p-8 space-y-4"
            >
              {/* Honeypot field hidden from users and assistive tech */}
              <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" className="hidden" readOnly checked={false} />

              {/* Name + Email row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="sr-only">Your Name</label>
                  <div className="relative">
                    <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0AAB8]/50 pointer-events-none" aria-hidden="true" />
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      enterKeyHint="next"
                      placeholder="Your Name"
                      value={form.name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      onChange={e => { setForm({ ...form, name: e.target.value }); setErrors(prev => ({ ...prev, name: '' })) }}
                      className={`${inputCls('name')} !pl-10`}
                    />
                  </div>
                  {errors.name && (
                    <p id="contact-name-error" className="text-red-400 text-xs mt-1 flex items-center gap-1" role="alert">
                      <AlertCircle size={12} aria-hidden="true" />{errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="sr-only">Your Email</label>
                  <div className="relative">
                    <AtSign size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0AAB8]/50 pointer-events-none" aria-hidden="true" />
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="next"
                      placeholder="Your Email"
                      value={form.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      onChange={e => { setForm({ ...form, email: e.target.value }); setErrors(prev => ({ ...prev, email: '' })) }}
                      className={`${inputCls('email')} !pl-10`}
                    />
                  </div>
                  {errors.email && (
                    <p id="contact-email-error" className="text-red-400 text-xs mt-1 flex items-center gap-1" role="alert">
                      <AlertCircle size={12} aria-hidden="true" />{errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="contact-subject" className="sr-only">Subject</label>
                <div className="relative">
                  <FileText size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0AAB8]/50 pointer-events-none" aria-hidden="true" />
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    required
                    enterKeyHint="next"
                    placeholder="Subject"
                    value={form.subject}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    onChange={e => { setForm({ ...form, subject: e.target.value }); setErrors(prev => ({ ...prev, subject: '' })) }}
                    className={`${inputCls('subject')} !pl-10`}
                  />
                </div>
                {errors.subject && (
                  <p id="contact-subject-error" className="text-red-400 text-xs mt-1 flex items-center gap-1" role="alert">
                    <AlertCircle size={12} aria-hidden="true" />{errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="sr-only">Your Message</label>
                <div className="relative">
                  <MessageSquare size={15} className="absolute left-4 top-4 text-[#A0AAB8]/50 pointer-events-none" aria-hidden="true" />
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Your Message"
                    value={form.message}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    onChange={e => { setForm({ ...form, message: e.target.value }); setErrors(prev => ({ ...prev, message: '' })) }}
                    className={`${inputCls('message')} !pl-10`}
                  />
                </div>
                {errors.message && (
                  <p id="contact-message-error" className="text-red-400 text-xs mt-1 flex items-center gap-1" role="alert">
                    <AlertCircle size={12} aria-hidden="true" />{errors.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn-primary w-full !justify-center disabled:opacity-60 disabled:cursor-not-allowed touch-manipulation"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending…</>
                ) : (
                  <><Send size={16} aria-hidden="true" /> Send Message</>
                )}
              </button>

              {/* Status region */}
              <div aria-live="polite" role="status">
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-center gap-2 text-green-400 text-sm py-2.5 px-4 rounded-xl bg-green-500/10 border border-green-500/20"
                  >
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Message sent successfully! I'll get back to you soon.</span>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-2.5 text-red-200 text-xs sm:text-sm py-3 px-4 rounded-xl bg-red-500/10 border border-red-500/25"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle size={16} className="flex-shrink-0 mt-0.5 text-red-400" aria-hidden="true" />
                      <span>{errorDetail || 'Failed to send. Please try again or email me directly.'}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pl-6">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 font-semibold text-white min-h-[36px] transition-colors"
                      >
                        <Mail size={14} aria-hidden="true" />
                        Open Email App
                      </a>
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/10 font-medium text-[#E2E8F0] min-h-[36px] transition-colors"
                      >
                        {copied ? <Check size={14} className="text-green-400" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                        {copied ? 'Email Copied!' : RECIPIENT_EMAIL}
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
