import nodemailer from 'nodemailer'

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const RATE_LIMIT_MAX = 5 // Max 5 enquiries per IP per 10 minutes
const rateLimitStore = new Map()

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

// Prevent SMTP header injection (\r or \n) and enforce max length
function cleanHeaderValue(str = '', maxLen = 120) {
  return String(str)
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLen)
}

function cleanTextValue(str = '', maxLen = 300) {
  return String(str).trim().slice(0, maxLen)
}

function isAllowedOrigin(req) {
  const origin = req.headers.origin || ''
  const referer = req.headers.referer || ''
  const source = origin || referer
  if (!source) return false

  try {
    const { hostname, protocol } = new URL(source)
    if (protocol !== 'https:' && protocol !== 'http:') return false
    if (
      hostname === 'vicoverseas.com' ||
      hostname === 'www.vicoverseas.com' ||
      hostname.endsWith('.vercel.app') ||
      hostname === 'localhost' ||
      hostname === '127.0.0.1'
    ) {
      return true
    }
    return false
  } catch {
    return false
  }
}

function checkRateLimit(ip) {
  const now = Date.now()
  // Prune expired entries occasionally
  if (rateLimitStore.size > 500) {
    for (const [k, v] of rateLimitStore.entries()) {
      if (now > v.resetAt) rateLimitStore.delete(k)
    }
  }
  const entry = rateLimitStore.get(ip)
  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return true
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false
  }
  entry.count += 1
  return true
}

export default async function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  // Block unauthorized 3rd-party cross-origin / automated relay requests
  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ ok: false, error: 'Forbidden origin' })
  }

  // Basic per-IP rate limiting against spam bursts
  const forwarded = req.headers['x-forwarded-for']
  const clientIp = (Array.isArray(forwarded) ? forwarded[0] : String(forwarded || ''))
    .split(',')[0]
    .trim() || req.socket?.remoteAddress || 'unknown'

  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many enquiries submitted recently. Please wait a few minutes or contact us on WhatsApp.'
    })
  }

  const zohoUser = process.env.ZOHO_EMAIL || 'apply@vicoverseas.com'
  const zohoPass = process.env.ZOHO_APP_PASSWORD
  const zohoHost = process.env.ZOHO_SMTP_HOST || 'smtp.zoho.in'
  const zohoPort = Number(process.env.ZOHO_SMTP_PORT || 465)
  const recipient = process.env.ZOHO_TO_EMAIL || zohoUser

  if (!zohoPass) {
    return res.status(503).json({
      ok: false,
      error: 'Email service is temporarily unavailable. Please try WhatsApp or call +91 91085 60255.'
    })
  }

  try {
    let body
    try {
      body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid request payload.' })
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({ ok: false, error: 'Invalid request payload.' })
    }

    // Silent honeypot drop if a bot populates hidden trap fields
    if (body.website || body._gotcha) {
      return res.status(200).json({ ok: true, message: 'Enquiry received.' })
    }

    const inquiryType = cleanHeaderValue(body.inquiryType || 'Free Counselling Enquiry', 80)
    const name = cleanHeaderValue(body.name || '', 120)
    const phone = cleanTextValue(body.phone || '', 30)
    const email = cleanHeaderValue(body.email || '', 150)
    const country = cleanHeaderValue(body.country || '', 100)
    const intake = cleanTextValue(body.intake || '', 80)
    const testScore = cleanTextValue(body.testScore || '', 80)
    const exam = cleanHeaderValue(body.exam || '', 80)
    const preferredMode = cleanTextValue(body.preferredMode || '', 80)
    const targetScore = cleanTextValue(body.targetScore || '', 80)
    const currentLevel = cleanTextValue(body.currentLevel || '', 80)
    const courseLevel = cleanTextValue(body.courseLevel || '', 100)
    const message = cleanTextValue(body.message || '', 2000)

    if (!name || !phone) {
      return res.status(400).json({ ok: false, error: 'Name and phone number are required.' })
    }

    // Strict server-side 10-digit Indian mobile number validation
    const rawDigits = phone.replace(/\D/g, '')
    const normalizedPhone =
      rawDigits.length === 12 && rawDigits.startsWith('91') ? rawDigits.slice(2) : rawDigits
    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      return res.status(400).json({
        ok: false,
        error: 'Please enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9).'
      })
    }

    // Strict server-side email validation (@gmail.com or @yahoo.com only)
    if (!email || !/^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com)$/i.test(email)) {
      return res.status(400).json({
        ok: false,
        error: 'Only email addresses ending with @gmail.com or @yahoo.com are accepted.'
      })
    }

    const transporter = nodemailer.createTransport({
      host: zohoHost,
      port: zohoPort,
      secure: zohoPort === 465,
      auth: {
        user: zohoUser,
        pass: zohoPass
      }
    })

    const rows = [
      ['Enquiry Type', inquiryType],
      ['Full Name', name],
      ['Phone Number', phone],
      ['Email Address', email || 'Not provided'],
      ['Preferred Destination', country],
      ['Preferred Intake', intake],
      ['Course Level', courseLevel],
      ['Test Score', testScore],
      ['Target Exam', exam],
      ['Coaching Mode', preferredMode],
      ['Target Score', targetScore],
      ['Current Level', currentLevel],
      ['Message', message]
    ].filter(([, val]) => String(val || '').trim() !== '')

    const plainText = rows.map(([k, v]) => `${k}: ${v}`).join('\n')
    const htmlRows = rows
      .map(
        ([k, v]) => `
          <tr>
            <td style="padding:10px 14px;border-bottom:1px solid #DCE4F2;font-weight:700;color:#0D1B44;width:190px;vertical-align:top;">${escapeHtml(k)}</td>
            <td style="padding:10px 14px;border-bottom:1px solid #DCE4F2;color:#0D1B44;white-space:pre-line;">${escapeHtml(v)}</td>
          </tr>`
      )
      .join('')

    const html = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:620px;margin:0 auto;border:1px solid #DCE4F2;overflow:hidden;">
        <div style="background:#0D1B44;color:#ffffff;padding:20px 24px;border-bottom:3px solid #C82828;">
          <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#FCA5A5;font-weight:700;">VIC Overseas Website</div>
          <h2 style="margin:6px 0 0;font-size:20px;">${escapeHtml(inquiryType)}</h2>
        </div>
        <table style="width:100%;border-collapse:collapse;background:#ffffff;font-size:14px;">
          ${htmlRows}
        </table>
        <div style="background:#F3F6FC;padding:12px 24px;font-size:12px;color:#475569;">
          Submitted via <strong>vicoverseas.com</strong>
        </div>
      </div>
    `

    const subjectTag = country || exam || 'General'
    const mailOptions = {
      from: `"VIC Overseas Website" <${zohoUser}>`,
      to: recipient,
      subject: cleanHeaderValue(`VIC Overseas ${inquiryType}: ${name} (${subjectTag})`, 180),
      text: plainText,
      html
    }

    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      mailOptions.replyTo = email
    }

    await transporter.sendMail(mailOptions)

    return res.status(200).json({ ok: true, message: 'Enquiry sent to apply@vicoverseas.com.' })
  } catch (err) {
    console.error('Zoho SMTP send error:', err?.message || 'Unknown error')
    return res.status(500).json({
      ok: false,
      error: 'Could not deliver email right now. Please try WhatsApp or call +91 91085 60255.'
    })
  }
}
