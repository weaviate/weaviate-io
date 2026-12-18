import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { BODY, HEADING, WEAVIATE } from "./tokens";

const IMG = "/img/site/2026";
const CARD_BORDER = "rgba(165,175,191,0.22)"; // same outline as the workload matrix card
const PHOTO =
  "tw-h-24 tw-w-24 tw-shrink-0 tw-rounded-full md:tw-h-28 md:tw-w-28";

// Ignore empty values and unfilled placeholders such as "BLOG_URL".
function cleanUrl(url) {
  const value = typeof url === "string" ? url.trim() : "";
  return value && !/^[A-Z0-9_]+$/.test(value) ? value : "";
}

function Photo({ testimonial }) {
  const src = useBaseUrl(`${IMG}/${testimonial.image}`);
  if (testimonial.imageAvailable) {
    return (
      <img
        src={src}
        alt={testimonial.name}
        width="112"
        height="112"
        className={`${PHOTO} tw-object-cover`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`Photo placeholder for ${testimonial.name}`}
      className={`${PHOTO} tw-flex tw-items-center tw-justify-center tw-border tw-border-white/20 tw-text-center tw-font-mono tw-text-[9px] tw-text-[#A5AFBF]`}
    >
      {testimonial.image}
    </div>
  );
}

export default function Testimonial({ testimonial, blogUrl }) {
  const href = cleanUrl(blogUrl);

  return (
    <figure
      className="!tw-m-0 tw-flex tw-flex-col tw-gap-6 tw-rounded-2xl tw-p-6 md:tw-flex-row md:tw-items-center md:tw-gap-8 md:tw-px-10 md:tw-py-8"
      style={{ border: `1px solid ${CARD_BORDER}` }}
    >
      <Photo testimonial={testimonial} />

      <div className="tw-min-w-0 tw-flex-1">
        {/* The opening quote mark hangs in the margin so both lines start flush. */}
        <blockquote
          className="!tw-m-0 !tw-border-0 !tw-p-0 tw-pl-[0.4em] -tw-indent-[0.4em] tw-font-['Plus_Jakarta_Sans'] tw-text-xl tw-font-normal tw-leading-snug md:tw-text-[22px]"
          style={{ color: HEADING }}
        >
          “{testimonial.quote}”
        </blockquote>

        <figcaption className="tw-mt-5 tw-flex tw-flex-col tw-gap-3 tw-pl-[0.4em] tw-font-['Inter'] tw-text-[15px] lg:tw-flex-row lg:tw-items-end lg:tw-justify-between lg:tw-gap-8">
          <div>
            <p className="!tw-m-0 tw-font-semibold" style={{ color: BODY }}>
              {testimonial.name}
            </p>
            <p className="!tw-m-0 !tw-mt-1" style={{ color: BODY }}>
              {testimonial.role}
            </p>
          </div>
          {href ? (
            <a
              href={href}
              className="tw-no-underline hover:tw-underline tw-underline-offset-4 focus-visible:tw-rounded-sm focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-4"
              style={{ color: WEAVIATE }}
            >
              {testimonial.linkLabel}
            </a>
          ) : null}
        </figcaption>
      </div>
    </figure>
  );
}
