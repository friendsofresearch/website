import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pb-24 pt-40 text-center">
      <div className="mx-auto max-w-xl px-4">
        <p className="font-display text-sm font-bold uppercase tracking-wider text-brand">404</p>
        <h1 className="heading mt-2 text-3xl">This page doesn&apos;t exist.</h1>
        <p className="mt-3 text-lg text-muted">The link may be old or mistyped.</p>
        <Link className="btn mt-7" href="/">
          Back to home
        </Link>
      </div>
    </section>
  );
}
