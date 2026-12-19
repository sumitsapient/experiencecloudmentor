---
title: "Adobe Target Tutorial for Beginners: Your First A/B Test"
slug: "adobe-target-tutorial-for-beginners"
description: "A hands-on Adobe Target tutorial: how Target fits with Analytics and AEP, activity types, and a step-by-step first A/B test from setup and QA to reporting."
author: "Gaurav Agarwal"
publishDate: 2026-12-19
tags: ["Adobe Target"]
featured: false
sources:
  - title: "Adobe Experience League: Create an A/B Test"
    url: "https://experienceleague.adobe.com/en/docs/target/using/activities/abtest/create/test-create-ab"
  - title: "Adobe Experience League: Goals and settings (A/B Test)"
    url: "https://experienceleague.adobe.com/en/docs/target/using/activities/abtest/create/ab-goals-and-settings"
  - title: "Adobe Experience League: Activity QA"
    url: "https://experienceleague.adobe.com/en/docs/target/using/activities/activity-qa/activity-qa"
  - title: "Adobe Experience League: How long should you run an A/B test?"
    url: "https://experienceleague.adobe.com/en/docs/target/using/activities/abtest/sample-size-determination"
faqs:
  - question: "Is Adobe Target easy to learn for beginners?"
    answer: "The interface is approachable: a marketer can build a simple A/B test in the Visual Experience Composer in an afternoon. The harder parts are implementation, audience design, and reading results correctly, which is where most beginners need practice."
  - question: "Do I need to know JavaScript to use Adobe Target?"
    answer: "Not for building basic activities in the Visual Experience Composer. You do need JavaScript, or a developer, for implementation, custom code offers, single-page applications, profile scripts, and debugging delivery problems."
  - question: "Should I implement Adobe Target with at.js or Web SDK?"
    answer: "For new implementations, use Experience Platform Web SDK deployed through Adobe Experience Platform Tags, with Target enabled on a datastream. at.js is the older Target-specific library and is still documented, but Adobe's unified path for web data collection and personalization is Web SDK."
  - question: "How long should an Adobe Target A/B test run?"
    answer: "Calculate the required sample size before launch and run until you reach it, rounded up to whole weeks. Adobe treats a manual A/B test as a fixed horizon test and recommends at least 95% confidence and 80% statistical power."
  - question: "What is A4T in Adobe Target?"
    answer: "A4T, Analytics for Target, makes Adobe Analytics the reporting source for a Target activity. Analytics metrics and segments are then used to analyze results, and the reporting source cannot be changed after the activity goes live."
  - question: "Can I preview an Adobe Target activity before it goes live?"
    answer: "Yes. Activity QA gives you a QA link for each experience. QA traffic is kept separate from live reporting for Target-reported activities, but for A4T activities QA hits go to the same report suite as live data."
  - question: "Is there an Adobe Target certification?"
    answer: "Yes. Adobe offers Adobe Target certifications for business practitioners at more than one level. Exam names, codes, fees, and formats change, so check Adobe's certification catalog on Experience League for the current details before you book."
---

**Adobe Target is Adobe's testing and personalization application: it decides which version of a page, component, or offer each visitor sees, and measures which version performs better. The fastest way to learn it is to implement it through Web SDK, then build and QA one simple A/B test end to end.**

This tutorial walks through exactly that. It assumes you have access to a Target environment (or are working alongside someone who does) and that you know your way around a browser's developer tools. No prior Target experience is needed.

## What is Adobe Target?

Target answers one question on every eligible request: *which experience should this visitor get right now?* An experience might be a different hero banner, a reordered form, a new call-to-action label, or a set of product recommendations.

Target does this through **activities**. Each activity defines the experiences, who qualifies (the audience), how traffic is split, and what success looks like (the goal metric). Target then delivers content and keeps score.

Think of it like a traffic controller standing at a fork in the road. Analytics tells you how many cars went down each road and where they ended up. Target decides which road each car takes in the first place.

### How Target fits next to Adobe Analytics and AEP

| Product | Main job | How it relates to Target |
| --- | --- | --- |
| Adobe Analytics / Customer Journey Analytics | Measure behavior across the site and over time | Can act as the reporting source for Target activities (A4T), so test results use the same metrics as the rest of the business |
| Adobe Experience Platform (AEP) | Collect data and build unified profiles and audiences | AEP audiences can be shared to Target for targeting; Web SDK sends data through the AEP Edge Network |
| Real-Time CDP | Activate profiles and audiences to destinations | Supplies richer audiences than Target can build from on-site behavior alone |
| Adobe Target | Decide and deliver experiences, and test them | Executes the decision in the page or app |

