import React from "react";
import ConsentIframe from "@site/src/components/ConsentIframe";

export default function Integration() {
  return (
    <section className="tw-bg-[#111111] tw-px-6 tw-py-12 md:tw-py-16 lg:tw-py-20">
      <div className="tw-mx-auto tw-max-w-[1320px]">
        <h2 className="tw-mb-10 tw-font-['Plus_Jakarta_Sans'] tw-text-3xl tw-font-semibold tw-leading-[130%] tw-tracking-[-0.03em] tw-text-[#DDEBF2] md:tw-text-5xl">
          Weaviate and Google Cloud integrations
        </h2>
        <div className="tw-grid tw-items-start tw-gap-8 lg:tw-grid-cols-2 lg:tw-gap-12">
          <div className="tw-space-y-6 tw-font-['Inter'] tw-text-lg tw-leading-[160%] tw-text-[#B9C8DE]">
            <p className="tw-m-0">
              Whether you’re part of a traditional enterprise with an on-prem
              data footprint or a digital native, Weaviate can meet you where
              you are in your cloud journey.
            </p>
            <p className="tw-m-0">
              Build scalable enterprise infrastructure for Weaviate using
              Google Cloud’s Virtual Machines (VMs), enabling horizontal
              scaling and High Availability (HA) for databases. Load data into
              Weaviate from any one of Google’s managed databases or cloud
              storage services, keeping your data contained within your Virtual
              Private Cloud (VPC).
            </p>
            <p className="tw-m-0">
              Take advantage of Google’s generative AI stack with Weaviate to
              build next-generation AI applications.
            </p>
          </div>
          <div className="tw-flex tw-aspect-video tw-w-full tw-items-center tw-justify-center tw-overflow-hidden tw-rounded-[2rem] tw-border tw-border-white/10 tw-bg-[#1a1a1a]">
            {/* YouTube sets cookies as soon as the frame loads, so the frame is
                only rendered after the visitor allows marketing cookies. */}
            <ConsentIframe
              category="marketing"
              placeholder="Allow marketing cookies to watch this video"
              width="560"
              height="315"
              src="https://www.youtube-nocookie.com/embed/B0QY9nMiRiM"
              title="YouTube video player"
              frameBorder="0"
              className="tw-flex tw-h-full tw-w-full tw-items-center tw-justify-center tw-border-0 tw-text-center"
              style={{ height: "100%" }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
