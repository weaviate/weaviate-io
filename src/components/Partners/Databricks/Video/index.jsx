import Link from '@docusaurus/Link';
import React from 'react';

import styles from './styles.module.scss';
import ConsentIframe from '@site/src/components/ConsentIframe';

export default function Video() {
  return (
    <div className={styles.bgColor}>
      <div className="container">
        <div className={styles.header}>
          <h2>Weaviate Powered by AWS Bedrock</h2>
          <p>
            Using Amazon Bedrock, customers can harness large language models
            and build AI capabilities<br></br> within the Amazon Web Services
            (AWS) environment, allowing them to create innovative<br></br>{' '}
            semantic search and generative AI functionalities. In this video,
            you’ll hear how Weaviate is growing<br></br> fast using AWS, as well
            as how the company plans to expand its platform and deliver greater
            <br></br>
            security to customers in the cloud.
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
            src="https://www.youtube-nocookie.com/embed/hlWJuv1bLJM"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
