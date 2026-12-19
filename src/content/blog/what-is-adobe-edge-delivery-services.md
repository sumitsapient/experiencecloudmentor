---
title: "What Is Adobe Edge Delivery Services (EDS)? Beginner's Guide"
slug: "what-is-adobe-edge-delivery-services"
description: "What Adobe Edge Delivery Services (EDS) is, how it relates to AEM Sites, how authoring, blocks and GitHub fit together, and how to get started in 2026."
author: "Sumit Yadav"
publishDate: 2026-12-19
tags: ["EDS", "AEM"]
featured: false
sources:
  - { title: "aem.live: Frequently Asked Questions", url: "https://www.aem.live/docs/faq" }
  - { title: "aem.live: Developer Tutorial", url: "https://www.aem.live/developer/tutorial" }
  - { title: "aem.live: Where to author your site", url: "https://aem.live/docs/authoring-guide" }
  - { title: "Adobe Experience League: Edge Delivery Services overview", url: "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/overview" }
faqs:
  - question: "What does EDS stand for in Adobe?"
    answer: "EDS stands for Edge Delivery Services. It is the part of Adobe Experience Manager that publishes websites as lightweight HTML served from the edge, with front-end code managed in GitHub. It was developed under the internal project names Franklin and Helix."
  - question: "Is Edge Delivery Services part of AEM?"
    answer: "Yes. Adobe describes Edge Delivery Services as part of Adobe Experience Manager, and the aem.live FAQ states that it is part of AEM Sites and requires an AEM Sites license. Development access is free, so you can build and try a project before licensing it for production."
  - question: "Is EDS headless?"
    answer: "No. Adobe's own FAQ says Edge Delivery Services is not a headless CMS but the head: it renders and delivers the website. Content comes from a source such as documents, Experience Workspace or AEM with the Universal Editor."
  - question: "Do I need Java for EDS?"
    answer: "No. EDS projects are built with HTML, CSS and JavaScript in a GitHub repository. Java, OSGi and HTL are only needed if you also work on a traditional AEM Sites implementation."
  - question: "Is Edge Delivery Services the same as Franklin or Helix?"
    answer: "Yes. Franklin and Helix were internal Adobe project names for the work that became Edge Delivery Services, which Adobe officially introduced as part of AEM in October 2023. You may still see the names in older articles, repositories and URLs."
  - question: "Can I use React with Edge Delivery Services?"
    answer: "The aem.live FAQ says EDS supports integrating frameworks such as React, Angular, Vue and Svelte. Adobe recommends plain JavaScript and CSS for most blocks because extra framework code makes it harder to keep pages fast."
  - question: "Does EDS have content approval workflows?"
    answer: "Not built in. The aem.live FAQ says EDS does not provide built-in content approval workflows. Teams use the workflow features of their content source, such as AEM or SharePoint, or build their own process."
  - question: "Is Edge Delivery Services free?"
    answer: "Development access is free according to the aem.live FAQ, but running a production site requires an AEM Sites license. Adobe does not publish list prices, so pricing comes from your Adobe account team."
---

**Adobe Edge Delivery Services (EDS) is the part of Adobe Experience Manager that turns authored content into fast, lightweight web pages served from the edge, with front-end code managed in a GitHub repository.** It was built under the internal names Franklin and Helix, and it is licensed as part of AEM Sites.

If you have seen "Adobe EDS", "AEM EDS", "AEM Edge Delivery" or "AEM Live" in job posts or project plans, they all point to the same thing. This guide explains what it is in plain terms, then sends you to deeper posts when you are ready.

## What is Edge Delivery Services in simple terms?

EDS is a way to build and run a website where three things are kept apart:

- **Content** lives where authors are comfortable: documents, spreadsheets, a visual editor, or AEM.
- **Code** lives in a GitHub repository as plain HTML, CSS and JavaScript.
- **Delivery** is handled by Adobe's service, which combines the two and serves clean HTML from the edge, close to the visitor.

Think of it like a printing press that only needs two inputs: a manuscript from the editor and a page design from the designer. Neither has to understand the other's tools, and the press does the assembly.

