import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { Shell } from "@/components/nfm/shell";
import { NfmProvider } from "@/lib/nfm/state";
import { SITE_SCHEMA } from "@/lib/nfm/seo";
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
          "Texas pro se deadline clocks, PIA letters, West Texas court ledger, and educational playbooks. Never Fold Media.",
      },
      { name: "theme-color", content: "#090B0D" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(SITE_SCHEMA) }],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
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
        <HeadContent />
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
      </body>
    </html>
  ),
});