If those platform boundaries are fuzzy, the [AEP, RTCDP, and AJO overview](/blog/aep-rtcdp-ajo-explained/) explains where each sits.

## How do you implement Adobe Target?

You can't build a meaningful test until Target is actually on the page. There are three routes you'll hear about:

- **Experience Platform Web SDK (alloy.js), deployed through Tags.** This is the path to choose for new web implementations. One library sends data through the AEP Edge Network to Target, Analytics, and AEP based on a **datastream** configuration. Target must be enabled on that datastream.
- **at.js.** The older, Target-specific JavaScript library. It is still documented and many sites run it, but Adobe describes Web SDK as its unified approach for web, and it publishes a migration guide from at.js 2.x. Don't start new work on at.js unless you have a specific, documented reason.
- **Server-side and mobile SDKs.** Adobe publishes Target SDKs for Node.js, Java, .NET, and Python (including on-device decisioning), and Target runs in mobile apps through the AEP Mobile SDK. If you searched for "Adobe Target SDK", these are what you're after, but beginners should learn the web flow first.

For the Web SDK route, three posts cover the groundwork:

1. [Configure an AEP datastream step by step](/blog/configure-aep-datastream-step-by-step/), including the Target section (optional property token and Target environment ID).
2. [Implement Adobe Web SDK with Tags](/blog/implement-adobe-web-sdk-with-tags/), to get the library firing on every page.
3. [Run Adobe Target activities with Web SDK](/blog/adobe-target-activities-with-web-sdk/), covering decision scopes, rendering, and display notifications.

One practical tip: use a separate Target environment ID for development and staging datastreams. If your dev site points at a production datastream, QA traffic and real traffic get mixed up in ways that are painful to untangle later.

## Which Adobe Target activity types should you know?

Target has several activity types. As a beginner you'll spend most of your time in A/B Test and Experience Targeting, but you need to recognize the rest.

| Activity type | What it does | Use it when |
| --- | --- | --- |
| A/B Test (manual) | Splits traffic between experiences by fixed percentages | You want a clean, statistically sound comparison and can wait for the planned sample size |
| Auto-Allocate | Shifts more traffic toward the better-performing experience as the test runs | You care more about capturing the lift quickly than about precise measurement of every experience |
| Auto-Target | Uses machine learning to pick the best experience for each individual visitor | You have several designed experiences and enough traffic for the model to learn |
| Automated Personalization | Combines offers across locations and learns which combination suits each visitor | You have a pool of offers and want the algorithm to assemble the combinations |
| Experience Targeting (XT) | Delivers a specific experience to a specific audience using rules | You already know who should see what, such as returning customers or a region |
| Multivariate Test (MVT) | Tests combinations of changes across several page elements | You want to know which element drives the result, and you have high traffic |
| Recommendations | Shows products or content selected by algorithms such as "people who viewed this viewed that" | You run a catalog or content library and need item-level suggestions |

Auto-Target, Automated Personalization, and Recommendations are part of Target Premium. Check your contract before you plan a roadmap around them.

Auto-Allocate and Auto-Target show up inside the A/B Test workflow as traffic allocation methods, which is why the first activity you create is worth learning thoroughly.

## How do you create your first A/B test in Adobe Target?

Here's the scenario we'll use: a training site wants to know whether changing the homepage call-to-action from "View courses" to "See the course schedule" increases clicks through to the course pages.

Keep the first test this small. One change, one goal, one audience. You're learning the workflow, not redesigning the site.

### Start the activity and pick a composer

1. Go to **Activities**, click **Create Activity**, and choose **A/B Test**.
2. Choose the composer:
   - **Visual Experience Composer (VEC)**: loads your page and lets you click elements to edit text, swap images, rearrange, or insert content. Best for marketers and simple changes.
   - **Form-Based Experience Composer**: you choose a location (an mbox or a Web SDK decision scope) and attach an offer, such as an HTML or JSON offer. Best for single-page apps, server-side delivery, mobile, or anything the VEC can't load.
3. If you have Target Premium, choose the **workspace**.
4. Enter the **activity URL** (your homepage) and click **Create**.
5. Rename the activity right away with a name your team can scan, for example `HP | CTA label | A/B | 2026-12`.

If the page doesn't load properly in the VEC, the usual causes are security headers that block the page from loading in a frame, a login wall, or a browser that needs Adobe's Visual Editing Helper extension. Fix that before going further.

### Step 1: Experiences

The guided workflow has three steps: **Experiences**, **Targeting**, and **Goals & Settings**.

**Experience A** is the control. Leave it untouched. **Experience B** is where you make your change: click the call-to-action button, choose to edit the text, and enter "See the course schedule".