Compared with traditional AEM Sites, there is no Java rendering on a publish server for each page and no Dispatcher in the public request path. Adobe's Experience League overview describes EDS as replacing AEM Publish and Dispatcher for the sites that use it. It is not a CDN replacement. It works with your own CDN or the Adobe-managed CDN.

## What does EDS stand for, and what were its old names?

EDS stands for **Edge Delivery Services**. The name you see depends on when the article you are reading was written:

| Name | What it refers to |
| --- | --- |
| Project Helix | Early internal name for the architecture |
| Project Franklin / AEM Franklin | Internal name for the initiative, widely used in 2022–2023 |
| Edge Delivery Services | The official name since Adobe introduced it as part of AEM in October 2023 |
| aem.live / "AEM Live" | The documentation site and the production domain (`*.aem.live`) |
| hlx.page / hlx.live | Older preview and live domains, being phased out in favour of `aem.page` and `aem.live` |

The aem.live FAQ confirms that Franklin and Helix were internal project names. "AEM Live" is not a separate product, just the name people give it after the domain.

## Is Edge Delivery Services part of AEM?

Yes. Adobe's documentation describes Edge Delivery Services as part of Adobe Experience Manager, and the aem.live FAQ is specific: EDS is part of AEM Sites and requires an AEM Sites license. Development access is free, so a developer can build a project and preview it before anyone signs a contract.

In practice this means:

- An organisation licensed for **AEM Sites as a Cloud Service** can deliver sites through EDS, through traditional AEM publishing, or both.
- EDS and traditional AEM pages can coexist on the same domain, which makes gradual migration possible.
- If you author with AEM and the Universal Editor, you use an **AEM as a Cloud Service** author environment as the content source and EDS for delivery.

Licensing details and pricing are agreed with Adobe and are not published. If you need a firm answer for your organisation, check your contract or ask your Adobe account team.

For the wider platform, see [AEM as a Cloud Service architecture](/blog/aem-as-a-cloud-service-architecture/).

## How do authors create content in EDS?

This is where EDS differs most from traditional AEM. There is more than one way to author, and the choice is about people and governance, not technology. The aem.live authoring guide lists these options:

| Authoring option | What authors use | Good fit for |
| --- | --- | --- |
| Experience Workspace | A browser-based, document-style visual editor with an AI assistant | New projects that want document-style editing with little training |
| Microsoft SharePoint | Word documents and Excel sheets | Teams already working in Microsoft 365 |
| Google Drive | Google Docs and Sheets | Teams already working in Google Workspace |
| AEM with the Universal Editor | WYSIWYG, in-context editing in AEM Sites | Teams that need AEM governance, structured content and AEM Assets |

### Document-based authoring

With document-based authoring, a page is a document. A heading in Word or Google Docs becomes a heading on the page. A table whose first row names a block, such as "Cards" or "Columns", becomes that block. Spreadsheets hold structured data such as redirects, metadata, navigation lists or simple data feeds.

Authors need almost no training, which is the point. The trade-off is that structure depends on authors following conventions, and approval workflows are not built in.

### Experience Workspace

Experience Workspace is Adobe's newer authoring surface for EDS. Adobe describes it as a place where people and AI agents collaborate to build and edit pages, and the Experience League overview now presents it as the default for new projects. It is new and still evolving, and setup is controlled by project configuration, so check the current aem.live documentation and your license before planning around it.

### WYSIWYG authoring with the Universal Editor

If your organisation already runs AEM as a Cloud Service, authors can edit EDS pages in AEM with the Universal Editor. They click directly on the rendered page and edit text, images and block properties in context. Content is stored in AEM, so you keep AEM's permissions, workflows, translation tools and Assets integration. The aem.live guide notes that this is not the classic AEM Page Editor experience, so expect some author training.

Our [AEM Universal Editor tutorial](/blog/aem-universal-editor-tutorial/) explains how pages are instrumented for in-context editing.

## What are blocks in Edge Delivery Services?

Blocks are the reusable building pieces of an EDS page, roughly what components are in traditional AEM. A hero, a set of cards, an accordion, tabs or a carousel are all blocks.

