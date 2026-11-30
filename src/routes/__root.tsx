import { Outlet, Link, createRootRoute, HeadContent, Scripts, useRouterState } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MobileBookingBar } from "@/components/MobileBookingBar";
import { getLocaleFromPath, stripLocale, withLocale, translate, type Locale } from "@/lib/i18n";
import { StructuredData } from "@/components/StructuredData";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <div className="max-w-lg text-center">
        <h1 className="font-display text-7xl font-bold text-navy">404</h1>
        <h2 className="mt-4 text-2xl font-semibold text-foreground">
          Page not found
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved. Try one
          of our most popular pages instead:
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link to="/" className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-accent">Home</Link>
          <Link to="/cyprus-airport-transfers" className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-accent">Airport Transfers</Link>
          <Link to="/larnaca-airport-transfers" className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-accent">Larnaca Airport</Link>
          <Link to="/paphos-airport-transfers" className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-accent">Paphos Airport</Link>
          <Link to="/fleet" className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-accent">Our Fleet</Link>
          <Link to="/pricing" className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-accent">Pricing</Link>
          <Link to="/contact" className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-accent">Contact</Link>
        </div>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-semibold text-[color:var(--navy-foreground)] transition-colors hover:opacity-90"
          >
            Go to homepage
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0a1d3a" },
      { title: "Cyprus Airport Taxi & Transfers | Taxi Cyprus 24/7" },
      {
        name: "description",
        content:
          "Premium Cyprus airport taxi transfers from Larnaca and Paphos airports. Fixed prices, professional drivers, free cancellation, 24/7 service.",
      },
      { name: "author", content: "Taxi Cyprus 24" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Taxi Cyprus 24" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@TaxiCyprus24" },
      { property: "og:title", content: "Cyprus Airport Taxi & Transfers | Taxi Cyprus 24/7" },
      { name: "twitter:title", content: "Cyprus Airport Taxi & Transfers | Taxi Cyprus 24/7" },
      
      { property: "og:description", content: "Private Cyprus airport taxi transfers from Larnaca & Paphos airports. Fixed prices, professional drivers, 24/7 service & comfortable rides across Cyprus." },
      { name: "twitter:description", content: "Private Cyprus airport taxi transfers from Larnaca & Paphos airports. Fixed prices, professional drivers, 24/7 service & comfortable rides across Cyprus." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/wmsz0aV3y5YpI4DtnooPQnlf3LG3/social-images/social-1777198205711-taxicyprus24Social.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/wmsz0aV3y5YpI4DtnooPQnlf3LG3/social-images/social-1777198205711-taxicyprus24Social.webp" },
      // Geo targeting (helps both classical search & generative engines understand service area)
      { name: "geo.region", content: "CY" },
      { name: "geo.placename", content: "Cyprus" },
      { name: "geo.position", content: "34.9003;33.6232" },
      { name: "ICBM", content: "34.9003, 33.6232" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "google-site-verification", content: "PCl6CG_EryKUrEnK_3YT4TN-I_hC8SPub-xldlNHuzs" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap",
      },
    ],
    scripts: [
      {
        src: "https://www.googletagmanager.com/gtag/js?id=G-N5DQPGXYEX",
        async: true,
      },
      {
        children: `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-N5DQPGXYEX');gtag('config', 'AW-18120551333');`,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

const SITE_ORIGIN = "https://taxicyprus24.com";

function CanonicalLink() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Strip trailing slash (except root) so /about/ and /about resolve to one canonical
  const cleanPath = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const href = `${SITE_ORIGIN}${cleanPath === "/" ? "/" : cleanPath}`;
  return <link rel="canonical" href={href} />;
}

// BreadcrumbList JSON-LD for pages that don't render TransferPage (which has its own).
// Route pages built on TransferPage, and the homepage, are deliberately absent here.
const STATIC_CRUMBS: Record<string, Parameters<typeof translate>[0]> = {
  "/about": "nav.about",
  "/blog": "nav.blog",
  "/contact": "nav.contact",
  "/faq": "nav.faq",
  "/fleet": "nav.fleet",
  "/pricing": "nav.pricing",
  "/reviews": "nav.reviews",
};

const CYPRUS_TRANSFERS_LABEL: Record<Locale, string> = {
  en: "Cyprus Airport Transfers",
  el: "Μεταφορές Αεροδρομίου Κύπρου",
  ru: "Трансферы из аэропортов Кипра",
  de: "Flughafentransfers Zypern",
};

// Blog posts are English-only.
const BLOG_POST_TITLES: Record<string, string> = {
  "/blog/best-beaches-paphos-coral-bay": "Best Beaches in Paphos & Coral Bay",
  "/blog/complete-cyprus-airport-transfer-guide": "The Complete Cyprus Airport Transfer Guide",
  "/blog/cyprus-travel-tips-first-time-visitors": "Cyprus Travel Tips for First-Time Visitors",
  "/blog/hidden-gems-chloraka-kissonerga": "Hidden Gems Near Chloraka and Kissonerga",
  "/blog/larnaca-airport-to-paphos-travel-guide": "How to Travel from Larnaca Airport to Paphos",
  "/blog/things-to-do-in-paphos": "Things to Do in Paphos — Local Guide",
  "/blog/top-hotels-villas-coral-bay-peyia": "Top Hotels & Villas in Coral Bay and Peyia",
};

function abs(path: string): string {
  return `${SITE_ORIGIN}${path === "/" ? "/" : path}`;
}

function SiteBreadcrumbs() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const clean = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const locale = getLocaleFromPath(clean);
  const base = stripLocale(clean);

  let trail: { name: string; path: string }[] | null = null;
  if (STATIC_CRUMBS[base]) {
    trail = [{ name: translate(STATIC_CRUMBS[base], locale), path: clean }];
  } else if (base === "/cyprus-airport-transfers") {
    trail = [{ name: CYPRUS_TRANSFERS_LABEL[locale], path: clean }];
  } else if (locale === "en" && BLOG_POST_TITLES[base]) {
    trail = [
      { name: translate("nav.blog", "en"), path: "/blog" },
      { name: BLOG_POST_TITLES[base], path: clean },
    ];
  }
  if (!trail) return null;

  const items = [{ name: translate("nav.home", locale), path: withLocale(locale, "/") }, ...trail];
  return (
    <StructuredData
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((it, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: it.name,
          item: abs(it.path),
        })),
      }}
    />
  );
}

function RootShell({ children }: { children: React.ReactNode }) {
  // Same pathname source as CanonicalLink, so SSR renders the right language attribute.
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <html lang={getLocaleFromPath(pathname)}>
      <head>
        <HeadContent />
        {/* Second Search Console owner (company Google account). Rendered here, not in head().meta,
            because the router keeps only one meta tag per name and would drop the existing token. */}
        <meta
          name="google-site-verification"
          content="Q4WMoX12ZXpLXqVm8NmWsAxhiOL8JdvoOpAwfRGFL2M"
        />
        <CanonicalLink />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <div className="flex min-h-screen flex-col bg-background pb-20 md:pb-0">
      <Header />
      <main className="flex-1">
        <SiteBreadcrumbs />
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileBookingBar />
    </div>
  );
}