Two habits to build now:

- Give each experience a clear name ("Control", "Schedule CTA") so reports are readable.
- Change only what the hypothesis is about. If you also change the button colour, you won't know which change caused the result.

### Step 2: Targeting

This step sets who enters the activity and how traffic is split.

- **Audience.** The default is **All Visitors**. For a first test that's usually fine. You can replace it with a saved audience or create one, for example "Visitors from India" or "New visitors". Narrow audiences mean less traffic and longer tests.
- **Visitor percentage.** The share of qualifying visitors who enter the activity. 100% is normal unless you need to limit exposure.
- **Traffic allocation method.** Choose **Manual (Default)** and split 50/50. The other options are **Auto-Allocate to best experience** and **Auto-Target for personalized experiences**, which turn the activity into an Auto-Allocate or Auto-Target activity.

Click **Next**.

### Step 3: Goals & Settings

This is where most beginner mistakes happen, so slow down.

**Activity settings**

- **Objective**: optional, but write the hypothesis here. "Changing the CTA to mention the schedule will increase clicks to course pages."
- **Priority**: decides which activity wins when two activities compete for the same location and audience. The default scale is **Low**, **Medium**, and **High**; admins can switch on a fine-grained 0–999 scale.
- **Duration**: start when activated or at a set date and time; end when deactivated or at a set date and time.

**Reporting settings**

- **Reporting source**: **Adobe Target**, **Adobe Analytics** (Analytics for Target, or A4T), or **Adobe Customer Journey Analytics**, depending on what your organization has set up.
  - With **Adobe Target** as the source, you define the goal metric and any additional metrics inside Target.
  - With **Adobe Analytics**, you pick a report suite and analyze results with Analytics metrics and segments. Some Target-side settings, including advanced metric settings and reporting audiences, are not available because Analytics handles them.
  - You **cannot change the reporting source after the activity goes live**. Decide before you activate.
- **Goal metric**: the primary metric decides the winner. For our scenario, choose **Conversion** and define it as clicking the CTA or viewing a course page. Avoid vague goals such as "any page view".
- **Additional metrics**: add guardrails, such as contact form submissions, to make sure the winning label doesn't hurt something downstream.
- **Statistical methodology**: for A/B activities with a Conversion primary goal, Target lets you choose between **Bayesian** and **Welch's t-test (Frequentist)**. Revenue and Engagement goals always use Welch's t-test. If your team doesn't have a reason to switch, keep whatever your organization standardizes on so results are comparable across tests.

Click **Save & Close**. The activity stays inactive until you activate it.

## How do you QA an Adobe Target activity before going live?

Never activate an untested activity. Target's **Activity QA** feature exists for exactly this.

1. Open the activity's **Overview** page and find the QA links. There is one link per experience.
2. Open each link in a fresh browser session. You stay in QA mode as you browse until the session ends or you exit QA mode.
3. Check that the right experience renders, that there is no visible flicker of the original content, and that the goal metric fires when you click the CTA.
4. Inspect the network request. With Web SDK, look for the `interact` call to the Edge Network and the propositions in the response. The [Adobe Experience Platform Debugger guide](/blog/web-sdk-debugging-adobe-experience-platform-debugger/) shows what to look for.

Two QA settings matter:

- **Match audience rules to see experiences.** When on, testers must qualify for the audience. Turn it on if you want to test targeting itself.
- **Show default content for all other activities.** When on, your activity is previewed in isolation. When off, normal priority rules apply, which is a realistic way to check for collisions.

A few caveats from Adobe's documentation:

- QA links don't expire and don't need resending after you edit the activity. Applying a different audience from the Audience Library does generate a new link.
- For Target-reported activities, QA traffic is kept apart from live data (you can view it by choosing **QA Mode Traffic** in report settings). For **A4T activities, QA hits go to the same report suite as live data**, so tell your analytics team or filter it out.
- If your activity uses a "URL is" condition, the parameters Activity QA appends can stop it matching.

## How do you read Adobe Target reports and know when to stop a test?

Once QA passes, activate the activity. Then the hard part begins: leaving it alone.

### Plan the duration before launch

Adobe describes a manual A/B test as a **fixed horizon test**. You decide the sample size in advance and run until you reach it. Adobe's guidance is to use a **95% confidence level and 80% statistical power** as a baseline, and its own docs recommend always using 95% confidence or above. Target provides a sample size calculator to estimate how many visitors you need based on your baseline conversion rate and the smallest lift you care about.

Round the duration up to **whole weeks**. Traffic on Monday behaves differently from Saturday. A test that needs 10 days should run for two weeks.

### What the report shows

