import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { useEffect } from 'react'
import Script from 'next/script'

function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    // Cookie consent default check
    if (typeof window !== 'undefined') {
      const accepted = localStorage.getItem('murataj_cookie_accepted')
      if (!accepted) {
        // show banner handled by CookieConsent component in Layout
      }
    }
  }, [])

  return (
    <>
      {/* GA4 data-layer snippet (placeholder) */}
      <Script id="ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${process.env.NEXT_PUBLIC_GA4_ID || ''}');
        `}
      </Script>

      <Component {...pageProps} />
    </>
  )
}

export default MyApp
