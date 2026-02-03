import Script from "next/script";

/**
 * Apollo.io website tracker component for tracking visitor activity.
 * Uses next/script for optimal loading performance.
 */
export function Apollo() {
  return (
    <Script id="apollo-tracker" strategy="afterInteractive">
      {`
        function initApollo(){
          var n=Math.random().toString(36).substring(7),
              o=document.createElement("script");
          o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n;
          o.async=true;
          o.defer=true;
          o.onload=function(){
            window.trackingFunctions.onLoad({appId:"66afb5658d270603d7591ca1"})
          };
          document.head.appendChild(o);
        }
        initApollo();
      `}
    </Script>
  );
}
