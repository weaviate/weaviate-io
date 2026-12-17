import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { BODY, HEADING, WEAVIATE } from "./tokens";

const IMG = "/img/site/benchmarks";

function Placeholder({ name, className = "" }) {
  return (
    <div
      role="img"
      aria-label={`${name} placeholder`}
      className={`tw-flex tw-h-14 tw-w-14 tw-items-center tw-justify-center tw-rounded-lg tw-border tw-border-white/20 tw-font-mono tw-text-[9px] tw-text-[#A5AFBF] ${className}`}
    >
      {name}
    </div>
  );
}

export function Tile({ name, className = "", assetAvailable = false }) {
  const src = useBaseUrl(`${IMG}/${name}.svg`);
  return assetAvailable ? (
    <img src={src} alt="" aria-hidden="true" width="56" height="56" className={className} />
  ) : (
    <Placeholder name={name} className={className} />
  );
}

export default function StatCard({ stat, icon = false }) {
  return (
    <article className="tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-6">
      {icon ? <Tile name={stat.icon} className="tw-mb-5" assetAvailable={stat.iconAvailable} /> : null}
      <p
        className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-4xl tw-font-semibold tw-tabular-nums md:tw-text-5xl"
        style={{ color: WEAVIATE }}
      >
        {stat.value}
      </p>
      <p className="!tw-mb-0 !tw-mt-2 tw-font-['Inter'] tw-text-sm tw-leading-relaxed" style={{ color: BODY }}>
        {stat.label}
      </p>
      {stat.title ? (
        <>
          <div className="tw-my-5 tw-border-t tw-border-white/10" />
          <h3 className="!tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-lg tw-font-semibold" style={{ color: HEADING }}>
            {stat.title}
          </h3>
          <p className="!tw-mb-0 !tw-mt-2 tw-font-['Inter'] tw-text-sm tw-leading-relaxed" style={{ color: BODY }}>
            {stat.subtitle}
          </p>
        </>
      ) : (
        <p className="!tw-mb-0 !tw-mt-3 tw-font-['Inter'] tw-text-sm tw-font-semibold tw-leading-relaxed" style={{ color: HEADING }}>
          {stat.detail}
        </p>
      )}
    </article>
  );
}