Each block has:

- an **authored structure**, such as a table in a document or a block in the Universal Editor;
- a **JavaScript file** that receives the block's HTML and decorates it;
- a **CSS file** that styles it.

Block code sits in the `blocks` folder of your repository and loads only on pages that use it. Adobe maintains a Block Collection of common blocks to use as blueprints. Its own FAQ notes that EDS does not support nested blocks, to keep authoring simple.

How blocks are decorated, and how sections and metadata work, is covered in [AEM Edge Delivery Services architecture](/blog/aem-edge-delivery-services-architecture/).

## How does the GitHub code workflow work?

Every EDS site has a GitHub repository, and that repository is the source of truth for code. The usual pieces are:

- **The boilerplate.** You start a project from Adobe's `aem-boilerplate` template on GitHub. It ships with default content handling and a few essential blocks such as Hero, Columns, Cards, Header and Footer. AEM-authored projects start from a separate boilerplate described in Adobe's getting-started guide for AEM authoring.
- **The AEM Code Sync app.** A GitHub App you install on the repository. When you push, it syncs your code to the service, so there is no build pipeline to configure for basic delivery.
- **Branch-based URLs.** Each branch gets its own preview and live URLs in the pattern `https://<branch>--<repo>--<owner>.aem.page/` for preview and `.aem.live/` for live. A feature branch can be reviewed on a real URL before you merge.
- **The AEM CLI.** `npm install -g @adobe/aem-cli`, then `aem up` in the repo, starts a local development server at `http://localhost:3000/` that proxies content and reloads as you edit code.
- **The Sidekick.** A browser extension for Chrome and Chromium-based browsers. Authors use it to open the source document, preview a page, publish it and unpublish it.

Code releases are pull requests and merges. Content changes are preview and publish. The two move independently, which is why an author can fix a typo without waiting for a developer release.

## Why is Edge Delivery Services so fast?

Speed is a design goal, not an afterthought. Adobe's overview says Edge Delivery "enables every developer to achieve a 100 lighthouse score", and the aem.live FAQ says every EDS site can and should score 100 in Lighthouse.

Where the speed comes from:

- **Simple HTML at the edge.** Pages are served as cacheable, semantic HTML rather than assembled on a server for each request.
- **Small, staged loading.** Adobe's "Keeping it 100" guidance splits loading into eager (what is needed for the largest contentful paint), lazy (the rest of the project's own code) and delayed (third-party and consent-dependent scripts such as martech).
- **No heavy framework by default.** Blocks are plain JavaScript and CSS. Frameworks such as React can be integrated, but Adobe advises keeping most blocks plain.
- **Performance checks in the workflow.** The boilerplate's recommended setup runs PageSpeed Insights on pull requests and flags changes that drop the score.

A perfect lab score is a starting point, not a guarantee. Large images, tag managers, chat widgets and consent tools can still slow a real site. Measure Core Web Vitals on real pages in your key markets. If you add Adobe analytics or personalization, load it in the delayed phase where possible; our [Web SDK with Tags guide](/blog/implement-adobe-web-sdk-with-tags/) covers the implementation side.

## What is EDS good for, and what is it not?

**Good fits:**

- marketing sites, campaign pages, product and brand sites, blogs and documentation, where speed and content velocity matter;
- new sites or redesigns, where there is no legacy component library to carry over;
- teams whose authors are happier in Word or Google Docs than in a CMS;
- organisations that want front-end developers, not Java specialists, to own the site.

**Limitations to plan for:**

- **No built-in approval workflow.** The aem.live FAQ says so directly. Use AEM authoring, SharePoint features or your own process if you need sign-off.
- **No nested blocks.** Complex layouts need to be modelled differently.
- **Redirects.** The redirects spreadsheet supports 301s only. Other redirect types belong at the CDN.
- **Server-side logic.** EDS is not an application server. Logins, protected data, search back ends and commerce need APIs or other services.
- **Document discipline.** With document-based authoring, structure depends on authors following conventions.
- **No Internet Explorer support.**

