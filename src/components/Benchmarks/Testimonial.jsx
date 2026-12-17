import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { BODY, HEADING, WEAVIATE } from "./tokens";

const IMG = "/img/site/benchmarks";

export default function Testimonial({ testimonial, blogUrl }) {
  const imageSrc = useBaseUrl(`${IMG}/${testimonial.image}`);
  const normalizedBlogUrl = typeof blogUrl === "string" ? blogUrl.trim() : "";
  const hasBlogUrl = Boolean(normalizedBlogUrl) && !/^[A-Z0-9_]+$/.test(normalizedBlogUrl);
  return (
    <figure className="tw-m-0 tw-grid tw-gap-5 tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-6 md:tw-grid-cols-[auto_1fr] md:tw-items-center md:tw-gap-7 md:tw-p-8">
      {testimonial.imageAvailable ? (
        <img src={imageSrc} alt={testimonial.name} width="80" height="80" className="tw-h-20 tw-w-20 tw-rounded-full tw-object-cover" />
      ) : (
        <div
          role="img"
          aria-label={`Photo placeholder for ${testimonial.name}`}
          className="tw-flex tw-h-20 tw-w-20 tw-items-center tw-justify-center tw-rounded-full tw-border tw-border-white/20 tw-font-mono tw-text-center tw-text-[9px] tw-text-[#A5AFBF]"
        >
          {testimonial.image}
        </div>
      )}
      <div>
        <blockquote className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-lg tw-leading-relaxed" style={{ color: HEADING }}>
          “{testimonial.quote}”
        </blockquote>
        <figcaption className="tw-mt-4">
          <p className="!tw-m-0 tw-font-['Inter'] tw-font-semibold" style={{ color: HEADING }}>{testimonial.name}</p>
          <p className="!tw-mb-0 !tw-mt-1 tw-font-['Inter'] tw-text-sm" style={{ color: BODY }}>{testimonial.role}</p>
          {hasBlogUrl ? (
            <a
              href={normalizedBlogUrl}
              className="tw-mt-4 tw-inline-block tw-font-['Inter'] tw-text-sm tw-font-semibold tw-underline-offset-4 focus-visible:tw-outline focus-visible:tw-outline-2 focus-visible:tw-outline-offset-4"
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
