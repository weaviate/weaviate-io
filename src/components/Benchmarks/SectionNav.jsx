import React from "react";

// Values read from the Figma frame.
const ACTIVE_TEXT = "tw-text-[#F4F7FA]";
const IDLE_TEXT = "tw-text-[#B9C8DE] hover:tw-text-[#F4F7FA]";
const DIVIDER = "rgba(165,175,191,0.35)"; // 1px rule under the tabs, container width only
const INDICATOR = "#5DE897"; // Weaviate green, 4px bar centred on the rule

const KEY_STEP = {
  ArrowRight: (i, n) => (i + 1) % n,
  ArrowLeft: (i, n) => (i - 1 + n) % n,
  Home: () => 0,
  End: (_, n) => n - 1,
};

export default function SectionNav({ items, activeId, onSelect }) {
  function handleKeyDown(event, index) {
    const step = KEY_STEP[event.key];
    if (!step) return;

    event.preventDefault();
    const nextItem = items[step(index, items.length)];
    event.currentTarget
      .closest('[role="tablist"]')
      ?.querySelector(`[data-tab-id="${nextItem.id}"]`)
      ?.focus();
    onSelect(nextItem.id);
  }

  return (
    <nav aria-label="Benchmark sections" className="tw-bg-[#111111]">
      {/* Bottom padding leaves room for the indicator, which hangs just below the rule. */}
      <div className="container tw-overflow-x-auto tw-pb-[3px]">
        <div
          role="tablist"
          aria-orientation="horizontal"
          className="tw-flex tw-w-max tw-min-w-full tw-gap-12"
          style={{ borderBottom: `1px solid ${DIVIDER}` }}
        >
          {items.map((item, index) => {
            const selected = activeId === item.id;
            return (
              <a
                key={item.id}
                id={`${item.id}-tab`}
                href={`#${item.id}`}
                role="tab"
                data-tab-id={item.id}
                aria-selected={selected}
                aria-controls={item.id}
                tabIndex={selected ? 0 : -1}
                onClick={(event) => {
                  event.preventDefault();
                  onSelect(item.id);
                }}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={[
                  "tw-relative tw-inline-flex tw-items-center tw-whitespace-nowrap tw-px-1 tw-pb-4 tw-pt-3",
                  "tw-font-['Plus_Jakarta_Sans'] tw-text-lg tw-leading-none !tw-no-underline tw-transition-colors",
                  "focus-visible:tw-rounded-sm focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-2 focus-visible:tw-outline-[#5DE897]",
                  selected
                    ? `tw-font-semibold ${ACTIVE_TEXT}`
                    : `tw-font-normal ${IDLE_TEXT}`,
                ].join(" ")}
              >
                {/* An invisible semibold copy reserves the bold width, so tabs don't shift when one becomes active. */}
                <span className="tw-grid">
                  <span className="tw-col-start-1 tw-row-start-1">
                    {item.navLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className="tw-invisible tw-col-start-1 tw-row-start-1 tw-font-semibold"
                  >
                    {item.navLabel}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="tw-pointer-events-none tw-absolute tw-inset-x-0 tw-bottom-[-2.5px] tw-h-1 tw-transition-opacity"
                  style={{
                    backgroundColor: INDICATOR,
                    opacity: selected ? 1 : 0,
                  }}
                />
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
