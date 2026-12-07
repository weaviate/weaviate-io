import React from 'react';
import { useConsent, openConsentSettings } from '@site/src/utils/consent';

// Drop-in replacement for <iframe> that only loads the third-party frame once
// the visitor has accepted the given Cookiebot category. Until then it renders
// a button, in the iframe's place, that opens the cookie settings.
export default function ConsentIframe({
  category = 'preferences',
  placeholder = 'Allow preference cookies to load this content',
  ...iframeProps
}) {
  const allowed = useConsent(category);

  if (allowed) {
    return <iframe {...iframeProps}></iframe>;
  }

  const { className, style, height } = iframeProps;
  return (
    <button
      type="button"
      onClick={openConsentSettings}
      className={className}
      style={{
        ...style,
        height: (style && style.height) || (height ? `${height}px` : undefined),
        minHeight: '52px',
        width: '100%',
        padding: '0 12px',
        border: 0,
        background: 'transparent',
        color: 'inherit',
        font: 'inherit',
        fontSize: '13px',
        textAlign: 'left',
        textDecoration: 'underline',
        cursor: 'pointer',
      }}
    >
      {placeholder}
    </button>
  );
}
