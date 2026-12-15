import { useState } from 'react'
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { motion, useReducedMotion } from 'framer-motion'
import { getWhatsAppUrl } from '../config/social'
import {
  sanitizeIndianPhoneInput,
  validateIndianPhone,
  validateAllowedEmail
} from '../utils/validation'

const initial = { name: '', phone: '', email: '', country: '', intake: '', testScore: '' }

export default function LeadForm() {
  const [form, setForm] = useState(initial)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState('')
  const shouldReduceMotion = useReducedMotion()

  const update = (e) => {
    const { name, value } = e.target
    if (name === 'phone') {
      setForm({ ...form, phone: sanitizeIndianPhoneInput(value) })
      return
    }
    setForm({ ...form, [name]: value })
  }

  const buildWhatsAppMessage = () =>
    `Hi VIC Overseas! I would like to book free counselling:\n` +
    `Name: ${form.name || 'Student'}\n` +
    `Phone: ${form.phone || 'Not provided'}\n` +
    `Email: ${form.email || 'Not provided'}\n` +
    `Preferred Country: ${form.country || 'To discuss'}\n` +
    `Intake: ${form.intake || 'Not specified'}\n` +
    `Test Score: ${form.testScore || 'Not provided'}`

  async function submit(e) {
    e.preventDefault()
    setError('')

    const phoneCheck = validateIndianPhone(form.phone)
    if (!phoneCheck.valid) {
      return setError(phoneCheck.error)
    }

    const emailCheck = validateAllowedEmail(form.email)
    if (!emailCheck.valid) {
      return setError(emailCheck.error)
    }

    const waLink = getWhatsAppUrl(buildWhatsAppMessage())
    setSubmittedWhatsAppUrl(waLink)
    setLoading(true)

    try {
      const endpoint = import.meta.env.VITE_LEAD_API_URL || '/api/send-enquiry'
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          inquiryType: 'Free Counselling Enquiry',
          name: form.name,
          phone: form.phone,
          email: form.email,
          country: form.country,
          intake: form.intake || 'Not specified',
          testScore: form.testScore || 'Not provided'
        })
      })

      const data = await response.json().catch(() => ({}))
      if (!response.ok || !data.ok) {
        throw new Error(data.error || 'Could not send email right now.')
      }

      setSent(true)
      setForm(initial)
    } catch (err) {
      setError(
        err?.message ||
          'Could not send email right now. Please tap "Send on WhatsApp" below or call +91 91085 60255.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rect-card border-t-2 border-t-[#C82828] p-6 shadow-soft sm:p-8">
      {sent ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-10 text-center"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={44} />
          </div>
          <h3 className="mt-4 text-2xl font-extrabold text-vic-ink">Thank you for reaching out!</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Your enquiry has been delivered to{' '}
            <strong className="text-vic-purple">apply@vicoverseas.com</strong>.
            Our counselling advisors will connect with you shortly.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button className="btn-outline" onClick={() => setSent(false)}>
              Submit another enquiry
            </button>
            <a
              href={submittedWhatsAppUrl || getWhatsAppUrl(buildWhatsAppMessage())}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with VIC Overseas on WhatsApp"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-extrabold text-white shadow-md transition hover:scale-105"
            >
              <FaWhatsapp size={17} />
              Chat on WhatsApp too
            </a>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name">
            <input
              required
              name="name"
              value={form.name}
              onChange={update}
              placeholder="Your full name"
              className="form-input"
            />
          </Field>
          <Field label="Phone number (10-digit Indian)">
            <div className="flex">
              <span className="inline-flex items-center px-3 bg-[#E8EEF9] border border-r-0 border-[#CBD7EC] text-xs font-extrabold text-[#0D1B44]">
                +91
              </span>
              <input
                required
                name="phone"
                maxLength={10}
                pattern="[6-9][0-9]{9}"
                value={form.phone}
                onChange={update}
                placeholder="9876543210"
                className="form-input !mt-0"
                inputMode="numeric"
              />
            </div>
          </Field>
          <Field label="Email (@gmail.com or @yahoo.com)">
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              placeholder="yourname@gmail.com"
              className="form-input"
            />
          </Field>
          <Field label="Preferred country">
            <select
              required
              name="country"
              value={form.country}
              onChange={update}
              className="form-input"
            >
              <option value="">Select a destination</option>
              {[
                'USA',
                'UK',
                'Canada',
                'Australia',
                'New Zealand',
                'Europe (Ireland, Germany, France, Italy, Netherlands, Sweden)',
                'Dubai (UAE)',
                'Singapore',
                'Not sure yet'
              ].map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Preferred intake">
            <input
              name="intake"
              value={form.intake}
              onChange={update}
              placeholder="e.g. September 2027"
              className="form-input"
            />
          </Field>
          <Field label="English / admission test score">
            <input
              name="testScore"
              value={form.testScore}
              onChange={update}
              placeholder="e.g. IELTS 7.0 (optional)"
              className="form-input"
            />
          </Field>

          <div className="sm:col-span-2">
            {error && (
              <p role="alert" className="mb-3 rounded-none border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700">
                {error}
              </p>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <motion.button
                className="btn-primary group w-full justify-center disabled:opacity-60"
                type="submit"
                disabled={loading}
                whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
              >
                {loading ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Enquiry</span>
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-200 group-hover:translate-x-[3px]"
                    />
                  </>
                )}
              </motion.button>

              <motion.a
                href={getWhatsAppUrl(buildWhatsAppMessage())}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Send enquiry via WhatsApp"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb858] px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow-sm transition"
                whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
              >
                <FaWhatsapp size={18} />
                <span>Send on WhatsApp</span>
              </motion.a>
            </div>

            <p className="mt-3 text-center text-xs leading-5 text-slate-500">
              Enquiries are sent directly to{' '}
              <strong className="text-slate-700">apply@vicoverseas.com</strong> via Zoho Mail.
            </p>
          </div>
        </form>
      )}
    </div>
  )
}

function Field({ label, children }) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
      <span>{label}</span>
      {children}
    </label>
  )
}