With Target as the reporting source, the report shows each experience's visitors, conversions, conversion rate, **lift** compared with the control, and a **confidence** figure (or Bayesian equivalents if you chose that method).

- **Lift** is the relative difference against the control. A 3% conversion rate against 2.5% is a 20% lift.
- **Confidence** tells you how unlikely it is that you'd see a difference this large if the experiences actually performed the same. It is not "the probability that B is better", though it's often misread that way.
- Look at the **confidence interval** for lift, not just the headline number. A lift of "+20%" with an interval from −5% to +45% is not a result you should ship on.

### When to stop

Stop when you reach the planned sample size and duration, not when the report first shows high confidence. Adobe's docs warn that watching a test until it turns significant badly underestimates the uncertainty, and that is how teams ship "winners" that vanish a month later.

Also remember that every extra experience adds risk of a false positive. Adobe's documentation notes that with five offers tested against a control at 95% confidence, the chance of at least one false positive rises to about 18.5%. Fewer experiences means cleaner answers.

When the test ends:

- **Clear winner:** push the winning change into the site itself, then deactivate the activity. Don't leave Target serving a permanent change at 100% forever.
- **No significant difference:** that is a valid result. You've learned the label doesn't matter much, so test something bolder next time.
- **Loser:** you avoided rolling out a change that would have hurt. That's the point of testing.

## What are the most common Adobe Target beginner mistakes?

These show up in nearly every team's first few months.

1. **Testing before the implementation is solid.** If Web SDK isn't firing consistently, or display notifications aren't sent, reports are wrong from day one.
2. **Changing the activity mid-test.** Editing experiences or traffic splits after launch muddies the data. Copy the activity and start a new test instead.
3. **Choosing a goal that can't move.** Testing a homepage label against purchase revenue usually needs enormous traffic. Pick a metric close to the change.
4. **Ignoring priority and overlapping activities.** Two activities on the same element and audience fight each other. Check priority and audiences before activation.
5. **Picking A4T after launch.** The reporting source is locked once the activity is live.
6. **Stopping at the first "95%".** Covered above, and worth repeating.
7. **Flicker.** Visitors briefly see the original content before the change. Use the pre-hiding snippet that matches your library, since the Web SDK and at.js snippets are different.

If an activity simply isn't showing, work through the [Adobe Target activity not displaying troubleshooting guide](/blog/adobe-target-activity-not-displaying-troubleshooting/). It walks through request, qualification, response, and rendering in order.

## What should you learn after your first A/B test?

Once you're comfortable with A/B tests and Experience Targeting, these are the natural next steps.

### Profile scripts and profile attributes

Profile scripts are small pieces of JavaScript that run on Target's servers and store values on the visitor's profile, such as how many times someone has viewed a course page or which category they browse most. You then target audiences based on those values. They are powerful and easy to misuse, so read [Adobe Target profile scripts and attributes](/blog/adobe-target-profile-scripts-and-attributes/) before you write your first one.

### Interview preparation

If you're learning Target for a role, practise explaining the concepts above out loud: priority, A4T, QA, Auto-Allocate versus Auto-Target, and why stopping early is a problem. The [Adobe Target interview questions](/blog/adobe-target-interview-questions/) list covers what hiring managers tend to ask.

### How Target compares with other tools

If your team is weighing options, the [Adobe Target vs Optimizely vs VWO comparison](/blog/adobe-target-vs-optimizely-vs-vwo/) covers the trade-offs. If you're already on AEP and AJO, also read [Adobe Target vs AJO offer decisioning](/blog/adobe-target-vs-ajo-offer-decisioning/).

### Adobe Target certification

Adobe offers Adobe Target certifications aimed at business practitioners, at more than one experience level. The exams focus on use cases: choosing the right activity type, setting up audiences and metrics, QA, and interpreting reports. That's the material this tutorial covers, plus Premium features such as Recommendations and Automated Personalization.

Exam names, codes, fees, and question formats change over time, so we don't list them here. Check the current Adobe Target entries in Adobe's certification catalog on Experience League before you plan your preparation, and see [Adobe certification costs by country](/blog/adobe-certification-costs-by-country/) for how to work out the full booking cost where you live.

Hands-on time matters more than memorization. Candidates who have built, QA'd, and analyzed real activities find the scenario questions far easier than those who have only read the docs.

## Where to start

If you want to go from this tutorial to running tests confidently on a real site, our [Adobe Target course](/courses/adobe-target/) covers implementation with Web SDK, every activity type, QA, reporting, and profile scripts with guided practice. If you have a specific implementation or testing problem instead, [get in touch](/contact/) and tell us what you're working on.
