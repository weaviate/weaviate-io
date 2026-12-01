import { useEffect } from 'react';
import { watchConsent } from '@site/src/utils/consent';

const HubSpotTracking = () => {
  useEffect(() => {
    let script = null;

    // Only load HubSpot once the visitor has accepted 'marketing' in Cookiebot.
    const unwatch = watchConsent('marketing', (allowed) => {
      if (!allowed || script || document.getElementById('hs-script-loader')) return;
      script = document.createElement('script');
      script.src = '//js.hs-scripts.com/8738733.js';
      script.async = true;
      script.defer = true;
      script.id = 'hs-script-loader';
      document.body.appendChild(script);
    });

    return () => {
      unwatch();
      if (script && script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return null;
};

export default HubSpotTracking;
