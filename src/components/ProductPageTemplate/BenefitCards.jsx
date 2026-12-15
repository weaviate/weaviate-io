import React from "react";

export const defaultBenefitCards = [
  {
    title: "Build personalization and continuity",
    description: "Remember preferences and decisions across sessions.",
    icon: "/img/site/2026/build.svg",
    glow: "rgba(0, 254, 107, 0.16)",
  },
  {
    title: "Extract facts and resolve inconsistencies",
    description:
      "Turn interaction data into memories that automatically deduplicate, reconcile, and consolidate.",
    icon: "/img/site/2026/extract.svg",
    glow: "rgba(122, 145, 255, 0.18)",
  },
  {
    title: "Shrink context windows",
    description:
      "Send relevant and structured memories instead of raw conversations and events.",
    icon: "/img/site/2026/shrink.svg",
    glow: "rgba(104, 255, 168, 0.15)",
  },
  {
    title: "Share memory across agents",
    description:
      "Orchestrate multi-agent systems with shared, persistent, and scoped memories.",
    icon: "/img/site/2026/share.svg",
    glow: "rgba(0, 183, 226, 0.16)",
  },
];

export default function BenefitCards({
  cards = defaultBenefitCards,
  heading,
  intro,
  cardGridClassName = "md:tw-grid-cols-2 xl:tw-grid-cols-4",
}) {
  return (
    <section className="tw-bg-[#111111] tw-px-6 tw-py-12 md:tw-py-16 lg:tw-py-20">
      <div className="tw-mx-auto tw-max-w-[1320px]">
        {(heading || intro) && (
          <div className="tw-mb-14 tw-max-w-4xl">
            {heading && (
              <h2 className="tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-3xl tw-font-semibold tw-leading-[130%] tw-tracking-[-0.03em] tw-text-[#DDEBF2] md:tw-text-5xl">
                {heading}
              </h2>
            )}
            {intro && (
              <p className="tw-m-0 tw-mt-6 tw-max-w-3xl tw-font-['Inter'] tw-text-lg tw-leading-[160%] tw-text-[#B9C8DE]">
                {intro}
              </p>
            )}
          </div>
        )}
        <div
          className={`tw-grid tw-auto-rows-fr tw-gap-6 ${cardGridClassName}`}
        >
          {cards.map((card) => (
            <article
              key={card.title}
              className="tw-group tw-relative tw-flex tw-h-full tw-flex-col tw-overflow-hidden tw-rounded-[2rem] tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-6 tw-transition-all tw-duration-300 md:tw-p-10 md:hover:tw--translate-y-1"
            >
              <div
                className="tw-pointer-events-none tw-absolute tw-inset-0 tw-opacity-0 tw-transition-opacity tw-duration-300 md:group-hover:tw-opacity-100"
                style={{
                  background: `radial-gradient(circle at top left, ${card.glow} 0%, rgba(255,255,255,0.035) 34%, rgba(255,255,255,0) 70%)`,
                }}
                aria-hidden="true"
              />

              <div className="tw-relative tw-flex tw-h-full tw-flex-col">
                {card.iconPanel ? (
                  <div className="tw-mb-8 tw-flex tw-h-[160px] tw-items-center tw-justify-start tw-rounded-2xl tw-border tw-border-white/5 tw-bg-[linear-gradient(145deg,rgba(32,52,60,0.9),rgba(16,20,28,0.95))] tw-p-6">
                    <img
                      src={card.icon}
                      alt=""
                      aria-hidden="true"
                      className={`tw-h-[120px] tw-w-auto tw-max-w-full tw-object-contain ${
                        card.iconClassName ?? ""
                      }`}
                    />
                  </div>
                ) : (
                  <div className="tw-mb-6 tw-flex tw-h-[62px] tw-w-[62px] tw-items-center tw-justify-center tw-transition-transform tw-duration-300 md:group-hover:tw-scale-105">
                    <img
                      src={card.icon}
                      alt=""
                      aria-hidden="true"
                      className="tw-h-full tw-w-full tw-object-contain"
                    />
                  </div>
                )}

                <h3 className="tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-[1.4rem] tw-font-semibold tw-leading-[130%] tw-tracking-[-0.03em] tw-text-[#DDEBF2]">
                  {card.title}
                </h3>

                <p className="tw-m-0 tw-mt-6 tw-font-['Inter'] tw-text-lg tw-leading-[160%] tw-text-[#B9C8DE]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
