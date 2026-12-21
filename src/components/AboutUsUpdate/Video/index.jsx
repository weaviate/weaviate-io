import React from 'react';
import styles from './styles.module.scss';
import ConsentIframe from '@site/src/components/ConsentIframe';

export default function Video() {
  return (
    <div className={styles.bgColor}>
      <div className="container">
        <div className={styles.header}>
          <h2>Our Company</h2>
          <p>
            Check out our video to learn more about Weaviate and our mission
            through the fantastic work we do for our customers, partners, and
            people.
          </p>
        </div>
        <div className={styles.techContainer}>
          <br></br>

          {/* YouTube sets cookies as soon as the frame loads, so the frame is
              only rendered after the visitor allows marketing cookies. */}
          <ConsentIframe
            category="marketing"
            placeholder="Allow marketing cookies to watch this video"
            width="720"
            height="400"
            src="https://www.youtube-nocookie.com/embed/NObCyVszHdo"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; controls"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
