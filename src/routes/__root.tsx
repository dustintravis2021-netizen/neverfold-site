import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { Shell } from "@/components/nfm/shell";
import { NfmProvider } from "@/lib/nfm/state";
import appCss from "../styles.css?url";

const APP_NAME = "UNREPRESENTED | Never Fold Media";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Law Outlaw (Texas Pro Se Legal Procedure Manual Series) by Dustin Anthony Travis, published by Never Fold Media. Texas pro se deadline clocks, PIA letters, West Texas court ledger, and educational playbooks.",
      },
      {property:"og:type",content:"website"},{property:"og:site_name",content:"UNREPRESENTED | Never Fold Media"},{property:"og:title",content:APP_NAME},{property:"og:description",content:"Texas pro se tools and Law Outlaw manuals by Dustin Anthony Travis, published by Never Fold Media."},{property:"og:url",content:"https://neverfold-site.vercel.app"},{property:"og:image",content:"https://neverfold-site.vercel.app/og.jpg"},{name:"twitter:card",content:"summary_large_image"},{name:"robots",content:"index,follow,max-image-preview:large"}, { name: "theme-color", content: "#090B0D" }, { name: "author", content: "Dustin Anthony Travis" }, { name: "publisher", content: "Never Fold Media" },
    ],
    links: [
      { rel: "canonical", href: "https://neverfold-site.vercel.app" }, { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "Organization", "@id": "https://neverfold-site.vercel.app/#organization", name: "Never Fold Media", url: "https://neverfold-site.vercel.app", founder: { "@id": "https://neverfold-site.vercel.app/#person" }, sameAs: ["https://neverfoldmedia.gumroad.com","https://www.facebook.com/profile.php?id=61597934164824"] }, { "@type": "Person", "@id": "https://neverfold-site.vercel.app/#person", name: "Dustin Anthony Travis", url: "https://neverfold-site.vercel.app", worksFor: { "@id": "https://neverfold-site.vercel.app/#organization" } }, { "@type": "WebSite", "@id": "https://neverfold-site.vercel.app/#website", name: "UNREPRESENTED | Never Fold Media", url: "https://neverfold-site.vercel.app", description: "Law Outlaw (Texas Pro Se Legal Procedure Manual Series) by Dustin Anthony Travis, published by Never Fold Media.", publisher: { "@id": "https://neverfold-site.vercel.app/#organization" }, author: { "@id": "https://neverfold-site.vercel.app/#person" } } ,{"@type":"Book",name:"UNREPRESENTED TX-03 Texas Family",author:{"@id":"https://neverfold-site.vercel.app/#person"},publisher:{"@id":"https://neverfold-site.vercel.app/#organization"},offers:{"@type":"Offer",price:"34",priceCurrency:"USD",url:"https://neverfoldmedia.gumroad.com/l/tx-03-family",availability:"https://schema.org/InStock"}},{"@type":"Book",name:"UNREPRESENTED TX-08 Texas Debt",author:{"@id":"https://neverfold-site.vercel.app/#person"},publisher:{"@id":"https://neverfold-site.vercel.app/#organization"},offers:{"@type":"Offer",price:"29",priceCurrency:"USD",url:"https://neverfoldmedia.gumroad.com/l/tx-08-debt",availability:"https://schema.org/InStock"}},{"@type":"Book",name:"UNREPRESENTED TX-09 Texas Probate",author:{"@id":"https://neverfold-site.vercel.app/#person"},publisher:{"@id":"https://neverfold-site.vercel.app/#organization"},offers:{"@type":"Offer",price:"29",priceCurrency:"USD",url:"https://neverfoldmedia.gumroad.com/l/tx-09-probate",availability:"https://schema.org/InStock"}},{"@type":"Book",name:"Law Outlaw: Texas Edition (Texas Pro Se Legal Procedure Manual Series)",author:{"@id":"https://neverfold-site.vercel.app/#person"},publisher:{"@id":"https://neverfold-site.vercel.app/#organization"},offers:{"@type":"Offer",price:"29",priceCurrency:"USD",url:"https://neverfoldmedia.gumroad.com/l/law-outlaw-texas",availability:"https://schema.org/InStock"}}] }) }} />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <NfmProvider>
            <Shell>
              <Outlet />
            </Shell>
          </NfmProvider>
        </AuthProvider>
        <Scripts />
        <SpeedInsights />
      </body>
    </html>
  ),
});
