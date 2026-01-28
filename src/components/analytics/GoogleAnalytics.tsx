import Script from "next/script";

/**
 * Google Analytics 4 component for tracking page views and events.
 * Uses next/script for optimal loading performance.
 */
export function GoogleAnalytics() {
  const gaId = "G-4XH1GEVBH0";

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}
