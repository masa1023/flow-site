type NotificationEmail = {
  fromName: string
  subject: string
  html: string
  replyTo?: string
}

export function isEmailConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY &&
      process.env.EMAIL_FROM_ADDRESS &&
      process.env.NOTIFICATION_EMAIL
  )
}

/** Sends a form notification to NOTIFICATION_EMAIL through Resend. Throws when it fails. */
export async function sendNotificationEmail(email: NotificationEmail) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: `${email.fromName} <${process.env.EMAIL_FROM_ADDRESS}>`,
      to: [process.env.NOTIFICATION_EMAIL],
      reply_to: email.replyTo,
      subject: email.subject,
      html: email.html,
    }),
  })
  if (!res.ok) {
    throw new Error(`Resend responded ${res.status}: ${await res.text()}`)
  }
}
