import React from "react";
import ConsentIframe from "@site/src/components/ConsentIframe";

export default function Video() {
  return (
    <section className="tw-bg-[#111111] tw-px-6 tw-py-12 md:tw-py-16 lg:tw-py-20">
      <div className="tw-mx-auto tw-max-w-[1320px]">
        <div className="tw-mb-8 tw-max-w-4xl">
          <h2 className="tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-3xl tw-font-semibold tw-leading-[130%] tw-tracking-[-0.03em] tw-text-[#DDEBF2] md:tw-text-5xl">
            Weaviate Powered by AWS Bedrock
          </h2>
          <p className="tw-mb-0 tw-mt-6 tw-font-['Inter'] tw-text-lg tw-leading-[160%] tw-text-[#B9C8DE]">
            Using Amazon Bedrock, customers can harness large language models
            and build AI capabilities within the Amazon Web Services (AWS)
            environment, allowing them to create innovative semantic search and
            generative AI functionalities. In this video, you’ll hear how
            Weaviate is growing fast using AWS, as well as how the company
            plans to expand its platform and deliver greater security to
            customers in the cloud.
          </p>
        </div>
        <div className="tw-w-full tw-max-w-4xl">
          <div className="tw-flex tw-aspect-video tw-w-full tw-items-center tw-justify-center tw-overflow-hidden tw-rounded-[2rem] tw-border tw-border-white/10 tw-bg-[#1a1a1a]">
            {/* YouTube sets cookies as soon as the frame loads, so the frame is
                only rendered after the visitor allows marketing cookies. */}
            <ConsentIframe
              category="marketing"
              placeholder="Allow marketing cookies to watch this video"
              width="720"
              height="400"
              src="https://www.youtube-nocookie.com/embed/hlWJuv1bLJM"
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
