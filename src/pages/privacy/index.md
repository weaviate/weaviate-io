---
title: Weaviate Privacy Policy
# image: og/service/privacy_policy.jpg
---

import { MetaSEO } from '/src/theme/MetaSEO';

<MetaSEO img="og/service/privacy_policy.jpg" />

<div class="privacyPolicy">

### **PRIVACY POLICY OF WEAVIATE B.V.**

This is the privacy policy of Weaviate B.V. (“**Weaviate**”, “**we**”, and “**our**”). Weaviate is a private limited company, established at the Prinsengracht 769A in Amsterdam, the Netherlands. Weaviate is responsible for the collection and use of your personal data as described in this privacy policy. 

<br></br>

### **1. What is the purpose of this Privacy Policy?**

<br></br>

At Weaviate we respect your privacy and seek to protect the personal data we collect and use in accordance with applicable personal data protection legislation. Therefore, this privacy policy serves to clarify what personal data we collect, use, share, store and otherwise process in various situations, and how, why and on what legal basis we do so. 

What is relevant to you depends on your relationship with us. Therefore, this privacy policy is structured in a layered way to allow you to read only what is relevant to you. Therefore, please refer to:
 
<br></br>

**Section 2, if you make use of our Weaviate products and services;**

<br></br>

**Section 3, if you visit our websites or complete forms on our websites;**

<br></br>

**Section 4, if you contact us;**

<br></br>

**Section 5, if you subscribe to or receive our newsletter;**

<br></br>

**Section 6, if you participate in user research studies;**

<br></br>

**Section 7, if you participate in the Weaviate Certification Program.**

<br></br>

The subsequent sections address general matters. More specifically, **Section** **8** clarifies what (third) parties may have access to or may receive your personal data. Furthermore, **Section 9** informs you about the measures we have taken to protect your personal data and the period during which we store your personal data. In **Section 10** you can read what rights you have in relation to your personal data and how you may exercise these rights. Finally, in **Section 11**, you can find our contact details in case you have any questions, remarks, or complaints regarding the processing of your personal data by us.

<br></br>

This privacy policy was most recently amended in **November 2026** and this version replaces earlier versions. We may need to amend this privacy policy from time to time. The most recent version of this privacy policy is available on our [website](/service). In case of important changes, we will actively inform you on these changes. 

<br></br>

### ** 2. If you make use of Weaviate products and services**

<br></br>

Weaviate is an open-source vector database that permits you to store data objects and vector embeddings. You may use our Weaviate vector database in different manners. You may use our open-source vector database technology yourself by deploying it within your own self-managed environment. You may also simplify your cloud management with our cloud solution called Weaviate Cloud, which we offer serverless (referred to as our “**Shared service**”), a single-tenant deployment (**Dedicated**) or inside your self-managed VPC (referred to as our “**Assurance service**”).

<br></br>

What personal data Weaviate collects and uses depends on what product or service you use and how you use it, as further detailed below. Generally, Weaviate will offer its products and services to companies, rather than individuals. In such cases, we may still collect and use personal data, for instance of representatives or personnel of those companies or other users of our products and services. 

<br></br>

You may provide us with personal data relating to another individual than yourself, for example a colleague or a representative of the company you are working for. If this is the case, please provide the relevant individual with a copy of this privacy policy before providing us with this individual’s personal data.

<br></br>

a. If you **download or use our open-source database**, or if you **use our self-hosted Weaviate vector database via GCP, Azure or AWS marketplace**: when you run the Weaviate database yourself, we do not have access to the data you store in it, and we generally do not process personal data about you. The exception is the telemetry described in this section.

**Telemetry.** Weaviate includes a telemetry function that is **enabled by default**. When it is enabled, each Weaviate node sends a report to Weaviate on startup, every 24 hours, and on shutdown. The report contains:

