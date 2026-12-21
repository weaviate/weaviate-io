import React from 'react';
import Giscus from "@giscus/react";
import { useColorMode } from '@docusaurus/theme-common';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import { useBlogPost } from '@docusaurus/plugin-content-blog/client';
import { useLocation } from 'react-router-dom';
import { useConsent, openConsentSettings } from '@site/src/utils/consent';

const GiscusParams = {
  repo: "weaviate/weaviate-io",
  repoId: "R_kgDOG2Daiw",
  category: "Docs/blog comments",
  categoryId: "DIC_kwDOG2Dai84CVAeq",
  mapping: "specific",
  strict: "0",
  reactionsEnabled: "1",
  emitMetadata: "0",
  inputPosition: "bottom",
  lang: "en",
  crossorigin: "anonymous",
  loading: "eager",
};

// Giscus loads an iframe from giscus.app, so it waits for the visitor's
// 'preferences' consent in Cookiebot.
function ConsentedGiscus(props) {
  const allowed = useConsent('preferences');

  if (!allowed) {
    return (
      <p>
        Comments are loaded from GitHub Discussions via giscus.{' '}
        <button
          type="button"
          onClick={openConsentSettings}
          style={{
            padding: 0,
            border: 0,
            background: 'none',
            color: 'inherit',
            font: 'inherit',
            textDecoration: 'underline',
            cursor: 'pointer',
          }}
        >
          Allow preference cookies
        </button>{' '}
        to show them.
      </p>
    );
  }

  return <Giscus {...GiscusParams} {...props} />;
}

export function GiscusDocComment() {
  const { colorMode } = useColorMode();
  const { frontMatter } = useDoc();
  const location = useLocation();
  // Extract the path from the location, because frontmatter.slug might not be defined.
  // The path is used to disambiguate between pages with the same title (e.g. 'Modules').
  const path = location.pathname.replace('https://docs.weaviate.io/weaviate', '');

  return (
    <ConsentedGiscus
      term={`Doc comment on ${frontMatter.title} (${path})`}
      theme={colorMode}
    />
  );
}

export function GiscusBlogPostComment() {
  const { colorMode } = useColorMode();
  const { frontMatter } = useBlogPost();

  return (
    <ConsentedGiscus
      term={'Blog comment on ' + frontMatter.title}
      theme={colorMode}
    />
  );
}
