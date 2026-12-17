import { NextRequest, NextResponse } from 'next/server'
import formData from 'form-data'
import Mailgun from 'mailgun.js'
import {
  inspectionSchema,
  SERVER_OPTIONS,
} from '@/lib/site-care/inspection-schema'

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const parsed = inspectionSchema.safeParse(body)

  if (!parsed.success) {
    // 人には見えない欄が埋まっていたら、成功を装って何も送らない
    if (body && typeof body.fax === 'string' && body.fax.length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 })
    }
    return NextResponse.json(
      { error: 'Invalid input', issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    )
  }

  const { company, siteUrl, name, email, server, note } = parsed.data

  const MAILGUN_API_KEY = process.env.MAILGUN_API_KEY
  const MAILGUN_DOMAIN = process.env.MAILGUN_DOMAIN
  const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL

  if (!MAILGUN_API_KEY || !MAILGUN_DOMAIN || !NOTIFICATION_EMAIL) {
    console.error('Missing required environment variables')
    return NextResponse.json(
      { error: 'Server configuration error' },
      { status: 500 }
    )
  }

  const serverLabel =
    SERVER_OPTIONS.find((option) => option.value === server)?.label ?? server

  const mailgun = new Mailgun(formData)
  const mg = mailgun.client({ username: 'api', key: MAILGUN_API_KEY })

  const rows: [string, string][] = [
    ['会社名・団体名', company],
    ['サイトの URL', siteUrl],
    ['お名前', name],
    ['メールアドレス', email],
    ['利用中のサーバー', serverLabel],
    ['気になっていること', note || '（記入なし）'],
  ]

  try {
    await mg.messages.create(MAILGUN_DOMAIN, {
      from: `Flow Inc Site Care <noreply@${MAILGUN_DOMAIN}>`,
      to: NOTIFICATION_EMAIL,
      'h:Reply-To': email,
      subject: `[無料点検] ${company}`,
      html: `
        <h2>無料点検のお申し込み</h2>
        <table cellpadding="6" style="border-collapse:collapse">
          ${rows
            .map(
              ([label, value]) =>
                `<tr><th align="left" valign="top">${label}</th><td>${escapeHtml(
                  value
                ).replace(/\n/g, '<br>')}</td></tr>`
            )
            .join('')}
        </table>
        <hr>
        <p><em>flow-inc.ai/site-care のフォームから送信されました。</em></p>
      `,
    })

    return NextResponse.json({ ok: true }, { status: 200 })
  } catch (error) {
    console.error('Error sending inspection request:', error)
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
