import Link from "@docusaurus/Link";
import { React, useState, useEffect } from "react";
import styles from "./styles.module.scss";
import { LinkButton, ButtonContainer } from "/src/theme/Buttons";
import logoStyles from "/src/components/HomeV2/Header/stylesTwoLine.module.scss";

const hpLogos = [
  "answear_logo.svg",
  "akamai-logo.svg",
  "alexi-logo.svg",
  "booking-logo.svg",
  "bosch-logo.svg",
  "build_logo_Kapa_AI.svg",
  "build_logo_point72.svg",
  "build-ltk-logo.svg",
  "build-trc-logo.svg",
  "bumble_logo.svg",
  "deel-logo.svg",
  "cisco.svg",
  "deacero-logo.svg",
  "factset.svg",
  "finster-logo.svg",
  "givingcompass-logo.svg",
  "globo-logo.png",
  "gloo-logo.svg",
  "HPE_logo.svg",
  "intuit-logo.svg",
  "inveniam-logo.svg",
  "loti-white.svg",
  "MBH-bank-logo.svg",
  "mednet-logo.svg",
  "MTG-logo.svg",
  "netapp.svg",
  "oliver-logo.svg",
  "Patronus-Logo.svg",
  "Perceptyx-logo.svg",
  "predori-logo.svg",
  "prm_logo.svg",
  "saga_legal.svg",
  "scribd.svg",
  "stack.svg",
  "thales-logo.svg",
  "yabble-logo.svg",
  "wearmedicine_logo.svg",
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function StudyHeader() {
  const midInit = Math.ceil(hpLogos.length / 2);
  const [logosTop, setLogosTop] = useState(hpLogos.slice(0, midInit));
  const [logosBottom, setLogosBottom] = useState(hpLogos.slice(midInit));

  useEffect(() => {
    const shuffled = shuffle(hpLogos);
    const mid = Math.ceil(shuffled.length / 2);
    setLogosTop(shuffled.slice(0, mid));
    setLogosBottom(shuffled.slice(mid));
  }, []);

  return (
    <header className={styles.headerSecurity}>
      <div className="container">
        <div className={styles.box}>
          <div className={styles.left}>
            <span>Case Study</span>
            <h1>
              How Booking.com selected Weaviate as its vector database standard
            </h1>
            <div className={styles.headerBox}>
              <div className={styles.buttons}>
                <Link
                  to="/case-studies/booking"
                  className={styles.buttonDark}
                >
                  Read the case study
                </Link>
                <Link to="/contact" className={styles.buttonLight}>
                  Contact sales
                </Link>
              </div>
            </div>
          </div>
          <div className={styles.right}>
            <div
              className={styles.image}
              role="img"
              aria-label="A natural-language search connects to three stays, with the closest match highlighted."
            >
              <img
                className={styles.bookingLogo}
                src="/img/site/2026/Booking-com_Logo.svg"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
      <div className={styles.bottomBar}>
        <div
          className={`${logoStyles.logoWrapper} ${logoStyles.logoWrapperOffset}`}
        >
          {[...logosBottom, ...logosBottom, ...logosBottom].map((file, i) => (
            <div
              key={`line2-${i}`}
              className={`${logoStyles.logo} ${styles.carouselLogo}`}
              style={{ backgroundImage: `url('/img/site/HP-logos/${file}')` }}
              aria-label={file}
              role="img"
            />
          ))}
        </div>
      </div>
    </header>
  );
}