- **Identifiers**: a random identifier for the running process (new on every restart), a random identifier for the cluster that persists for the lifetime of the cluster, and an identifier for the node. We recommend upgrading or setting `CLUSTER_HOSTNAME` to a value that does not identify you. We also receive the IP address from which the report is sent.
- **Software and platform**: the Weaviate version, operating system and CPU architecture.
- **Cluster statistics and configuration**: the number of objects and collections, the number of nodes, the replication factor, the number of collections using multi-tenancy or named vectors, the vector index types in use, and whether asynchronous indexing is enabled. We do not receive your data objects, the names of your collections, properties or tenants, or any content from your datasets.
- **Modules and client software**: the names of the Weaviate modules (such as vectorizer or generative modules) referenced in your collection definitions, and the number of requests received from each official Weaviate client library and from each integration that identifies itself to Weaviate, by name and version.
- **Cloud metadata**: if Weaviate detects that it is running on Amazon Web Services, Google Cloud or Microsoft Azure, the name of the provider and your account identifier with that provider (AWS account ID, Google Cloud project ID or Azure subscription ID).

In addition, while telemetry is enabled, each node periodically retrieves a startup banner from weaviate.io, which sends your IP address and Weaviate version to our website hosting provider. Links to our documentation that Weaviate writes into its logs and error messages also include your cluster identifier. If you open such a link, your cluster identifier is sent to our documentation website, and we combine it with the website analytics data described in Section 3. This allows us to connect a Weaviate deployment to the website visits and, where you have identified yourself to us, to the contact records that relate to it.

**Why we process this data and on what basis.** We use telemetry to understand how Weaviate is used, to prioritise and improve our products, to understand the scale of deployments, and to identify organisations that may be interested in our commercial services. Where cloud metadata can be linked to an identifiable person, it is personal data, and we may share it with the relevant cloud provider so that they can contact you about Weaviate support, maintenance or hosting services. For all of this processing we rely on our legitimate interest in improving, promoting and making available our products and services. We have assessed that this interest is not overridden by your interests, because the data is limited to technical and statistical information, does not include the content of your database, and can be switched off at any time.

