import Link from "next/link";

// Section switcher, shared by every opportunities page. Scrolls sideways on phones.
export function SectionTabs({
  sections,
  current,
}: {
  sections: { slug: string; title: string; count: number }[];
  current?: string;
}) {
  const tabs = [{ slug: "", title: "Overview", count: 0 }, ...sections, { slug: "method", title: "How this was checked", count: 0 }];
  return (
    <nav aria-label="Opportunity sections" className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden">
      <ul className="flex w-max gap-2">
        {tabs.map((t) => {
          const on = (current ?? "") === t.slug;
          return (
            <li key={t.slug || "overview"}>
              <Link
                href={t.slug ? `/opportunities/${t.slug}` : "/opportunities"}
                aria-current={on ? "page" : undefined}
                className={`inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[0.95rem] transition-colors ${
                  on ? "bg-ink text-paper" : "bg-card text-ink ring-1 ring-ink/15 hover:ring-ink/40"
                }`}
              >
                {t.title}
                {t.count > 0 && <span className={on ? "text-paper/60" : "text-muted"}>{t.count}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
