import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Montserrat, Open_Sans } from "next/font/google";
import { ArrowUpRight, Menu } from "lucide-react";
import site from "@/data/site.json";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfcfe" },
    { media: "(prefers-color-scheme: dark)", color: "#080e19" },
  ],
};

// Prefixed with "/" so links also work from /calendar and the 404 page.
const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#platform", label: "Platform" },
  { href: "/#cohorts", label: "Cohorts" },
  { href: "/#sessions", label: "Sessions" },
  { href: "/calendar", label: "Calendar" },
  { href: "/#team", label: "Team" },
  { href: "/#faq", label: "FAQ" },
];

const followLinks = [
  { href: site.links.whatsapp, label: "WhatsApp community" },
  { href: site.links.linkedin, label: "LinkedIn" },
  { href: site.links.instagram, label: "Instagram" },
  { href: site.links.email, label: "Email" },
].filter((l) => l.href);

// The FOR letters as a CSS mask, so the mark takes the current theme colour (no blue box).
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

function Brand() {
  return (
    <Link href="/" aria-label={`${site.name} home`} className="group flex items-center gap-3 font-display text-fg">
      <span aria-hidden style={markStyle} className="block h-[22px] w-[45px] bg-brand-ink transition-colors group-hover:bg-fg" />
      <span aria-hidden className="h-6 w-px bg-line" />
      <span className="text-[0.95rem] font-bold leading-none tracking-tight">{site.name}</span>
    </Link>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${montserrat.variable} ${openSans.variable} antialiased`}>
      <body className="flex min-h-full flex-col font-sans leading-relaxed">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>

        {/* Full-width glass bar, fixed over the page so the hero runs underneath it (no seam). */}
        <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-bg/70 backdrop-blur-xl supports-[not(backdrop-filter:blur(1px))]:bg-bg">
          <div className="container-x flex h-16 items-center justify-between gap-6">
            <Brand />
            <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-[0.85rem] font-semibold text-muted transition-colors hover:text-fg"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a
                href={site.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn hidden px-4 py-2 text-[0.82rem] shadow-none sm:inline-flex"
              >
                Join the community
              </a>
              {/* Mobile menu: native <details>, no client JS. */}
              <details className="group relative lg:hidden">
                <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-line text-fg [&::-webkit-details-marker]:hidden">
                  <Menu className="size-5" />
                  <span className="sr-only">Menu</span>
                </summary>
                <nav
                  aria-label="Mobile"
                  className="absolute right-0 top-14 w-56 rounded-[1.25rem] border border-line bg-card p-2 shadow-[0_20px_50px_-20px_rgb(var(--shadow)/0.5)]"
                >
                  {navLinks.map((l) => (
                    <Link key={l.href} href={l.href} className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-fg hover:bg-surface">
                      {l.label}
                    </Link>
                  ))}
                  <a
                    href={site.links.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white sm:hidden"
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

        <footer className="mt-24 border-t border-line">
          <div className="container-x grid gap-12 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <Brand />
              <p className="mt-5 max-w-sm text-sm text-muted">
                {site.tagline} An open community run by student volunteers across India, built by students, for students.
              </p>
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-fg">Explore</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-muted transition-colors hover:text-brand-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-fg">Follow</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {followLinks.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-muted transition-colors hover:text-brand-ink"
                    >
                      {l.label} <ArrowUpRight className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="container-x flex flex-wrap justify-between gap-3 border-t border-line py-6 text-xs text-muted">
            {/* Static year: cacheComponents disallows new Date() in an uncached server component. */}
            <span>© 2026 {site.name}</span>
            <span className="flex gap-4">
              <Link href="/credits" className="hover:text-brand-ink">
                Image credits
              </Link>
              <span>Student-led, volunteer-run, online.</span>
            </span>
          </div>
        </footer>

        {/* Film-grain overlay: fixed, non-interactive, very subtle. Gives flat colour fields some material depth. */}
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-50" />
      </body>
    </html>
  );
}