**How to switch it off.** You can disable telemetry on every node at any time by setting the environment variable `DISABLE_TELEMETRY=true`, as described in our [telemetry documentation](https://docs.weaviate.io/deploy/configuration/telemetry). Disabling telemetry also stops the cloud metadata lookup, the banner retrieval and the cluster identifier in documentation links. You may also object to this processing by contacting us as described in Section 11.

**Retention.** We retain telemetry reports for five years. The IP address from which a report was sent is deleted after six months.

<br></br>

b. If you make **use of our Shared or Dedicated service**, we process the following personal data, for the following purposes and on the following legal basis:

<br></br>

|                                                                                                                                                                                   |                                                                                                                                                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Type of data**                                                                                                                                                                  | **Purposes**                                                                                                                                                                                                                                    |
| Information about you as a user. This includes your name, email address, company name, position, user rights, country of residence and the use case you are using Weaviate for.   | To supply our service, to manage our relationship with you (which may include notifying you about changes to our terms or policies), and to make suggestions and recommendations to you about goods or services that may be of interest to you. |
| Information about the device that you use to access Weaviate. This includes IP-addresses, device attributes and connection information.                                           | To supply our service, to supply our support, to improve our products and services, to ensure the security of our services, and to deal with possible complaints and disputes.                                                                  |
| Information about your use of Weaviate. This includes the dates and times you access Weaviate, how you navigate inside the Weaviate environment, crash logs, and page load times. | To supply our service, to supply our support, to improve our products and services, to improve our customer support.                                                                                                                            |
| Information about your organization. This includes the trade register number of your organization and bank information.                                                           | To set up your contract, to contact the financial and procurement team, and to send invoices and collect payments.                                                                                                                              |

For the processing of this personal data, we rely on the performance of our contract with you.

Although Weaviate may access personal data you store in the Weaviate database that is provided through our Serverless service, we are not responsible for the processing of such data. Instead, you (the relevant corporate customer) qualify as the sole data controller under the GDPR with respect to such personal data. If you are a consumer, please refer to the privacy policies of the relevant corporate customer for more information on how, why, and what personal data is processed in this regard. 

<br></br>

c. If you make **use of our Assurance Offering**, we process the following personal data, for the following purposes and on the following legal basis:

<br></br>

|                                                                                                          |                                                                             |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **Type of data**                                                                                         | **Purposes**                                                                |
| Information about you as a user. This includes: Contact information such as your name, the name of your organization and your email address. Billing information such as your preferred method of payment and your billing address.|To supply our service, to send you our invoices, to match payments and claims, to manage (outstanding) payments, to collect outstanding and due payments, to deal with possible complaints and disputes, and to establish, defend and exercise our (legal) position.|

For the processing of this personal data, we rely on the performance of our contract with you.

<br></br>

d. If you **create an account on (one of) our websites**, we may process the following personal data for the following purposes and on the following legal basis:

<br></br>

|                                                                                                          |                                                                             |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **Type of data**                                                                                         | **Purposes**                                                                |
| Your email address and any information you provide (please also refer to Section 3 in this perspective). | To supply our service, to communicate with you, and for marketing purposes. |

For the processing of this personal data, we rely on your consent.

<br></br>

### **3. If you visit our websites or complete forms on our websites**

<br></br>

a. If you **visit (one of) our websites (such as weaviate.io and console.weaviate.cloud)**, we process the following personal data, for the following purposes and on the following legal basis:

<br></br>

|                                                                                                                                                                                                                                                                                                                                               |                                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **Type of data**                                                                                                                                                                                                                                                                                                                              | **Purposes**                                                                                                              |
| We process some types of personal data automatically, for instance by using cookies. For more information on how we use cookies, please refer to the information on cookies below.                                                                                                                                                            | To supply our service, to improve our products and services, to improve our customer support, and for marketing purposes. |
| We also process some types of personal data that you voluntarily provide to us (please also refer to Section 3(b) in this perspective). This personal data is business-oriented and is limited to contact information that is necessary to maintain our relationship with you, such as your name, company name, job title, and email address. | To contact you based on your request, to contact you with relevant offers or services, and for marketing purposes.        |

Cookies are small text files placed on a computer hard drive to record a visitor’s information such as user ID and browsing behavior. Our websites use cookies for analytical and functionality purposes that allow us to improve our websites based on visitor experience. Furthermore, we use cookies or similar technologies (such as web beacons and JavaScript) to analyze trends, administer the website, monitor how visitors navigate around the websites, and to gather demographic information about our user base as a whole. 

Below, you can read more about the cookies we use and why we use them.

<br></br>

- Necessary cookies: These cookies are strictly necessary to provide you with services available through our websites, including remembering your cookie choices.

- Preferences cookies: These cookies enable optional functionality on our websites, such as the newsletter sign-up embed, community comments and the documentation chat assistant. Without them, that functionality is replaced by a placeholder until you allow it.

- Statistics cookies: These cookies collect information that is used either in aggregate form to help us understand how our websites are being used or how effective our marketing campaigns are, or to help us customize our websites for you. If you open a documentation link from a Weaviate node that has telemetry enabled, the link contains the identifier of your Weaviate cluster, and we combine it with the analytics data described here. See Section 2(a).

- Marketing cookies: These cookies are used to make advertising messages more relevant to you and to recognise you across visits for sales and marketing purposes. They perform functions like preventing the same ad from continuously reappearing, ensuring that ads are properly displayed for advertisers, and in some cases selecting advertisements that are based on your interests.

<br></br>

Cookies categorized as “Embedded” may qualify as any of the above types and are used by third parties (e.g. YouTube). These cookies allow us to display embedded content (such as YouTube videos) on our websites. The data collected with embedded cookies is not visible to us, but we do ask for your prior consent before allowing these third parties to use them.

<br></br>

**Weaviate.io**

<br></br>

The table lists the cookies weaviate.io can set after you accept all categories in the cookie banner. Before you make a choice, or if you decline, only the `CookieConsent` cookie is set. Cookies in the Preferences, Statistics and Marketing categories are set only after you allow that category. We also use Plausible for aggregate visit statistics and a Scarf pixel to understand which organisations visit our site; neither sets a cookie, and both load only if you allow statistics cookies.

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| **Name** | **Provider** | **Purpose** | **Duration** | **Category** |
| CookieConsent | weaviate.io (Cookiebot) | Stores your cookie consent choice for weaviate.io. | 1 year | Necessary |
| \_GRECAPTCHA | google.com (Google reCAPTCHA) | Spam protection for forms. Set when a page with a protected form loads. | 6 months | Necessary |
| \_\_cf\_bm | beehiiv.com (Cloudflare) | Bot detection for the newsletter sign-up embed. | 30 minutes | Preferences |
| cf\_clearance | beehiiv.com (Cloudflare) | Records that your browser passed a Cloudflare security check for the newsletter embed. | 1 year | Preferences |
| \_px3 | beehiiv.com (HUMAN Security) | Bot and fraud detection for the newsletter embed. | A few minutes | Preferences |
| \_pxvid | beehiiv.com (HUMAN Security) | Bot and fraud detection for the newsletter embed. | 1 year | Preferences |
| pxcts | beehiiv.com (HUMAN Security) | Bot and fraud detection for the newsletter embed. | Session | Preferences |
| \_ga | weaviate.io (Google Analytics) | Distinguishes visitors to generate aggregate usage statistics. | 13 months | Statistics |
| \_ga\_# | weaviate.io (Google Analytics) | Keeps the state of the current visit for Google Analytics. | 13 months | Statistics |
| \_gcl\_au | weaviate.io (Google Ads) | Stores a click identifier to attribute conversions to Google Ads campaigns. | 3 months | Marketing |
| IDE | doubleclick.net (Google Ads) | Measures ad effectiveness and shows ads relevant to you across sites. | 13 months | Marketing |
| test\_cookie | doubleclick.net (Google Ads) | Checks whether your browser accepts cookies. | 15 minutes | Marketing |
| hubspotutk | weaviate.io (HubSpot) | Identifies you to HubSpot across visits and links form submissions to your contact record. | 6 months | Marketing |
| \_\_hstc | weaviate.io (HubSpot) | Tracks visits: domain, first visit, last visit, current visit and visit count. | 6 months | Marketing |
| \_\_hssc | weaviate.io (HubSpot) | Tracks the current visit for HubSpot. | 30 minutes | Marketing |
| \_\_hssrc | weaviate.io (HubSpot) | Detects whether you restarted your browser between visits. | Session | Marketing |
| \_\_cf\_bm | hs-scripts.com, hs-analytics.net, hs-banner.com, hsadspixel.net, hsforms.com (Cloudflare) | Bot detection for HubSpot scripts and forms. | 30 minutes | Marketing |
| signals-sdk-user-id | weaviate.io (Common Room) | Identifies you across visits so that Common Room can link website activity to community and product activity. | 1 year | Marketing |
| signals-sdk-session-id | weaviate.io (Common Room) | Identifies your current visit for Common Room. | 30 minutes | Marketing |
| bcookie | linkedin.com (LinkedIn Insight) | LinkedIn browser identifier used for ad measurement and audience building. | 1 year | Marketing |
| li\_gc | linkedin.com (LinkedIn Insight) | Stores the consent state of guests for LinkedIn's non-essential cookies. | 6 months | Marketing |
| lidc | linkedin.com (LinkedIn Insight) | Routes requests to the right LinkedIn data centre. | 24 hours | Marketing |
| \_\_cf\_bm | linkedin.com (Cloudflare) | Bot detection for the LinkedIn Insight tag. | 30 minutes | Marketing |
| VISITOR\_INFO1\_LIVE | youtube.com | Estimates your bandwidth and stores player preferences for embedded YouTube videos. | 6 months | Embedded |
| VISITOR\_PRIVACY\_METADATA | youtube.com | Stores your YouTube privacy settings for embedded videos. | 6 months | Embedded |
| YSC | youtube.com | Tracks views of embedded YouTube videos within a session. | Session | Embedded |
| \_\_Secure-ROLLOUT\_TOKEN | youtube.com | Used by YouTube to roll out player features. | 6 months | Embedded |
| \_\_Secure-YNID | youtube.com | Used by YouTube for embedded player functionality. | 6 months | Embedded |

****

**console.weaviate.cloud**

The console sets only cookies that are necessary for signing in and keeping you signed in, so it does not show a cookie banner. It uses Plausible for aggregate usage statistics and a Scarf pixel to understand which organisations use the console; neither sets a cookie. Your interface preferences, such as the query editor theme, are kept in your browser's local storage and are not shared with third parties.

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| **Name** | **Provider** | **Purpose** | **Duration** | **Category** |
| \_\_cf\_bm | auth.weaviate.cloud (Cloudflare) | Bot detection for the sign-in service. | 30 minutes | Necessary |
| \_cfuvid | auth.weaviate.cloud (Cloudflare) | Rate limiting for the sign-in service. | Session | Necessary |
| DS | console.weaviate.cloud (Descope) | Your sign-in session token. | Duration of your session | Necessary |
| DSR | console.weaviate.cloud (Descope) | Refresh token that keeps you signed in between visits. | Until you sign out [confirm refresh-token lifetime] | Necessary |

Kindly note that our websites may contain links to websites of third parties. This privacy policy is not applicable to the collection and use of personal data via said websites, and neither are we responsible for it. Please see the privacy policies of the relevant third-party websites (where available) for more information on how, why, and what personal data are collected on these websites:

<br></br>

- [YouTube](https://www.youtube.com/t/terms);
- [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement);
- [Discourse](https://www.discourse.org/privacy);
- [AWS](https://aws.amazon.com/privacy/);
- [Google Cloud](https://cloud.google.com/terms/cloud-privacy-notice).

For the processing of this personal data, we rely on your consent or on our legitimate interest to make our websites available to you.

<br></br>

b. If you **complete forms on (one of) our websites**, we process the following personal data, for the following purposes and on the following legal basis:

<br></br>

|                                                                                                                                                                                                                                                                                |                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Type of data**                                                                                                                                                                                                                                                               | **Purposes**                                                                                                                                                      |
| We collect personal data that you provide when you complete forms on our websites. We may process such information, for example when you submit a contact or support request, request access to a startup or partner program, or register to receive a newsletter (please also refer to Section 5 of this Privacy Policy). | To contact you based on your request, to provide you with the service you requested, to contact you with relevant offers or services, and for marketing purposes. |
| If you register for an event or webinar, we process your name and work email. Where a session is recorded, the recording may also include your image, voice, or contributions. | To register you, send you the joining link, reminders, and materials, and to run the session, including any recording. |
| We also collect personal data that you voluntarily provide in response to requests and inquiries we may make at various places and through various mechanisms on Weaviate websites.                                                                                            | To improve our products and services, to improve our customer support, and or marketing purposes.                                                                 |

For event and webinar registrations, we rely on the performance of your request and our legitimate interest in organising our events. We only use your details for other marketing, or share them with a co-hosting partner named on the registration page, with your consent, which you can withdraw at any time.

For the other processing described in this Section, we rely on your consent or on our legitimate interest to make our websites and services available to you.

<br></br>

### **4. If you contact us**

<br></br>

a. If you **contact us** **by email (e.g., via hello@weaviate.io)**, we process the following personal data, for the following purposes and on the following legal basis:

<br></br>


|                                                                                                                                                     |                                                                                  |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **Type of data**                                                                                                                                    | **Purposes**                                                                     |
| We process your contact details. This may include but is not limited to your name, your email address, and your organization.                       | To contact you, to identify you, and to supply our support.                      |
| We process the information you provide to us in those communications. This information may include but is not limited to Service Usage Information. | To contact you, to supply our support, and to improve our products and services. |

For the processing of this personal data, we rely on our legitimate interest in responding to your contact with us.

<br></br>

b. If you **contact us** **via our customer support**, we process the following personal data, for the following purposes and on the following legal basis:

<br></br>

|                                                                                                                                                     |                                                                                  |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **Type of data**                                                                                                                                    | **Purposes**                                                                     |
| We process your contact details. This may include but is not limited to your name, your email address, and your organization.                       | To contact you, to identify you, and to supply our support.                      |
| We process the information you provide to us in those communications. This information may include but is not limited to Service Usage Information. | To contact you, to supply our support, and to improve our products and services. |

For the processing of this personal data, we rely on the performance of our contract with you and our legitimate interest to deliver support.

<br></br>

c. If you **contact us** **via our forum (https://forum.weaviate.io/)**, we process the following personal data, for the following purposes and on the following legal basis:

<br></br>

|                                                                                                                         |                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **Type of data**                                                                                                        | **Purposes**                                                                                    |
| We process your contact details. This may include but is not limited to your (user)name, email address, and IP address. | To contact you, to identify you, and to supply our support.                                     |
| We process the information you provide to us in those communications.                                                   | To supply our support, to improve our communications, and to improve our products and services. |

For the processing of this personal data, we rely on our legitimate interest in responding to your contact with us.

<br></br>

d. If you** contact us via social media**, we process the following personal data, for the following purposes and on the following legal basis:

<br></br>

|                                                                                                            |                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Type of data**                                                                                           | **Purposes**                                                                                                    |
| We process your contact details. This may include but is not limited to your (user)name and email address. | To contact you, to identify you, and to improve our support.                                                    |
| We process the information you provide to us in those communications.                                      | To contact you, to supply our support, to improve our communications, and to improve our products and services. |

For the processing of this personal data, we rely on our legitimate interest in responding to your contact with us.

<br></br>

### **5. If you subscribe to or receive our newsletter**

If you subscribe to, or receive our newsletter, we process the following personal data, for the following purposes and on the following legal basis:

<br></br>

|                                                                                                                                                                                                                              |                                                                                                                                                                                                                         |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Type of data**                                                                                                                                                                                                             | **Purposes**                                                                                                                                                                                                            |
| We process your contact details. This includes but may not be limited to your email address.                                                                                                                                 | To send you our newsletter and for marketing purposes.                                                                                                                                                                  |
| We may also process previous mailings you received, and details on when and how you unsubscribed to receiving our newsletter, whether you have opened our newsletter and/or clicked on any links included in our newsletter. | To improve our communications and for marketing purposes.Our newsletters make use of certain techniques to track visitor statistics. We use these statistics to improve our newsletters and offer you relevant content. |

You may object to the use of your personal data for direct marketing purposes anytime (please see **Section 10** in this respect). For example, you can unsubscribe from receiving our newsletter at any time by clicking the unsubscribe link in the newsletter you received or by contacting hello@weaviate.io. Please find the relevant contact details in **Section 11**. When you unsubscribe, you will still receive our service emails. 

<br></br>

For the purposes mentioned in this Section, we may share your personal information with third parties that help us to automate and analyze our mailings. For more information on the protection of your personal data in this regard, please refer to **Section 8**.

<br></br>

For the processing of this personal data, we rely on your consent.

<br></br>

### **6. If you participate in user research studies**

If you take part in user interviews, usability testing sessions, surveys, workshops, or other UX research activities, we process the following personal data, for the following purposes and on the following legal basis:

<br></br>

|                                                                                                          |                                                                             |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **Type of data**                                                                                         | **Purposes**                                                                |
| We collect your feedback and input on our products and services, which may include: <br /><br /> - Demographic details (e.g., occupation, work experience, location – optional, only if you choose to provide them) <br /> - Audio and video recordings of research sessions <br /> - Notes and transcripts summarizing your experiences and opinions | To conduct user research and inform product development decisions <br /> To generate aggregated and anonymized insights for research reports |
| We collect your name and contact details (e.g., email address) | To communicate with you regarding the research activities you are participating in <br /> To invite you to future research studies, if you have agreed to be contacted again |

<br></br>

You may object to the use of your personal data for research at any time (see **Section 10**). For example, if you are in a user interview, you may inform us that you do not wish to be contacted again, or you may email us to request removal from our research participant pool. Contact details can be found in **Section 11**. Please note that even if you unsubscribe from research communications, you will still receive essential service-related emails.  

<br></br>

For these purposes, we may share your personal data with third-party providers that support us in managing, automating, or analyzing research activities. For more information on how we protect your data in this context, please see **Section 8**.  

<br></br>

For the processing of this personal data, we rely on your consent.

<br></br>



### **7. If you participate in the Weaviate Certification Program**



**a) General Program Information**

If you choose to participate in the Weaviate Certification Program, we process the following personal data, for the following purposes and on the following legal basis:

<br></br>

|                                                                                                          |                                                                             |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **Type of data**                                                                                         | **Purposes**                                                                |
| We collect your name and contact details (e.g., email address).           | To communicate with you regarding the certification program and related activities. To send you exam invitations, exam schedules, and registration details. To deliver your digital credential (e.g., badge and certificate).            |
| We collect your timezone.                                                 | To schedule exams and communications in accordance with your local time.                                                                                                                                                                   |
| We collect your exam details and results.                                 | To administer exams, verify your participation and performance, analyze anomalies, improve provided content and materials, and issue certifications accordingly.                                                                            |

<br></br>

For these purposes, we may share your personal data with third-party providers that support us in managing certification activities:

- **Synap**: to invite you to exams, deliver and manage assessments, verify your participation and performance, and analyze usage and anomalies.  
- **Zapier**: to support workflow automation related to exam scheduling, notifications, and credential delivery.  
- **Credly**: to issue, manage, and validate digital badges and certificates.  
- **HubSpot**: to analyze participation and performance of the program, and manage communications regarding the certification program and related activities.  

<br></br>

**b) Weaviate Exams and Remote Proctoring**

When you register for and take an exam through our platform, we work with trusted service providers who deliver remote proctoring and security services on our behalf.  

Proctoring is the remote monitoring of an online exam, usually by recording a combination of your computer screen, webcam, and microphone for the duration of your exam.  

We remain the controller of your personal data, and video proctoring of exams is optional. Our service providers act strictly as processors and process your data only in accordance with our instructions.  

<br></br>

|                                                                                                          |                                                                             |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **Type of data**                                                                                         | **Purposes**                                                                |
| Identity information (e.g., your name, user account details, ID document for verification).        | Verify your identity and eligibility to take the exam.                                                                                |
| Video and audio recordings of you and your surroundings during the exam session.                   | Ensure the integrity and fairness of the examination process; detect and prevent cheating or misconduct.                              |
| Technical information (e.g., IP address, device/browser information, internet connection speed).   | Verify exam conditions and maintain security of the examination process.                                                               |
| Activity data related to the exam (e.g., responses, time spent, potential integrity flags).        | Provide exam results and certification.                                                                                                |

<br></br>

For more information on how we protect your data in this context, please see **Section 8**.  

Please note that some of these third-party providers may process your personal data outside the EU/EEA. Where this is the case, we ensure that appropriate safeguards (such as the European Commission’s Standard Contractual Clauses) are in place to protect your data in accordance with applicable data protection laws.  

You may object to the use of your personal data for certification purposes at any time (see **Section 10**). Please note, however, that if you withdraw your consent, you may no longer be able to participate in the certification program or receive its associated credentials.  

<br></br>

For the processing of this personal data, we rely on your consent.  

<br></br>


### **8. What parties have access to your personal data?**

<br></br>

We may disclose your personal data or make your personal data available to third parties for the purposes mentioned above. This disclosure includes the following third parties for the following purposes:

<br></br>

- Sendgrid, for helping us with organizing, automating, and analyzing our mailings;

- Hubspot, for customer relationship management and marketing automation;

- Beehiiv, for sending our newsletter;

- Zendesk, for technical support inquiry management and communications;

- Stripe, for payment processing;

- Google, for email, document storage, data warehousing, and storing and analysing telemetry data;

- Zapier, for workflow automation.

- Zoom, for hosting online events and webinars;

- Cloud providers (such as AWS and GCP), for sharing cloud metadata collected via the telemetry function of our open-source database (see Section 2(a)), to enable them to contact you regarding Weaviate support, maintenance, or hosting services.

- Condens, for securely storing and analyzing UX research sessions, managing participant information, and organizing research findings.


These third parties may be located outside the European Economic Area. The regulations in these countries do not always provide the same level of protection of personal data as the regulations in the Netherlands. Where required, Weaviate takes appropriate measures to comply with the requirements that the applicable privacy regulations impose on the international transfer of personal data.

<br></br>

We may, for instance, conclude so-called European Model Agreements for the transfer of personal data with our service providers. We may also supply personal data to recipients established in the US if they have a valid EU-US Data Privacy Framework certification. 

<br></br>

### **9. How do we secure your personal data and how long do we retain it?**

Weaviate has implemented various measures to protect your personal data. For instance, our internal procedures concerning your personal data are compliant with our internal security policy, we have obtained and commit to obtaining various data security certifications (such as SOC2 Type 1, SOC2 Type 2, and ISO27001), and we use end-to-end encryption to protect any stored personal data.

<br></br>

We retain your personal data for a period of 5 years or as long as required to realize the objectives as described in this privacy policy. Telemetry reports from the open-source database (Section 2(a)) are retained for [two years]; the IP address in each report is deleted after six months. If we no longer require personal data, then we delete this personal data or anonymize it in order that they can no longer be linked to you.

<br></br>

### **10. Your rights and how to exercise them **

You may contact legal@weaviate.io to exercise any of the rights you are granted under applicable personal data protection legislation, including the following rights:

<br></br>

**a. The right to access:** you may ask us whether or not we process any of your personal data and, if so, receive a copy of such personal data. When complying with an access request, we will also provide you with additional information, such as the purposes of the processing, the categories of personal data concerned as well as any other information necessary for you to exercise the essence of this right; 

<br></br>

**b. The right to rectification:** you have the right to have your data rectified in case of inaccuracy or incompleteness. Upon request, we will correct inaccurate personal data about you and, taking into account the purposes of the processing, complete incomplete personal data, which may include the provision of a supplementary statement; 

<br></br>

**c. The right to erasure**: you also have the right to have your personal data erased, which means the deletion of your data by us and, where relevant, any other controller to whom we have disclosed your data. Erasure of your personal data only finds place in certain cases, prescribed by law, and listed under article 17 of the GDPR. This includes situations where your personal data are no longer necessary in relation to the initial purposes for which they were processed as well as situations where they were processed unlawfully;

<br></br>

**d. The right to restriction of processing:** you have the right to ask us to restrict the processing of your personal data, which means that we suspend the processing of your data for a certain period of time. Circumstances which may give rise to this right include situations where the accuracy of your personal data was contested but some time is needed for us to verify their (in)accuracy. This right does not prevent us from continuing to store your personal data. We will inform you before the restriction is lifted;

<br></br>

**e. The right to data portability:** under certain circumstances, you may request us to provide you with your personal data in a structured, commonly used, and machine-readable format and to have such data transmitted directly to another controller, where technically feasible. Upon request and where this is technically feasible, we will transmit your personal data directly to the other controller; and

<br></br>

**f. The right to object:** you also have the right to object to the processing of your personal data, which means you may request us to no longer process your personal data. This only applies in case the ‘legitimate interests’ ground (including profiling) constitutes the legal basis for processing (which is indicated above. 

<br></br>

Please note that we may require you to provide additional information to verify your identity before responding to your request. Furthermore, there may be situations where we are lawfully entitled to deny or restrict your rights described in this Section. In any case, we will carefully assess whether such an exemption applies and inform you accordingly. We may, for example, deny your request for access when necessary to protect the rights and freedoms of other individuals or refuse to delete your personal data in case the processing of such data is necessary for compliance with legal obligations. The right to data portability, for example, does not apply in case the personal data was not provided by you or if we process the data not on the basis of your consent or for the performance of a contract.

<br></br>

### **11. How to contact us**

You can always contact us if you have any questions, remarks, or complaints in relation to this privacy policy. For any such questions, remarks, or complaints, please contact legal@weaviate.io.

<br></br>

If you have any unresolved concerns, you have the right to lodge a complaint with the Dutch Data Protection Authority (_Autoriteit Persoonsgegevens_).

<br></br>

### **12. COOKIE POLICY OF WEAVIATE B.V.**



This is the cookie policy of Weaviate B.V. (“**Weaviate**”, “**we**”, and “**our**”). This document explains how Weaviate uses cookies and similar technologies when you visit our websites. It provides information on what cookies are, why we use them, and how you can control their usage.

<br></br>

### **12.1. What are cookies?**

A cookie is a small file containing a string of characters stored on your device when you visit a website. Cookies enable websites to recognize your device and collect information about your browsing behavior. They may include details such as your IP address, device type, and pages visited.

We use session cookies (deleted when you close your browser) and persistent cookies (which remain for a predefined period). Cookies set by us are called "first-party cookies," while those set by external providers are "third-party cookies."

<br></br>

### **12.2. Types of cookies we use**

We use various types of cookies for different purposes:

- **Strictly Necessary Cookies**: Required for security and essential site functions.
- **Functional Cookies**: Enhance website usability and user experience.
- **Analytics Cookies**: Gather aggregated information about website usage.
- **Social Media Cookies**: Allow integration with third-party platforms like YouTube.
- **Advertising Cookies**: Deliver relevant ads and measure campaign performance.

You can manage your cookie preferences via the "Cookie Settings" menu.

<br></br>

### **12.3. How can you control cookies?**

Upon your first visit, we seek consent for analytics, advertising, and social media cookies. You can withdraw consent or adjust settings anytime in the "Cookie Settings" menu.

You may also configure your browser settings to block or delete cookies. However, doing so may affect website functionality.

For more details on managing cookies, visit:
- [Your Online Choices](http://www.youronlinechoices.com)
- [About Ads](http://www.aboutads.info/choices/)

For additional inquiries, contact us at finance@weaviate.io.

<br></br>


### **12.4. Amendments**

This cookie policy was last updated in **February 2024**. We may revise this policy periodically and inform you of significant changes.

<br></br>



### **12.5. Cookie Declaration**

import CookieDeclaration from '/src/components/CookieDeclaration';

<CookieDeclaration />

</div>
