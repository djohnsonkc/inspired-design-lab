# Example brief: Annomation

A worked example showing the level of detail a brief should carry. Annomation (annomation.com) is a free browser extension, Annomation Studio, for building product tours and callouts on your own site, plus a small runtime that plays them. Product facts are taken from the public marketing site. Studio and runtime details marked "verify" must be checked against the code before design work changes them. Visual direction is the brief writer's intent, not a description of the current product.

Notes on why the brief is written this way are at the end.

---

# Design brief

Use the interface-design skill.

## Who
- Readers or users:
  1. **Product managers and owners** at small to mid-size software companies. Need to explain new features and drive adoption without booking live demos. Skim for "is this for me, and is it free?"
  2. **UX designers and researchers.** Want to run asynchronous prototype reviews by pointing at real UI and explaining intent.
  3. **Front-end developers** who will install it. Judge it by bundle size, dependencies, how it attaches to markup, and whether it survives a single-page app. Read technical detail closely and distrust marketing.
  4. **Founders, support and customer success leads** at small businesses. Onboard customers by hand today and want fewer repeat questions.
  5. **End users** of the host product. Meet the runtime inside someone else's app, usually mid-task, usually without knowing Annomation exists. May be mildly annoyed by any interruption.
- Expertise, environment, device: authors use a desktop browser with the extension open beside their own product. End users can be on any device the host supports.
- What they already know and expect: authors have seen tooltip tours in other apps and assume a tool like this needs an account, a monthly plan, and a script that sends content and visitor data to someone else's servers. None of that is true here, and that is most of the value.
- Accessibility: WCAG 2.2 AA across all three surfaces. The runtime must not make a host product less accessible than it was.

## What
- Product: Annomation, three surfaces that share one design philosophy.
- Surfaces in scope:
  - **Marketing site** (annomation.com, single long page with FAQ)
  - **Studio** (the browser extension authoring panel; verify current panel dimensions and feature set)
  - **Runtime** (the script that plays tours and callouts inside the host product)
- * Single most important job:
  - Marketing: get a visitor to click "Get the Free Extension" after they understand it is free, needs no account, and keeps content on their own site.
  - Studio: let an author go from "point at an element" to a tested, publishable walkthrough without reading docs.
  - Runtime: help an end user understand one thing in the host product, then get out of the way.
- * Real content (from the current site; keep facts accurate):
  - Hero line, keep exactly: "Point at anything. Explain everything."
  - Three trust facts, shown together near the top: free to use, no account, no subscription.
  - Workflow, three real steps: point at an element and explain it; test it live on the real page; publish when ready.
  - Ownership: walkthrough content stays in the browser and is published as files on the customer's own site. Nothing is sent to Annomation's servers.
  - Use cases: product teams (prototype reviews, feature onboarding), developers (ship the explanation with the feature), businesses (onboarding without live demos).
  - Comparison with typical hosted tour platforms: keep it factual (hosting, account, cost, where data lives).
  - Customization: accent color, light / dark / auto, custom CSS.
  - Developer facts: about 10 kB, zero dependencies, `data-annomation-id` selectors, waits for dynamic UI, single-page app support, accessibility.
  - Install, three steps: create in the browser; publish with "Save to project folder"; add one script tag.
  - Browsers: Chrome, Edge, Firefox.
  - Pro: coming soon, will allow publishing updates without redeploying. Everything available today stays free.
  - FAQ: the nine questions on the current site.
  - Publisher: Inspired Effect, LLC. Footer: Privacy, Support, contact email.
- Primary tasks and flows:
  - Marketing: understand, watch it work, check trust facts, install.
  - Studio: select element, write explanation, add and reorder steps, configure presentation, test live, save to project folder (verify the full list against the code).
  - Runtime: notice guidance, read it, step forward or back, dismiss, reopen help later if the host offers a launcher (verify).
- States that matter:
  - Marketing demo: first load, mid-tour, tour finished ("Replay the demo"), reduced motion (steps change without gliding).
  - Marketing install: the visitor's own browser offered first, others reachable. Mobile visitors cannot install a desktop extension, so say so plainly and offer a way to send the link to themselves, not a dead button.
  - Studio: no tours yet (first run), element selection active, selected element gone from the page, unsaved changes, test mode, save succeeded, save failed.
  - Runtime: target element missing or not yet rendered, target off screen or inside a scrolling container, page navigates mid-tour, host in dark mode, 200% zoom, narrow viewport, reduced motion.

## Why
- Problem: valuable features go undiscovered. Docs separate learning from doing; live training does not scale; hosted adoption platforms cost per seat and take content and visitor data off the customer's site. So teams settle for screenshots in docs and repeated demo calls.
- Outcomes: faster onboarding and feature adoption, fewer repetitive support questions, asynchronous design reviews, nontechnical authors who can ship guidance themselves, and organizations that keep full control of their content and deployment.
- Must NOT become:
  - A generic SaaS landing page. No invented customer logos, testimonials or usage numbers (there are none to show), no pricing table for a free product, no "Book a demo".
  - A Studio panel that looks like a marketing page, with big headings and decorative imagery in a narrow tool.
  - A runtime that advertises Annomation inside someone else's product, or that traps users in a tour.

