import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Instrument_Sans } from "next/font/google";
import { ArrowUpRight, Menu } from "lucide-react";
import site from "@/data/site.json";
import "./globals.css";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: "/logo.png" },
  openGraph: {
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    siteName: site.name,
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#050a13",
};

// Prefixed with "/" so links also work from /calendar and the 404 page.
const navLinks = [
  { href: "/webinars", label: "Webinars" },
  { href: "/#cohorts", label: "Cohorts" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/icmr-sts", label: "ICMR STS" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/blog", label: "Blog" },
  { href: "/calendar", label: "Calendar" },
];

const followLinks = [
  { href: site.links.whatsapp, label: "WhatsApp community" },
  { href: site.links.linkedin, label: "LinkedIn" },
  { href: site.links.instagram, label: "Instagram" },
  { href: site.links.email, label: "Email" },
].filter((l) => l.href);


// The FOR letters as a CSS mask, so the mark takes the current text colour.
const markStyle = {
  WebkitMaskImage: "url(/logo-for.png)",
  maskImage: "url(/logo-for.png)",
  WebkitMaskSize: "contain",
  maskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
} as const;

function Mark({ className = "" }: { className?: string }) {
  return <span aria-hidden style={markStyle} className={`block h-[18px] w-[37px] bg-current ${className}`} />;
}

const glass = "whitespace-nowrap rounded-full bg-night/60 text-on-night ring-1 ring-white/10 backdrop-blur-xl supports-[not(backdrop-filter:blur(1px))]:bg-night";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${instrument.variable} antialiased`}>
      <body className="flex min-h-full flex-col font-sans leading-relaxed">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>

        {/* Three floating glass pills: name, links, action. Readable over dark and paper alike. */}
        <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
          <div className="container-x flex items-center justify-between gap-3 pt-4">
            <Link href="/" aria-label={`${site.name} home`} className={`${glass} pointer-events-auto flex h-11 items-center gap-2.5 px-4`}>
              <Mark />
              <span className="text-[0.95rem] font-medium tracking-tight">{site.name}</span>
            </Link>

            <nav aria-label="Main" className={`${glass} pointer-events-auto hidden h-11 items-center gap-0.5 px-1.5 xl:flex`}>
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="rounded-full px-3.5 py-1.5 text-[0.95rem] text-on-night/75 transition-colors hover:bg-white/10 hover:text-on-night"
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="pointer-events-auto flex items-center gap-2">
              <a
                href={site.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-11 items-center whitespace-nowrap rounded-full bg-on-night px-5 ring-1 ring-ink/15 text-[0.95rem] font-medium text-night transition-colors hover:bg-white sm:inline-flex"
              >
                Join the community
              </a>
              {/* Mobile menu: native <details>, no client JS. */}
              <details className="group relative xl:hidden">
                <summary className={`${glass} grid size-11 cursor-pointer list-none place-items-center [&::-webkit-details-marker]:hidden`}>
                  <Menu className="size-5" />
                  <span className="sr-only">Menu</span>
                </summary>
                <nav aria-label="Mobile" className="absolute right-0 top-14 w-64 rounded-3xl bg-night/95 p-2 text-on-night ring-1 ring-white/10 backdrop-blur-xl">
                  {navLinks.map((l) => (
                    <Link key={l.href} href={l.href} className="block rounded-2xl px-4 py-3 text-base hover:bg-white/10">
                      {l.label}
                    </Link>
                  ))}
                  <a
                    href={site.links.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block rounded-2xl bg-on-night px-4 py-3 text-base font-medium text-night sm:hidden"
                  >
                    Join the community
                  </a>
                </nav>
              </details>
            </div>
          </div>
        </header>

        <main id="main" className="flex-1">
          {children}
        </main>

        <footer className="bg-night text-on-night">
          <div className="container-x grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr]">
            <div>
              <Link href="/" className="inline-flex items-center gap-3" aria-label={`${site.name} home`}>
                <Mark className="h-[22px] w-[45px]" />
                <span className="text-lg font-medium">{site.name}</span>
              </Link>
              <p className="mt-5 max-w-sm text-on-night/60">
                {site.tagline} A free community run by student volunteers in India, with members around the world.
              </p>
            </div>
            <div>
              <h2 className="text-sm text-on-night/50">Explore</h2>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-on-night/85 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm text-on-night/50">Follow</h2>
              <ul className="mt-4 space-y-2.5">
                {followLinks.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-on-night/85 transition-colors hover:text-white"
                    >
                      {l.label} <ArrowUpRight aria-hidden className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="container-x flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-sm text-on-night/50">
            {/* Static year: cacheComponents disallows new Date() in an uncached server component. */}
            <span>© 2026 {site.name}</span>
            <span className="flex gap-5">
              <Link href="/credits" className="hover:text-white">
                Image credits
              </Link>
              <span>Student-led, volunteer-run, online.</span>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
