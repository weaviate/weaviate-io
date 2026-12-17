import React, { useEffect, useState } from "react";

export default function SectionNav({ items }) {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const targets = items.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (!("IntersectionObserver" in window) || targets.length === 0) return undefined;
    const intersecting = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) intersecting.add(entry.target);
          else intersecting.delete(entry.target);
        });
        const visible = [...intersecting].sort(
          (a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top,
        );
        setActiveId(visible[0]?.id ?? null);
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [items]);

  function handleClick(event, id) {
    const target = document.getElementById(id);
    if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  }

  return (
    <nav
      aria-label="Benchmark sections"
      className="tw-sticky tw-z-10 tw-border-b tw-border-white/10 tw-bg-[#111111]"
      style={{ top: "var(--ifm-navbar-height)" }}
    >
      <div className="container tw-overflow-x-auto">
        <ul className="!tw-m-0 tw-flex tw-min-w-max tw-list-none tw-gap-7 !tw-p-0">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(event) => handleClick(event, item.id)}
                aria-current={activeId === item.id ? "location" : undefined}
                className={`tw-inline-flex tw-min-h-14 tw-items-center tw-border-b-[3px] tw-py-3 tw-font-['Inter'] tw-text-sm tw-font-medium tw-no-underline tw-underline-offset-4 focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-2 ${activeId === item.id ? "tw-border-[#5DE897] tw-text-[#DDEBF2]" : "tw-border-transparent tw-text-[#B9C8DE] hover:tw-text-[#DDEBF2]"}`}
              >
                {item.navLabel}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
