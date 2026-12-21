import React, { useEffect, useState } from "react";
import styles from "./styles.module.scss";

export default function ContactForm() {
  const [activeTab, setActiveTab] = useState("partner");

  useEffect(() => {
    const updateTabFromURL = () => {
      const hash = window.location.hash;
      const params = new URLSearchParams(hash.split("?")[1]);
      const tabParam = params.get("tab");

      if (tabParam === "deal") {
        setActiveTab("deal");
      } else {
        setActiveTab("partner");
      }
    };

    updateTabFromURL();

    window.addEventListener("hashchange", updateTabFromURL);

    return () => {
      window.removeEventListener("hashchange", updateTabFromURL);
    };
  }, []);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "//js.hsforms.net/forms/embed/v2.js";
    document.body.appendChild(script);

    script.addEventListener("load", () => {
      if (window.hbspt) {
        const target = document.querySelector("#hubspotForm");
        if (target) target.innerHTML = "";

        window.hbspt.forms.create({
          region: "na1",
          portalId: "8738733",
          formId:
            activeTab === "partner"
              ? "43cd579f-e01c-4adf-a5b0-234d0924037e"
              : "6f40eea0-cc2f-444a-96b6-0446a740f50d",
          target: "#hubspotForm",
          onFormReady: ($form) => {
            const formEl =
              $form?.[0] || document.querySelector("#hubspotForm form");

            if (!formEl) return;

            formEl.querySelectorAll("label").forEach((label) => {
              label.style.setProperty("color", "#b9c8de", "important");
            });

            formEl.querySelectorAll("label span").forEach((span) => {
              span.style.setProperty("color", "#b9c8de", "important");
            });

            formEl.querySelectorAll(".hs-form-required").forEach((required) => {
              required.style.setProperty("color", "#ff6b6b", "important");
            });
          },
        });
      }
    });

    return () => {
      document.body.removeChild(script);
    };
  }, [activeTab]);

  return (
    <section
      className="tw-bg-[#111111] tw-px-6 tw-py-12 md:tw-py-16 lg:tw-py-20"
      id="request-form"
    >
      <div className="tw-mx-auto tw-max-w-[1320px]">
        <div className="tw-mx-auto tw-max-w-4xl tw-rounded-[1.875rem] tw-border tw-border-white/10 tw-bg-[#1a1a1a] tw-p-8 md:tw-p-12">
          <div>
            <div className="tw-mb-8 tw-inline-flex tw-flex-wrap tw-gap-2 tw-rounded-full tw-border tw-border-white/10 tw-bg-white/5 tw-p-2">
              <button
                className={`tw-min-h-[42px] tw-cursor-pointer tw-rounded-full tw-border-0 tw-px-5 tw-font-['Inter'] tw-text-sm tw-font-semibold tw-transition ${
                  activeTab === "partner"
                    ? "tw-bg-white tw-text-[#111111]"
                    : "tw-bg-transparent tw-text-[#B9C8DE] hover:tw-text-white"
                }`}
                onClick={() => {
                  setActiveTab("partner");
                  window.history.replaceState(
                    null,
                    "",
                    "#request-form?tab=partner",
                  );
                }}
              >
                Become a Partner
              </button>
              <button
                className={`tw-min-h-[42px] tw-cursor-pointer tw-rounded-full tw-border-0 tw-px-5 tw-font-['Inter'] tw-text-sm tw-font-semibold tw-transition ${
                  activeTab === "deal"
                    ? "tw-bg-white tw-text-[#111111]"
                    : "tw-bg-transparent tw-text-[#B9C8DE] hover:tw-text-white"
                }`}
                onClick={() => {
                  setActiveTab("deal");
                  window.history.replaceState(
                    null,
                    "",
                    "#request-form?tab=deal",
                  );
                }}
              >
                Register a Deal
              </button>
            </div>
            <h2 className="tw-m-0 tw-font-['Plus_Jakarta_Sans'] tw-text-3xl tw-font-semibold tw-leading-[130%] tw-tracking-[-0.03em] tw-text-[#DDEBF2] md:tw-text-5xl">
              {activeTab === "partner"
                ? "Become a Weaviate Partner"
                : "Register a Deal"}
            </h2>
            <p className="tw-mb-0 tw-mt-6 tw-font-['Inter'] tw-text-lg tw-leading-[160%] tw-text-[#B9C8DE]">
              {activeTab === "partner"
                ? "Interested in learning more about the Weaviate Partner Program? Fill out the form below to connect with us."
                : "Register your deal with us by filling out the form below to get started."}
            </p>
            <div id="hubspotForm" className={`${styles.hubspotForm} tw-mt-8`}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
