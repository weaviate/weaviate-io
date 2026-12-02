// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

require('dotenv').config();
const {themes} = require('prism-react-renderer');

// SUBDOMAIN_MIGRATION - to do: delete site.redirects.js
const siteRedirects = require('./site.redirects');
const path = require('path');
const fs = require('fs');

module.exports = async function createConfigAsync() {
  const math = (await import('remark-math')).default;
  const katex = (await import('rehype-katex')).default;

  /** @type {import('@docusaurus/types').Config} */
  const config = {
    title: 'Weaviate',
    tagline:
        'Weaviate empowers developers to deliver, scalable vector search-powered apps painlessly',
    url: 'https://weaviate.io',
    baseUrl: '/',
    trailingSlash: false,
    onBrokenLinks: 'warn',
    onBrokenAnchors: 'warn',
    favicon: 'img/favicon.ico',
    clientModules: [require.resolve('./src/components/UTM/capture.js')],


    // GitHub pages deployment config.
    // If you aren't using GitHub pages, you don't need these.
    organizationName: 'weaviate', // Usually your GitHub org/user name.
    projectName: 'weaviate-io', // Usually your repo name.
    customFields: {
        googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY,
        teamtailorApiKey: process.env.TEAMTAILOR_API_KEY
      },
    plugins: [

        require.resolve('./plugins/blog-search-index'),
        require.resolve('./plugins/blog-frontmatter-validation'),

         () => ({
    name: 'inject-pre-google',
    injectHtmlTags() {
      return {
        headTags: [
          {
            tagName: 'script',
            attributes: { 'data-cookieconsent': 'ignore' },
            innerHTML: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){ dataLayer.push(arguments); }
              gtag('consent', 'default', {
                ad_personalization: 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                analytics_storage: 'denied',
                functionality_storage: 'denied',
                personalization_storage: 'denied',
                security_storage: 'granted',
                wait_for_update: 500
              });
              gtag('set', 'ads_data_redaction', true);
              gtag('set', 'url_passthrough', false);
            `,
          },
          {
            tagName: 'script',
            attributes: {
              id: 'Cookiebot',
              src: 'https://consent.cookiebot.com/uc.js',
              'data-cbid': '4397b0f9-0b32-41f5-b24a-9370be245e85',
              'data-blockingmode': 'manual',
              type: 'text/javascript',
            },
          },
        ],
      };
    },
  }),
      

        // Google Tag Manager, loaded only after the visitor accepts 'statistics'
        // in Cookiebot. This replaces @docusaurus/plugin-google-tag-manager,
        // which injects the loader with no way to gate it. Tags inside the
        // container still need their own consent settings (ad_storage etc.).
        () => ({
            name: 'inject-gtm-after-consent',
            injectHtmlTags() {
                const containerId = process.env.GOOGLE_CONTAINER_ID;
                if (!containerId) {
                    return {};
                }
                return {
                    headTags: [
                        {
                            tagName: 'script',
                            attributes: {
                                type: 'text/plain',
                                'data-cookieconsent': 'statistics',
                            },
                            innerHTML: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(containerId)});`,
                        },
                    ],
                };
            },
        }),

        'docusaurus-plugin-sass',

        [
            '@docusaurus/plugin-client-redirects',
            siteRedirects
        ],

        // Playbook configuration
        [
            '@docusaurus/plugin-content-blog',
            {
                blogTitle: 'Playbook',
                blogDescription: 'Learn how we run Weaviate as a Company',
                blogSidebarCount: 0,
                postsPerPage: 6,
                blogSidebarTitle: 'Weaviate Playbook',

                id: 'playbook-blog',
                routeBasePath: '/company/playbook',
                // path to data on filesystem relative to site dir.
                path: 'playbook',
                authorsMapPath: '../authors.yml',
                showReadingTime: true,
                onUntruncatedBlogPosts: 'ignore',
            },
        ],
        // Paper Reviews configuration
        [
            '@docusaurus/plugin-content-blog',
            {
                blogTitle: 'Paper Reviews',
                blogDescription: 'Explore research papers and documentation supporting Weaviate.',
                blogSidebarCount: 0,
                postsPerPage: 6,
                blogSidebarTitle: 'Weaviate Paper Reviews',

                id: 'papers-blog',
                routeBasePath: '/papers',
                // path to data on filesystem relative to site dir.
                path: 'papers',
                authorsMapPath: '../authors.yml',
                showReadingTime: true,
                onUntruncatedBlogPosts: 'ignore',
               
            },
        ],
         // iOS Apps and Vector Databases configuration
         [
            '@docusaurus/plugin-content-blog',
            {
                blogTitle: 'Apple Ecosystem Apps',
                blogDescription: 'iOS Apps and Vector Databases',
                blogSidebarCount: 0,
                postsPerPage: 6,
                blogSidebarTitle: 'iOS Apps and Vector Databases',

                id: 'apple-and-weaviate',
                routeBasePath: '/apple-and-weaviate',
                // path to data on filesystem relative to site dir.
                path: 'apple-and-weaviate',
                authorsMapPath: '../authors.yml',
                showReadingTime: true,
                onUntruncatedBlogPosts: 'ignore',
              
            },
        ],

        // Fail the build if a route claims a markdown twin that is not in
        // static/. src/data/markdownTwins.js is the only place the mapping
        // lives; this keeps it honest, since a <link rel="alternate"> pointing
        // at a 404 is worse than no link at all.
        () => ({
            name: 'check-markdown-twins',
            async loadContent() {
                const twins = require('./src/data/markdownTwins');
                const missing = Object.entries(twins)
                    .filter(
                        ([, file]) =>
                            !fs.existsSync(path.join(__dirname, 'static', file)),
                    )
                    .map(([route, file]) => `  ${route} -> static${file}`);
                if (missing.length > 0) {
                    throw new Error(
                        'markdownTwins: mapped twin file(s) missing from static/:\n' +
                            missing.join('\n'),
                    );
                }
            },
        }),

        // Site-wide structured data (schema.org JSON-LD).
        // This is the ONE Organization + WebSite block for weaviate.io. Do not
        // add a second Organization node on an individual page: give any page
        // that needs extra structured data its own @type (Product, FAQPage, ...)
        // and reference this one via {"@id": "https://weaviate.io/#organization"}.
        () => ({
            name: 'inject-structured-data',
            injectHtmlTags() {
                return {
                    headTags: [
                        {
                            tagName: 'script',
                            attributes: {type: 'application/ld+json'},
                            innerHTML: JSON.stringify({
                                '@context': 'https://schema.org',
                                '@graph': [
                                    {
                                        '@type': 'Organization',
                                        '@id': 'https://weaviate.io/#organization',
                                        name: 'Weaviate',
                                        legalName: 'Weaviate B.V.',
                                        // Matches the homepage <link rel="canonical">,
                                        // which resolves to the trailing-slash form
                                        // even though siteConfig sets trailingSlash:
                                        // false.
                                        url: 'https://weaviate.io/',
                                        description:
                                            'Weaviate is an open-source, AI-native vector database that stores objects and vectors together and supports vector search, keyword search, hybrid search, filtering, multi-tenancy, and retrieval-augmented generation.',
                                        // The logo weaviate.io has always declared. Changing
                                        // the mark that feeds the knowledge panel is a
                                        // deliberate brand decision, not a side effect of
                                        // consolidating structured data.
                                        logo: {
                                            '@type': 'ImageObject',
                                            url: 'https://weaviate.io/img/site/weaviate-logo-square-dark.png',
                                            width: 607,
                                            height: 421,
                                        },
                                        email: 'hello@weaviate.io',
                                        // Source: privacy policy and DPA (src/pages/privacy/index.md,
                                        // src/pages/dpa.md) — the published registered address.
                                        address: {
                                            '@type': 'PostalAddress',
                                            streetAddress: 'Prinsengracht 769A',
                                            postalCode: '1017 JZ',
                                            addressLocality: 'Amsterdam',
                                            addressCountry: 'NL',
                                        },
                                        // TODO(ivan): no phone number is published anywhere on the
                                        // site, so `telephone` is deliberately omitted rather than
                                        // invented. Add it here if there is an official one.
                                        contactPoint: [
                                            {
                                                '@type': 'ContactPoint',
                                                contactType: 'customer support',
                                                email: 'support@weaviate.io',
                                                url: 'https://forum.weaviate.io/',
                                                availableLanguage: ['English'],
                                            },
                                            {
                                                '@type': 'ContactPoint',
                                                contactType: 'sales',
                                                email: 'hello@weaviate.io',
                                                url: 'https://weaviate.io/contact',
                                                availableLanguage: ['English'],
                                            },
                                            {
                                                '@type': 'ContactPoint',
                                                contactType: 'technical support',
                                                url: 'https://forum.weaviate.io/',
                                                availableLanguage: ['English'],
                                            },
                                            {
                                                '@type': 'ContactPoint',
                                                contactType: 'security',
                                                url: 'https://weaviate.io/security-report',
                                                availableLanguage: ['English'],
                                            },
                                        ],
                                        // github.com/weaviate is the GitHub org profile
                                        // (the entity this node describes); the repo URL
                                        // is kept because it was already published here.
                                        sameAs: [
                                            'https://github.com/weaviate',
                                            'https://github.com/weaviate/weaviate',
                                            'https://www.linkedin.com/company/weaviate-io',
                                            'https://x.com/weaviate_io',
                                            'https://youtube.com/@Weaviate',
                                        ],
                                    },
                                    {
                                        '@type': 'WebSite',
                                        '@id': 'https://weaviate.io/#website',
                                        url: 'https://weaviate.io/',
                                        name: 'Weaviate',
                                        inLanguage: 'en',
                                        publisher: {'@id': 'https://weaviate.io/#organization'},
                                    },
                                ],
                            }),
                        },
                    ],
                };
            },
        }),

        // Add HTML Header tags
        () => ({
            name: 'inject-tag',
            injectHtmlTags() {
                return {

                    headTags: [
                        // Add plausible
                        {
                            tagName: 'script',
                            attributes: {
                                defer: '',
                                'data-domain': 'weaviate.io',
                                src: 'https://plausible.io/js/plausible.js',
                                type: 'text/plain',
                                'data-cookieconsent': 'statistics',
                            },
                        },
                         
                        
                            // Add Hubspot
                        {
                            tagName: 'script',
                             attributes: {
                            id: 'hs-script-loader',
                            src: 'https://js.hs-scripts.com/8738733.js',
                            type: 'text/plain',                
                            'data-cookieconsent': 'marketing', 
                         },
                        },
                        // Add Scarf
                        {
                            tagName: 'script',
                            attributes: {
                                type: 'text/plain',
                                'data-cookieconsent': 'statistics',
                            },
                            innerHTML: `(function() { var img = new Image(); img.referrerPolicy = 'no-referrer-when-downgrade'; img.src = 'https://pixel.weaviate.cloud/a.png?x-pxid=a41b0758-a3a9-4874-a880-8b5d5a363d40'; })();`,
                        },
                         // Add CommonRoom
            {
                tagName: 'script',
                attributes: {
                    type: 'text/plain',
                    'data-cookieconsent': 'marketing',
                },
                innerHTML: `(function() { if (typeof window === 'undefined') return; if (typeof window.signals !== 'undefined') return; var script = document.createElement('script'); script.src = 'https://cdn.cr-relay.com/v1/site/3709e2b3-c0eb-4239-9087-775e484fab16/signals.js'; script.async = true; window.signals = Object.assign([], ['page', 'identify', 'form'].reduce(function (acc, method){ acc[method] = function () { signals.push([method, arguments]); return signals; }; return acc; }, {})); document.head.appendChild(script); })();`,
              },
               
            
                    ],
                };
            },
        }),
    ],

    stylesheets: [
        // Add Font Awesome stylesheets
        '/fonts/font-awesome/fontawesome.css',
        '/fonts/font-awesome/solid.css',
        '/fonts/font-awesome/regular.css',
        '/fonts/font-awesome/brands.css',

     {
  // styles for math equations
  href: 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css',
  type: 'text/css',
  crossorigin: 'anonymous',
},
    ],

    // Even if you don't use internalization, you can use this field to set useful
    // metadata like html lang. For example, if your site is Chinese, you may want
    // to replace "en" with "zh-Hans".
    /*   i18n: {
   defaultLocale: 'en',
   locales: ['en','ja'],
    }, */



    presets: [
        [
            '@docusaurus/preset-classic',
            {
                docs: false,
                sitemap: {
                    // Use the source file's Git history to provide a meaningful
                    // freshness signal. Google ignores changefreq and priority.
                    lastmod: 'date',
                    changefreq: null,
                    priority: null,
                    ignorePatterns: ['/payment/thank-you', '/product/engram', '/product/engram/'],
                },
                blog: {
                    blogTitle: 'Blog',
                    blogDescription: 'Blog',
                    showReadingTime: true,
                    // Modified dates are opt-in through each post's
                    // `last_update` frontmatter and rendered by the blog theme.
                    showLastUpdateTime: false,
                    authorsMapPath: '../authors.yml',
                    editUrl:
                        'https://github.com/weaviate/weaviate-io/tree/main/',
                    blogSidebarCount: 0,
                    postsPerPage: 12,
                    blogSidebarTitle: 'Weaviate Blog',
                    remarkPlugins: [math],
                    rehypePlugins: [katex],
                    onUntruncatedBlogPosts: 'ignore',
                },
                theme: {
                    customCss: [
                        require.resolve('./src/css/tailwind.css'),
                        require.resolve('./src/css/custom.scss'),
                        require.resolve('./src/css/blog-and-docs.scss'),
                    ],
                },
            },
        ],
    ],



    themeConfig:
        /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
        ({
            image: 'og/default.jpg',

            
             announcementBar: {
               id: 'announcement-bar-release',
                content:`<a href="https://luma.com/weaviate-lfaz" target="_blank">Is Your AI Stack Ready for Its Worst Day? -Join the Webinar</a>`,
               backgroundColor: '#160F52',
                textColor: '#F5F5F5',
                isCloseable: true,
            },
            // docs: {
            //     sidebar: {
            //         hideable: true,
            //         autoCollapseCategories: true,
            //     },
            // },
            navbar: {
                title: '',
                // hideOnScroll: true,
                logo: {
                    alt: 'Weaviate',
                    src: '/img/site/weaviate-logo-horizontal-light-1.svg',
                   srcDark: '/img/site/weaviate-logo-horizontal-dark-1.svg',
                },
                items: [
                    {
                        type: 'dropdown',
                        label: 'Product',
                        position: 'right',
                        items: [
                            {
                                type: 'html',
                                value : '<div class="holder"><ul class="holdRightnoBorder"><li class="dropDownLabel">Overview</li><li><a class="dropdown__link" href="/platform">Vector Database</a></li><li><a class="dropdown__link" href="/product/embeddings">Embeddings</a></li><li><a class="dropdown__link" href="/product/integrations">Integrations</a></li><li><a class="dropdown__link" href="/product">All Products</a></li><li><a class="dropdown__link" href="/product-previews">Previews</a></li><li class="dropDownLabel">Weaviate Agents</li><li><a class="dropdown__link" href="/product/query-agent">Query Agent</a></li><li><a class="dropdown__link" href="/product/transformation-agent">Transformation Agent</a></li><li><a class="dropdown__link" href="/product/personalization-agent">Personalization Agent</a></li></ul><div class="divider"></div><ul class="holdRightnoBorder"><li class="dropDownLabel" >Deployment</li><li><a class="dropdown__link" href="/deployment/shared">Shared Cloud</a></li><li><a class="dropdown__link" href="/deployment/dedicated">Dedicated Cloud</a></li><li><a class="dropdown__link" href="/deployment/enablement">Enablement</a></li></ul></div><ul class="mobileNav menu__list" style="display: none;"><li class="dropDownLabel mobDrop">Overview</li><li class="menu__list-item"><a class="menu__link" href="/platform">Vector Database</a></li><li class="menu__list-item"><a class="menu__link" href="/product/embeddings">Embeddings</a></li><li class="menu__list-item"><a class="menu__link" href="/product/integrations">Integrations</a></li><li class="menu__list-item"><a class="menu__link" href="/product">All Products</a></li><li class="menu__list-item"><a class="menu__link" href="/product-previews">Previews</a></li><li class="dropDownLabel mobDrop">Weaviate Agents</li><li class="menu__list-item"><a class="menu__link" href="/product/query-agent">Query Agent</a></li><li class="menu__list-item"><a class="menu__link" href="/product/transformation-agent">Transformation Agent</a></li><li class="menu__list-item"><a class="menu__link" href="/product/personalization-agent">Personalization Agent</a></li><li class="dropDownLabel mobDrop">Deployment</li><li class="menu__list-item"><a class="menu__link" href="/deployment/shared">Shared Cloud</a></li><li class="menu__list-item"><a class="menu__link" href="/deployment/dedicated">Dedicated Cloud</a></li><li class="menu__list-item"><a class="menu__link" href="/deployment/enablement">Enablement</a></li></ul>',
                               className: 'dropDownContainer2',
                            },
                        ]

                    },
                    {  type: 'dropdown',
                    label: 'Solutions',
                    position: 'right',
                    items: [
                        {
                            type: 'html',
                            value : '<div class="holder"><ul class="holdRightnoBorder"><li class="dropDownLabel">Use Cases</li><li><a class="dropdown__link" href="/rag">RAG</a></li><li><a class="dropdown__link" href="/hybrid-search">Hybrid Search</a></li><li><a class="dropdown__link" href="/agentic-ai">Agentic AI</a></li><li><a class="dropdown__link" href="/cost-performance-optimization">Cost-Performance Optimization</a></li></ul><div class="divider"></div><ul class="holdRightnoBorder"><li class="dropDownLabel" >Examples</li><li><a class="dropdown__link" href="/case-studies">Case Studies</a></li><li><a class="dropdown__link" href="/community/demos">Demos</a></li></ul></div><ul class="menu__list mobileNav"><li class="dropDownLabel mobDrop">Use Cases</li><li class="menu__list-item"><a class="menu__link" href="/rag">RAG</a></li><li class="menu__list-item"><a class="menu__link" href="/hybrid-search">Hybrid Search</a></li><li class="menu__list-item"><li class="menu__list-item"><a class="menu__link" href="/agentic-ai">Agentic AI</a></li><li class="menu__list-item"><a class="menu__link" href="/deployment/dedicated">Infrastructure Optimization</a></li><li class="dropDownLabel mobDrop">Examples</li><li class="menu__list-item"><a class="menu__link" href="/case-studies">Case Studies</a></li><li class="menu__list-item"><a class="menu__link" href="/community/demos">Demos</a></li></ul>',
                            className: 'dropDownContainer2',
                        },

                       /*  {
                            label: 'Serverless',
                            href: '/services/serverless',

                            },
                            {
                                label: 'Dedicated Cloud',
                                href: '/services/enterprise-cloud',

                            },
                            {
                                label: 'Bring Your Own Cloud',
                                href: '/services/byoc',

                            },
                            {
                                label: 'Education & Support',
                                href: '/services/education-and-support',

                            },
                            {
                                label: 'Pricing',
                                href: '/pricing',
                            },
                        ]
                    },

                        }, */
                    ]
                },

                {
                        type: 'dropdown',
                        label: 'Developers',
                        position: 'right',
                        items: [
                            {
                                type: 'html',
                                value : '<div class="holder"><ul class="holdRightnoBorder"><li class="dropDownLabel">Build</li><li><a class="dropdown__link" href="https://docs.weaviate.io/weaviate" data-hsdo-not-track="true">Weaviate Database Docs</a></li><li><a class="dropdown__link" href="https://docs.weaviate.io/cloud" data-hsdo-not-track="true">Weaviate Cloud Docs</a></li><li><a class="dropdown__link" href="https://docs.weaviate.io/deploy" data-hsdo-not-track="true">Weaviate Deployment Docs</a></li><li><a class="dropdown__link" href="https://docs.weaviate.io/query-agent" data-hsdo-not-track="true">Query Agent Docs</a></li><li><a class="dropdown__link" href="https://github.com/weaviate/weaviate">GitHub</a></li></ul><div class="divider"></div><ul class="holdRightnoBorder"><li class="dropDownLabel" >Learn</li><li><a class="dropdown__link" href="/learn">Learning Center</a></li><li><a class="dropdown__link" href="/blog">Blog</a></li><li><a class="dropdown__link" href="https://academy.weaviate.io/" data-hsdo-not-track="true">Academy</a></li><li><a class="dropdown__link" href="/learn/knowledgecards">Knowledge Cards</a></li><li><a class="dropdown__link" href="/papers">Paper Reviews</a></li><li><a class="dropdown__link" href="/podcast">Podcasts</a></li></ul><div class="divider"></div><ul class="holdRightnoBorder"><li class="dropDownLabel" >Engage</li><li><a class="dropdown__link" href="/community/events">Events & Webinars</a></li><li><a class="dropdown__link" href="/community">Weaviate Hero Program</a></li><li><a class="dropdown__link" href="https://forum.weaviate.io/">Forum</a></li></ul></div><ul class="menu__list mobileNav"><li class="menu__list-item"><li class="dropDownLabel mobDrop">Build</li><a class="menu__link" href="https://docs.weaviate.io/weaviate" data-hsdo-not-track="true">Weaviate Database Docs</a></li><li class="menu__list-item"><a class="menu__link" href="https://docs.weaviate.io/cloud" data-hsdo-not-track="true">Weaviate Cloud Docs</a></li><li class="menu__list-item"><a class="menu__link" href="https://docs.weaviate.io/deploy" data-hsdo-not-track="true">Weaviate Deployment Docs</a></li><li class="menu__list-item"><a class="menu__link" href="https://docs.weaviate.io/query-agent" data-hsdo-not-track="true">Query Agent Docs</a></li><li class="menu__list-item"><a class="menu__link" href="https://github.com/weaviate/weaviate">GitHub</a></li><li class="dropDownLabel mobDrop">Learn</li><li class="menu__list-item"><a class="menu__link" href="/learn">Learning Center</a></li><li class="menu__list-item"><a class="menu__link" href="/blog">Blog</a></li><li class="menu__list-item"><a class="menu__link" href="https://academy.weaviate.io/" data-hsdo-not-track="true">Academy</a></li><li class="menu__list-item"><li class="menu__list-item"><a class="menu__link" href="/learn/knowledgecards">Knowledge Cards</a></li><li class="menu__list-item"><a class="menu__link" href="/papers">Paper Reviews</a></li><li class="menu__list-item"><a class="menu__link" href="/podcast">Podcasts</a></li><li class="dropDownLabel mobDrop">Engage</li><li class="menu__list-item"><a class="menu__link" href="/community/events">Events & Webinars</a></li><li class="menu__list-item"><a class="menu__link" href="/community">Weaviate Hero Program</a></li><li class="menu__list-item"><a class="menu__link" href="https://forum.weaviate.io/">Forum</a></li></ul>',
                                className: 'dropDownContainer2',
                            },
                        ],
                    },
                    {
                        type: 'dropdown',
                        label: 'Company',
                        position: 'right',
                        items: [
                            {
                                type: 'html',
                                value : '<div class="holder"><ul class="holdRightnoBorder"><li class="dropDownLabel">Partners</li><li><a class="dropdown__link" href="/partners">Overview</a></li><li><a class="dropdown__link" href="/partners/aws">AWS</a></li><li><a class="dropdown__link" href="/partners/gcp">Google</a></li><li><a class="dropdown__link" href="/partners/snowflake">Snowflake</a></li><li><a class="dropdown__link" href="/partners/databricks">Databricks</a></li></ul><div class="divider"></div><ul class="holdRightnoBorder"><li class="dropDownLabel" >About</li><li><a class="dropdown__link" href="/company/about-us">Company</a></li><li><a class="dropdown__link" href="/company/careers">Careers</a></li><li><a class="dropdown__link" href="/company/remote">Remote</a></li><li><a class="dropdown__link" href="/company/playbook">Playbook</a></li><li><a class="dropdown__link" href="/company/investors">Investors</a></li><li><a class="dropdown__link" href="/contact">Contact Us</a></li></ul></div><ul class="menu__list mobileNav"><li class="dropDownLabel mobDrop">About</li><li class="menu__list-item"><a class="menu__link" href="/company/about-us">Company</a></li><li class="menu__list-item"><a class="menu__link" href="/company/careers">Careers</a></li><li class="menu__list-item"><a class="menu__link" href="/company/remote">Remote</a></li><li class="menu__list-item"><a class="menu__link" href="/company/playbook">Playbook</a></li><li class="menu__list-item"><a class="menu__link" href="/company/investors">Investors</a></li><li class="menu__list-item"><a class="menu__link" href="/contact">Contact Us</a></li><li class="dropDownLabel mobDrop">Partners</li><li class="menu__list-item"><a class="menu__link" href="/partners">Overview</a></li><li class="menu__list-item"><a class="menu__link" href="/partners/aws">AWS</a></li><li class="menu__list-item"><a class="menu__link" href="/partners/gcp">Google</a></li><li class="menu__list-item"><a class="menu__link" href="/partners/snowflake">Snowflake</a></li><li class="menu__list-item"><a class="menu__link" href="/partners/databricks">Databricks</a></li><li class="menu__list-item"></ul>',
                               className: 'dropDownContainer2',
                            },
                        ],
                    },
                    {

                        label: 'Pricing',
                        position: 'right',
                        href: '/pricing',

                    },
                    {
                        html: `<svg class="githubStars" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>GitHub</title><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
                        to: 'https://github.com/weaviate/weaviate',
                        position: 'right',
                    },
                    {
                    
                        html: ` <i class="fa-regular fa-user iconHide" style="color:#130c49;"></i> Login</span>`,
                        className: 'loginCTA',
                        to: '/go/console',
                        position: 'right',
                    
                },
                   
                    {
                        label: 'Try Now',
                        className: 'tryNow',
                        to: '/go/console',
                        position: 'right',
                    },
                  {
                        label: 'Contact',
                        className: 'loginButton',
                        to: '/contact',
                        position: 'right',
                    }, 
                    
                    {
                        type: 'search',
                        position: 'right',
                        className: 'hiddenSearch',
                    },
                ],
            },

            footer: {
                style: 'dark',
                links: [
                    {
                        title: 'Product',
                        items: [

                            {
                                label: 'Vector Database',
                                to: '/platform',
                            },

                            {
                                label: 'Products',
                                to: '/product',
                            },
                            {
                                label: 'Pricing',
                                to: '/pricing',
                            },
                            {

                                label: 'Weaviate Cloud',
                                to: '/go/console',
                            },
                            {
                                label: 'Deployment',
                                to: '#',
                                className: 'footer__title subtitle',
                            },
                            {
                                label: 'Shared Cloud',
                                to: '/deployment/shared',
                            },
                            {
                                label: 'Dedicated Cloud',
                                to: '/deployment/dedicated',
                            },
                            {
                                label: 'Enablement',
                                to: '/deployment/enablement',
                            },
                            {
                                label: 'Trust',
                                to: '#',
                                className: 'footer__title subtitle',
                            },
                            {
                                label: 'Security',
                                to: '/security',
                            },
                            {
                                label: 'Terms & Policies',
                                to: '/service',
                            },
                            {
                                label: 'Report a Vulnerability',
                                to: '/security-report',
                            },
                            {
                                label: 'Cookie Settings',
                                to: '#',
                                id: 'cookie-settings',
                            },

                        ],
                    },
                    {
                        title: 'Use Cases',
                        items: [

                            {
                                label: 'RAG',
                                to: '/rag',
                            },
                            {
                                label: 'Hybrid Search',
                                to: '/hybrid-search',
                            },
                            {
                                label: 'Agentic AI',
                                to: '/agentic-ai',
                            },
                            {
                                label: 'Cost Performance Optimization',
                                to: '/cost-performance-optimization',
                            },
                            {
                                label: 'Examples',
                                to: '#',
                                className: 'footer__title subtitle',
                            },
                            {
                                label: 'Demos',
                                to: 'community/demos',
                            },
                        ],
                    },
                    {
                        title: 'Learn',
                        items: [
                            {
                                label: 'Learning Center',
                                to: '/learn',
                            },
                            {
                                label: 'Blog',
                                to: '/blog',
                            },
                            {

                                label: 'Academy',
                                to: 'https://academy.weaviate.io/',
                            },
                            {
                                label: 'Knowledge Cards',
                                to: '/learn/knowledgecards',
                            },
                            {

                                label: 'Paper Reviews',
                                to: '/papers',
                            },
                            {
                                label: 'Podcasts',
                                to: '/podcast',
                            },

                            {
                                label: 'Build',
                                to: '#',
                                className: 'footer__title subtitle',
                            },
                            {
                                label: 'Weaviate Database Docs',
                                to: 'https://docs.weaviate.io/weaviate',
                            },                            
                            {
                                label: 'Weaviate Cloud Docs',
                                to: 'https://docs.weaviate.io/cloud',
                            },
                            {
                                label: 'Weaviate Deployment Docs',
                                to: 'https://docs.weaviate.io/deploy',
                            },
                            {
                                label: 'Query Agent Docs',
                                to: 'https://docs.weaviate.io/query-agent',
                            },
                            {
                                label: 'GitHub',
                                to: 'https://github.com/weaviate/weaviate',
                            },
                            {

                                label: 'LLM / Agent guides',
                                to: 'https://weaviate.io/llms.txt',
                            },

                            {
                                label: 'Engage',
                                to: '#',
                                className: 'footer__title subtitle',
                            },
                            {
                                label: 'Events & Webinars',
                                to: '/community/events',
                            },
                            {
                                label: 'Weaviate Hero Program',
                                href: '/community',
                            },

                            {
                                label: 'Forum',
                                to: 'https://forum.weaviate.io/',
                            },
                            
                        ],
                    },

                    {
                        title: 'About',
                        items: [
                            {
                                label: 'Company',
                                to: '/company/about-us',
                            },
                            {
                                label: 'Careers',
                                to: '/company/careers',
                            },
                            {
                                label: 'Remote',
                                to: '/company/remote',
                            },
                            {
                                label: 'Playbook',
                                to: 'company/playbook',
                            },
                            {
                                label: 'Investors',
                                to: 'company/investors',
                            },
                            {
                                label: 'Contact Us',
                                to: '/contact',
                            },
                            {
                                label: 'Partners',
                                to: '#',
                                className: 'footer__title subtitle',
                            },
                            {
                                label: 'Overview',
                                to: '/partners',

                            },
                            {
                                label: 'AWS',
                                to: '/partners/aws',
                            },
                            {
                                label: 'Google Cloud',
                                to: '/partners/gcp',

                            },
                            {
                                label: 'Snowflake',
                                to: '/partners/snowflake',

                            },
                            {
                                label: 'Databricks',
                                to: '/partners/databricks',

                            },
                            {
                                label: 'Become a Partner',
                                to: '/partners',
                            },
                        ],
                    },

                    {
                        title: 'Follow Us',
                        items: [
                            {
                                label: 'GitHub',
                                to: 'https://github.com/weaviate/weaviate',
                            },
                            {
                                label: 'X',
                                to: 'https://x.com/weaviate_io',
                            },
                            {
                                label: 'Instagram',
                                to: 'https://instagram.com/weaviate.io',
                            },
                            {
                                label: 'YouTube',
                                to: 'https://youtube.com/@Weaviate',
                            },
                            {
                                label: 'LinkedIn',
                                to: 'https://www.linkedin.com/company/weaviate-io',
                            },



                        ],
                    },
                ],
                copyright: `Copyright © ${new Date().getFullYear()} Weaviate, B.V. Built with Docusaurus.`,
            },
            colorMode: {
                defaultMode: 'dark',
                disableSwitch: true,
                respectPrefersColorScheme: false,
            },
            prism: {
                theme: themes.github,
                darkTheme: themes.dracula,
                additionalLanguages: ['java', 'scala', 'csharp'],
            },

            customConfig: {
                colorMode: {
                    defaultMode: 'dark',
                    disableSwitch: true,
                    respectPrefersColorScheme: false,
                },
            },
        }),

    markdown: {
        mermaid: true,
         hooks: {
    onBrokenMarkdownLinks: 'warn',
  },
    },
    themes: ['@docusaurus/theme-mermaid'],

};

  return config;
};
