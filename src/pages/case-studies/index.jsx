import React, { useState, useEffect } from 'react';
import Layout from '@theme/Layout';
import StudyHeader from '/src/components/CaseStudies/Header';
import Main from '/src/components/CaseStudies/Main';
import MainSection from '/src/components/CaseStudies/MainSection';
import styles from '/src/components/CaseStudies/MainSection/styles.module.scss';
import ThemeSwitch from '/src/components/ThemeSwitch';

export default function CaseStudyPage() {
  return (
    <div className={`custom-page noBG ${styles.page}`}>
      <Layout
        title="Case Studies"
        description="Read how companies are using Weaviate to build AI-powered applications."
      >
        <StudyHeader />
        <MainSection />
      </Layout>
      <ThemeSwitch />
    </div>
  );
}
