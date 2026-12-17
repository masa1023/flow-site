import { z } from 'zod'

export const SERVER_OPTIONS = [
  { value: 'onamae', label: 'お名前.com レンタルサーバー' },
  { value: 'conoha', label: 'ConoHa WING' },
  { value: 'other', label: 'その他' },
  { value: 'unknown', label: '分からない' },
] as const

export const inspectionSchema = z.object({
  company: z
    .string()
    .trim()
    .min(1, '会社名・団体名を入力してください')
    .max(100),
  siteUrl: z
    .string()
    .trim()
    .min(1, 'サイトの URL を入力してください')
    .max(300)
    .transform((value) =>
      /^https?:\/\//i.test(value) ? value : `https://${value}`
    )
    .refine((value) => {
      try {
        return new URL(value).hostname.includes('.')
      } catch {
        return false
      }
    }, 'URL の形式を確認してください（例: example.co.jp）'),
  name: z.string().trim().min(1, 'お名前を入力してください').max(60),
  email: z
    .string()
    .trim()
    .min(1, 'メールアドレスを入力してください')
    .email('メールアドレスの形式を確認してください')
    .max(200),
  server: z.enum(['onamae', 'conoha', 'other', 'unknown'], {
    errorMap: () => ({ message: 'ご利用中のサーバーを選んでください' }),
  }),
  note: z.string().trim().max(2000).optional(),
  // 人には見えない欄。入力があれば自動送信とみなす
  fax: z.string().max(0).optional(),
})

export type InspectionInput = z.input<typeof inspectionSchema>
export type InspectionData = z.output<typeof inspectionSchema>