## Feel
- Personality: precise but not cold; friendly but not cute; confident but not boastful; simple but not simplistic.
- The one thing that should make it unmistakably Annomation: **pointing**. The visual language is built around the act of pointing at something and explaining it. The pointer and callout connection should be the most carefully crafted element on every surface, and the marketing site should show it working, not describe it.
- Emotional response: visitors think "I could try this in five minutes and I'd still own everything." Authors feel quick and in control. End users feel helped, not interrupted.
- Embrace: the real product working on screen, generous reading space for explanations, honest plain copy.
- Avoid: gradient heroes, logo walls, glowing effects, mascots, stock imagery.

## How
- Mode: Refine and Extend (existing product; preserve behavior).
- Deliverable: production implementation, one direction.
- Technical constraints:
  - Marketing: static site; Lighthouse performance and accessibility 95 or above on a mid-range laptop; the hero demo must be the real Annomation runtime on a mock app, not a video; works from 360px.
  - Studio: designed for the actual extension panel size (verify width); no new UI framework.
  - Runtime: stays around its current size with zero dependencies; no global CSS leakage into the host; must not shift host layout.
- Density: marketing is spacious and readable; Studio is compact and tool-like; runtime is minimal and adapts to the host.
- Must remain unchanged: browser-based authoring, local content storage, the separation of create / test / publish, the script-tag install, `data-annomation-id` targeting, and every public integration contract.

## Existing design system
- Policy: Controlled extension.
- Inspect existing source, components, tokens, theme definitions, typography, colors, spacing, radii and interaction conventions in all three surfaces (verify where each lives).
- Preserve the Annomation name and mark and the current theme color #0d0f1a (near-black navy) as the dark surface.
- Marketing and Studio may share foundations (type, color roles, radii) while differing in density.
- The runtime's look must stay independently customizable for each customer's brand; its defaults should be neutral.
- No new component libraries or visual systems without approval.

## Inspiration
- **Annomation's own homepage demo**
  - Learn: the product proves itself on the first screen; the visitor watches a tour point at a real control.
  - Do not imitate: the current mock app is a dashboard of KPI cards with an Export button, the most generic interface there is. Make the demo app specific and believable (for example a small invoicing or scheduling app with real-looking data) so the tour has something worth explaining.
- **Linear (linear.app)**
  - Learn: restraint and keyboard-friendly interaction detail, as a bar for Studio's controls.
  - Do not imitate: its dark aesthetic or brand.
- **Stripe's API documentation**
  - Learn: the explanation sits beside the thing it explains, so readers never hold one in their head while scrolling to the other. Use for the "Studio view next to visitor view" section and the publishing workflow.
  - Do not imitate: the brand look or docs chrome.
- **GOV.UK Design System (design-system.service.gov.uk)**
  - Learn: plain language, accessible interaction patterns and predictable task completion, for Studio forms and runtime dismissal.
  - Do not imitate: its visual identity.
- Anti-reference: hosted onboarding-platform landing pages with gradient heroes, logo walls and "Book a demo" as the main action. The point of this product is that you need no demo, no sales call and no account.

## Acceptance criteria
- Marketing:
  - A first-time visitor can say what Annomation does, and that it is free and keeps their content on their site, within 60 seconds.
  - The visitor experiences a real tour on the page before being asked to install.
  - A developer finds bundle size, dependencies and the script-tag install without scrolling through marketing sections.
  - Pro is clearly marked as not yet available.
  - A mobile visitor gets a useful path, not a dead install button.
- Studio:
  - An author creates, tests and saves a three-step walkthrough on a sample page without instructions.
  - Editing and previewing are visibly distinct; the selected element, its settings and its preview are clearly linked.
  - Every existing workflow still works.
- Runtime:
  - Guidance points at the intended element across scroll, zoom and SPA navigation.
  - Every step can be dismissed by keyboard and pointer; focus returns to where it was.
  - Host content is never permanently obscured; reduced motion removes gliding.
- Verification: rendered screenshots at 360, 768 and 1280px for marketing and at the real panel width for Studio; keyboard-only pass on all three surfaces; quality gate marked Pass / Needs work / Not verified with evidence.

---

## Why this brief works

- **It names every surface.** Annomation is not one page. The marketing site, the authoring panel and the runtime inside customers' products have different jobs and densities, and a brief that only covers the homepage designs a third of the product.
- **Who lists each audience and what it scans for**, including the end user who never chose Annomation. That one line changes how the runtime should behave.
- **Each surface has a single job with an action in it.** Every decision can be checked against it.
- **Real content is listed, including the boring parts.** Bundle size, the script tag, the browser list and the FAQ count shape the layout as much as the headline does, and they stop the design filling space with placeholder feature cards.
- **States include the awkward ones**: a mobile visitor who cannot install, a target element that has not rendered yet, a page that navigates mid-tour. These are where generated designs break.
- **"Must not become" rules out the first reflexes**: invented logos, a pricing table for a free product, a runtime that advertises itself.
- **Feel names one specific idea (pointing)**, not just adjectives. Personality pairs alone could describe most B2B products; the signature idea is what makes the direction specific.
- **Each reference says what to learn and what to ignore**, and the strongest reference is the product itself, including its weak spot.
- **Acceptance criteria can be checked by someone else**, with times, flows and viewport widths.
- **Uncertain facts are marked "verify"** instead of being presented as known.
