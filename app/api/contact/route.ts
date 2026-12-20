import { NextRequest, NextResponse } from 'next/server'
import { isEmailConfigured, sendNotificationEmail } from '@/lib/email'

interface ContactFormData {
  name: string
  email: string
  company: string
  message: string
}

export async function POST(request: NextRequest) {
  const body: ContactFormData = await request.json()

  const { name, email, company, message } = body

  if (!name || !email || !company || !message) {
    return NextResponse.json(
      { error: 'All fields are required' },
      { status: 400 }
    )
  }

  if (!isEmailConfigured()) {
    console.error('Missing required environment variables')
    return NextResponse.json(
      { error: 'Server configuration error' },
      { status: 500 }
    )
  }

  const emailData = {
    fromName: 'Flow Inc Contact Form',
    subject: `New Contact Form Submission from ${name}`,
    html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p><em>This message was sent from the Flow Inc website contact form.</em></p>
      `,
  }

  try {
    await sendNotificationEmail(emailData)

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
