import { NextRequest, NextResponse } from 'next/server'
import { intakeSchema } from '@/lib/intake/schema'
import { getServiceRoleClient } from '@/lib/supabase'
import {
  buildIntakeEmailHtml,
  buildIntakeEmailSubject,
} from '@/lib/intake/notify'
import { isEmailConfigured, sendNotificationEmail } from '@/lib/email'

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const parsed = intakeSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', issues: parsed.error.issues },
      { status: 400 }
    )
  }
  const data = parsed.data

  if (!isEmailConfigured()) {
    console.error('Missing email env vars')
    return NextResponse.json(
      { error: 'Server configuration error' },
      { status: 500 }
    )
  }

  let supabase
  try {
    supabase = getServiceRoleClient()
  } catch (e) {
    console.error(e)
    return NextResponse.json(
      { error: 'Server configuration error' },
      { status: 500 }
    )
  }

  const { error: insertError } = await supabase
    .from('intake_submissions')
    .insert({
      full_name: data.full_name,
      company: data.company,
      role_business: data.role_business,
      email: data.email,

      goal_3months: data.goal_3months,
      motivation: data.motivation,

      busy_tasks: data.busy_tasks,
      ai_experience: data.ai_experience,

      ideas: data.ideas,
      top_idea: data.top_idea,

      programming_level: data.programming_level,
      pc_os: data.pc_os,
      pc_os_other: data.pc_os_other ?? null,

      weekly_hours: data.weekly_hours,
      monthly_budget: data.monthly_budget,
      concerns: data.concerns?.trim() ? data.concerns : null,
    })

  if (insertError) {
    console.error('Supabase insert error:', insertError)
    return NextResponse.json(
      { error: 'Failed to save submission' },
      { status: 500 }
    )
  }

  try {
    await sendNotificationEmail({
      fromName: 'Flow Intake Form',
      replyTo: data.email,
      subject: buildIntakeEmailSubject(data),
      html: buildIntakeEmailHtml(data),
    })
  } catch (error) {
    console.error('Email send error:', error)
    // データは保存済みなので、メール失敗はログに残しつつ 200 返却
    // (Masa は Supabase ダッシュボードから回答を確認可能)
    return NextResponse.json(
      { warning: 'Saved but email notification failed' },
      { status: 200 }
    )
  }

  return NextResponse.json({ ok: true }, { status: 200 })
}
