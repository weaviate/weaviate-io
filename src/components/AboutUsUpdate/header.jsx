import Link from "@docusaurus/Link";
import React from "react";
import styles from "./styles.module.scss";
import { LinkButton, ButtonContainer } from "/src/theme/Buttons";

export default function AboutUsHeader() {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.box}>
          <h1>
            We create open source,
            <br />
            AI-first infrastructure.
          </h1>
          <div className={styles.headerBox}>
            <p className="text-center">
              We believe that the next wave of software infrastructure is
              AI-first and that a strong open-source community is a basis for
              creating
              <br></br>
              high-quality software.
            </p>
          </div>
        </div>

        <div className={styles.buttons}>
          <a className={styles.buttonGradient} href="#meet_the_team">
            Meet the team
          </a>
          <a className={styles.buttonOutline} href="#our_company_values">
            How we work
          </a>
        </div>
      </div>
      <div className={styles.bottomBar}>
        <div className={styles.innerBar}>
          <div className={styles.barText}>
            1,000,000,000+<br></br>
            <span>Downloads</span>
          </div>
          <div className={styles.barText}>
            17,000+<br></br>
            <span>GitHub stars</span>
          </div>
          <div className={styles.barText}>
            90+<br></br>
            <span>Employees</span>
          </div>
          <div className={styles.barText}>
            4,000+<br></br>
            <span>Community members</span>
          </div>
        </div>
      </div>
    </header>
  );
}
