'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from '@/i18n/navigation'
import {
  inspectionSchema,
  SERVER_OPTIONS,
  type InspectionData,
  type InspectionInput,
} from '@/lib/site-care/inspection-schema'
import { cn } from '@/lib/utils'

const fieldClass =
  'w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-3 text-base text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/30'

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 flex items-center gap-2 text-[15px] font-bold"
      >
        {label}
        <span
          className={cn(
            'rounded px-1.5 py-0.5 text-[11px] font-medium',
            required
              ? 'bg-neutral-900 text-white'
              : 'bg-neutral-100 text-neutral-600'
          )}
        >
          {required ? '必須' : '任意'}
        </span>
      </label>
      {children}
      {hint && !error && (
        <p className="mt-1.5 text-sm text-neutral-500">{hint}</p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-sm text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  )
}

export function InspectionForm() {
  const router = useRouter()
  const [failed, setFailed] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InspectionInput, unknown, InspectionData>({
    resolver: zodResolver(inspectionSchema),
    defaultValues: { server: 'onamae' },
  })

  const onSubmit = async (data: InspectionData) => {
    setFailed(false)
    try {
      const response = await fetch('/api/inspection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('Request failed')
      router.push('/site-care/thanks')
    } catch {
      setFailed(true)
    }
  }

  const describe = (id: string, error?: string) => ({
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <Field
        id="company"
        label="会社名・団体名"
        required
        error={errors.company?.message}
      >
        <input
          id="company"
          type="text"
          autoComplete="organization"
          className={fieldClass}
          {...describe('company', errors.company?.message)}
          {...register('company')}
        />
      </Field>

      <Field
        id="siteUrl"
        label="点検するサイトの URL"
        required
        hint="トップページの URL を 1 つ。例: example.co.jp"
        error={errors.siteUrl?.message}
      >
        <input
          id="siteUrl"
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          className={fieldClass}
          {...describe('siteUrl', errors.siteUrl?.message)}
          {...register('siteUrl')}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="お名前" required error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className={fieldClass}
            {...describe('name', errors.name?.message)}
            {...register('name')}
          />
        </Field>

        <Field
          id="email"
          label="メールアドレス"
          required
          error={errors.email?.message}
        >
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            {...describe('email', errors.email?.message)}
            {...register('email')}
          />
        </Field>
      </div>

      <fieldset>
        <legend className="mb-2 text-[15px] font-bold">
          ご利用中のサーバー
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {SERVER_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-neutral-300 bg-white px-3 py-3 text-sm transition-colors [&:has(:checked)]:border-blue-600 [&:has(:checked)]:bg-blue-50 [&:has(:focus-visible)]:ring-2 [&:has(:focus-visible)]:ring-blue-600/30"
            >
              <input
                type="radio"
                value={option.value}
                className="h-4 w-4 accent-blue-600"
                {...register('server')}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
        {errors.server?.message && (
          <p role="alert" className="mt-1.5 text-sm text-red-600">
            {errors.server.message}
          </p>
        )}
      </fieldset>

      <Field
        id="note"
        label="気になっていること"
        hint="表示がおかしいページや、連絡がつかない制作会社のことを分かる範囲でご記入ください。"
        error={errors.note?.message}
      >
        <textarea
          id="note"
          rows={4}
          className={fieldClass}
          {...register('note')}
        />
      </Field>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="fax">FAX</label>
        <input
          id="fax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('fax')}
        />
      </div>

      <p className="text-sm leading-relaxed text-neutral-500">
        入力内容は点検とご連絡だけに使います。取り扱いは
        <a
          href="/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-neutral-900"
        >
          プライバシーポリシー
        </a>
        に記載しています。パスワードやサーバーのログイン情報は書かないでください。
      </p>

      {failed && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700"
        >
          送信できませんでした。時間をおいてもう一度送信するか、hello@flow-inc.ai
          へメールでご連絡ください。
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-blue-600 px-6 py-4 text-lg font-bold text-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.7)] transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:opacity-60"
      >
        {isSubmitting ? '送信しています' : '無料点検を申し込む'}
      </button>
    </form>
  )
}
