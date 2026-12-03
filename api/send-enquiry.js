import nodemailer from 'nodemailer'

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  const zohoUser = process.env.ZOHO_EMAIL || 'apply@vicoverseas.com'
  const zohoPass = process.env.ZOHO_APP_PASSWORD
  const zohoHost = process.env.ZOHO_SMTP_HOST || 'smtp.zoho.in'
  const zohoPort = Number(process.env.ZOHO_SMTP_PORT || 465)
  const recipient = process.env.ZOHO_TO_EMAIL || zohoUser

  if (!zohoPass) {
    return res.status(503).json({
      ok: false,
      error: 'Email service is not configured yet (missing ZOHO_APP_PASSWORD).'
    })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}
    const {
      inquiryType = 'Free Counselling Enquiry',
      name = '',
      phone = '',
      email = '',
      country = '',
      intake = '',
      testScore = '',
      exam = '',
      preferredMode = '',
      targetScore = '',
      currentLevel = '',
      courseLevel = '',
      message = ''
    } = body

    if (!String(name).trim() || !String(phone).trim()) {
      return res.status(400).json({ ok: false, error: 'Name and phone number are required.' })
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
            <td style="padding:10px 14px;border-bottom:1px solid #e5e1f2;font-weight:700;color:#1E1550;width:190px;vertical-align:top;">${escapeHtml(k)}</td>
            <td style="padding:10px 14px;border-bottom:1px solid #e5e1f2;color:#14102E;white-space:pre-line;">${escapeHtml(v)}</td>
          </tr>`
      )
      .join('')

    const html = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:620px;margin:0 auto;border:1px solid #e5e1f2;border-radius:12px;overflow:hidden;">
        <div style="background:#1E1550;color:#ffffff;padding:20px 24px;">
          <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#FF9A8B;font-weight:700;">VIC Overseas Website</div>
          <h2 style="margin:6px 0 0;font-size:20px;">${escapeHtml(inquiryType)}</h2>
        </div>
        <table style="width:100%;border-collapse:collapse;background:#ffffff;font-size:14px;">
          ${htmlRows}
        </table>
        <div style="background:#F4F2FA;padding:12px 24px;font-size:12px;color:#575273;">
          Submitted via <strong>vicoverseas.com</strong>
        </div>
      </div>
    `

    const subjectTag = country || exam || 'General'
    const mailOptions = {
      from: `"VIC Overseas Website" <${zohoUser}>`,
      to: recipient,
      subject: `VIC Overseas ${inquiryType}: ${name} (${subjectTag})`,
      text: plainText,
      html
    }

    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
      mailOptions.replyTo = String(email).trim()
    }

    await transporter.sendMail(mailOptions)

    return res.status(200).json({ ok: true, message: 'Enquiry sent to apply@vicoverseas.com.' })
  } catch (err) {
    console.error('Zoho SMTP send error:', err)
    return res.status(500).json({
      ok: false,
      error: 'Could not deliver email right now. Please try WhatsApp or call +91 91085 60255.'
    })
  }
}
