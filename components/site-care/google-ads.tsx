'use client'

import { useEffect } from 'react'
import Script from 'next/script'

const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
const conversionLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function GoogleAdsTag() {
  if (!adsId) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${adsId}`}
        strategy="afterInteractive"
      />
      <Script id="google-ads-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${adsId}');`}
      </Script>
    </>
  )
}

export function GoogleAdsConversion() {
  useEffect(() => {
    if (!adsId || !conversionLabel) return
    window.dataLayer = window.dataLayer || []
    // gtag.js reads the arguments object, so the fallback must push it as is
    const gtag =
      window.gtag ??
      function () {
        window.dataLayer?.push(arguments)
      }
    gtag('event', 'conversion', { send_to: `${adsId}/${conversionLabel}` })
  }, [])

  return null
}
