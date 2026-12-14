const nodemailer = require('nodemailer')

const DEFAULT_PROOF_TO = 'rmoto7817@gmail.com'
const MAX_FILE_BYTES = 4 * 1024 * 1024

function createTransporter() {
  const user = String(process.env.GMAIL_USER || '').trim()
  const pass = String(process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '')
  if (!user || !pass) {
    throw new Error('Gmail SMTP is not configured. Set GMAIL_USER and GMAIL_APP_PASSWORD.')
  }
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass }
  })
}

function clean(value, max) {
  return String(value == null ? '' : value).trim().slice(0, max || 300)
}

async function uploadProofHandler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed.' })
  }

  try {
    const body = req.body || {}
    const email = clean(body.email)
    const vin = clean(body.vin, 40)
    const plate = clean(body.plate, 40)
    const carModel = clean(body.carModel, 100)
    const year = clean(body.year, 10)
    const notes = clean(body.notes, 2000)
    const amount = Number(body.amount) || 50
    const fileName = clean(body.fileName, 200) || 'payment-proof'
    const fileType = clean(body.fileType, 100)
    const fileBase64 = String(body.fileBase64 || '')

    if (!email || !(vin || plate)) {
      return res.status(400).json({ success: false, message: 'Email and VIN/plate are required.' })
    }
    if (!fileBase64) {
      return res.status(400).json({ success: false, message: 'Payment screenshot is required.' })
    }
    if (!(fileType.indexOf('image/') === 0 || fileType === 'application/pdf')) {
      return res.status(400).json({ success: false, message: 'Please upload an image or PDF.' })
    }

    const buffer = Buffer.from(fileBase64, 'base64')
    if (!buffer.length || buffer.length > MAX_FILE_BYTES) {
      return res.status(400).json({ success: false, message: 'File is too large. Maximum size is 4MB.' })
    }

    const proofTo = String(process.env.PROOF_EMAIL_TO || DEFAULT_PROOF_TO).trim() || DEFAULT_PROOF_TO
    const fromUser = String(process.env.GMAIL_USER || '').trim()
    const id = vin || plate
    const lines = [
      'Payment Proof Submitted',
      '',
      'VIN/Plate: ' + id,
      'Car Model: ' + (carModel || 'N/A'),
      'Year: ' + (year || 'N/A'),
      'Customer Email: ' + email,
      'Amount Paid: £' + amount.toFixed(2),
      'Payment Method: Bank transfer',
      'Notes: ' + (notes || 'None'),
      '',
      'Payment screenshot is attached to this email.'
    ]

    const transporter = createTransporter()
    await transporter.sendMail({
      from: '"EpicVin Pro Payment Proof" <' + fromUser + '>',
      to: proofTo,
      replyTo: email,
      subject: '[Payment Proof] ' + id + ' - £' + amount.toFixed(2),
      text: lines.join('\n'),
      attachments: [{ filename: fileName, content: buffer, contentType: fileType }]
    })

    return res.status(200).json({ success: true, message: 'Payment proof emailed.' })
  } catch (err) {
    console.error('Upload proof email failed:', err && err.message)
    return res.status(500).json({
      success: false,
      message: 'Could not email payment proof. Please try again.'
    })
  }
}

module.exports = { uploadProofHandler }
