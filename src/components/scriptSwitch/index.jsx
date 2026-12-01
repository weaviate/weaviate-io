import React, { useEffect } from "react";
import { watchConsent } from "@site/src/utils/consent";

const CustomScriptLoader = () => {
  useEffect(() => {
    const loadScript = (src) => {
      document
        .querySelectorAll('img[referrerPolicy="no-referrer-when-downgrade"]')
        .forEach((el) => el.remove());

      const script = document.createElement("img");
      script.src = src;
      script.alt = "";
      script.referrerPolicy = "no-referrer-when-downgrade";
      script.style = "display: none;";
      document.body.appendChild(script);
    };

    const getScriptForPath = (pathname) => {
      const scriptsMap = {
        "/developers/":
          "https://pixel.weaviate.cloud/a.png?x-pxid=2758e82f-6546-4356-a8bd-5b5c16368efb",
        "/pricing":
          "https://pixel.weaviate.cloud/a.png?x-pxid=5c79460c-47af-4477-a1d9-3624dcce35d3",
      };

      const defaultScript =
        "https://pixel.weaviate.cloud/a.png?x-pxid=a41b0758-a3a9-4874-a880-8b5d5a363d40";

      // Check for a direct match or base path match (for handling subpages)
      for (const [basePath, script] of Object.entries(scriptsMap)) {
        if (pathname === basePath || pathname.startsWith(basePath)) {
          return script;
        }
      }

      return defaultScript;
    };

    const currentPath = window.location.pathname;
    const scriptToLoad = getScriptForPath(currentPath);

    // Only fire the Scarf pixel once the visitor has accepted 'statistics'.
    let loaded = false;
    return watchConsent("statistics", (allowed) => {
      if (allowed && !loaded) {
        loaded = true;
        loadScript(scriptToLoad);
      }
    });
  }, []);

  return null;
};

export default CustomScriptLoader;