None of these rule EDS out, but they need an owner in the project plan.

## When should you use Edge Delivery Services with AEM Sites?

In short: EDS is usually the right default for new, performance-led sites. Traditional AEM Sites still earns its place where you need deep workflows, heavy integrations or complex component logic. Many organisations run both, and EDS can use AEM as its content source through the Universal Editor.

The full decision guide, including migration and international delivery, is in [AEM vs Edge Delivery Services: when to use each](/blog/aem-vs-edge-delivery-services/). If you are comparing AEM Cloud Service with on-premise AEM at the same time, see [AEM Cloud Service vs AEM 6.5](/blog/aem-cloud-service-vs-aem-6-5/).

## What skills does an EDS developer need?

Less specialist knowledge than traditional AEM, but solid fundamentals:

- **Semantic HTML, modern CSS and plain JavaScript.** Blocks are DOM decoration, so you need to be comfortable with the DOM without a framework doing it for you.
- **Git and GitHub.** Branches, pull requests and code review are the release process.
- **Web performance.** Core Web Vitals, image handling, loading order and third-party script control.
- **Content modelling.** Designing block structures that authors can fill in correctly.
- **Accessibility and SEO basics.** Headings, alt text, metadata, sitemaps and redirects.
- **APIs and integration.** Calling services from the browser safely, without exposing secrets.
- **AEM authoring knowledge, if relevant.** For Universal Editor projects, you also need to understand AEM content, component models and the author environment.

You do not need Java, OSGi or HTL for EDS itself. If you want the wider AEM career path, [how to become an AEM developer](/blog/how-to-become-an-aem-developer/) covers both sides.

## Edge Delivery Services glossary

| Term | Meaning |
| --- | --- |
| EDS | Edge Delivery Services, Adobe's edge-based web delivery for AEM Sites |
| aem.live | Adobe's EDS documentation site, and the domain for live sites |
| `.aem.page` / `.aem.live` | Preview and live URL domains for a branch |
| Block | A reusable page feature with its own JavaScript and CSS |
| Block Collection | Adobe's set of common blocks used as starting blueprints |
| Boilerplate | The GitHub template repository a new EDS project starts from |
| AEM Code Sync | GitHub App that syncs repository code to the service |
| Sidekick | Browser extension for editing, previewing and publishing pages |
| AEM CLI | Command-line tool; `aem up` runs a local development server |
| Section | A part of a page that groups content and can carry styling metadata |
| Metadata block | A block that sets page-level values such as title and description |
| Document-based authoring | Authoring in Word, Google Docs, SharePoint or Google Drive |
| Experience Workspace | Adobe's newer browser-based authoring surface for EDS |
| Universal Editor | AEM's WYSIWYG, in-context editor for AEM-authored EDS sites |
| Preview / Publish | Moving content to the preview URL, then to the live site |
| Eager / Lazy / Delayed | Adobe's three-phase loading pattern for performance |

## How do you get started with Edge Delivery Services?

The fastest route is Adobe's own tutorial on aem.live. In outline:

1. Create a repository from the `adobe/aem-boilerplate` template on GitHub.
2. Install the AEM Code Sync GitHub App on that repository only.
3. Set up a content source, following the tutorial's current instructions.
4. Install the AEM Sidekick extension in Chrome.
5. Install the AEM CLI, clone the repo and run `aem up` to develop locally.
6. Edit a block in the `blocks` folder, preview a page, push a branch and check its `.aem.page` URL.

You can do all of this with free development access. If your team will author in AEM, follow Adobe's getting-started guide for AEM authoring with Edge Delivery Services instead, because it uses a different boilerplate and an AEM as a Cloud Service environment.

After the tutorial, read the [architecture post](/blog/aem-edge-delivery-services-architecture/) to understand what happens on each request, then build one real block from your own design system.

## Where to start

If you want a guided path, our [Edge Delivery Services course](/courses/eds/) covers project setup, blocks, authoring options, performance and migration from traditional AEM, with hands-on exercises. For a team weighing EDS for a specific site, [get in touch](/contact/).
