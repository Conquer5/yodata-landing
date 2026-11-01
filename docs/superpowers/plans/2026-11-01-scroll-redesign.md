# YOData scroll redesign implementation plan

> Execution: inline with executing-plans. User explicitly requested implementation.

**Goal:** Minimal dark promotional page with scroll-driven storytelling and accurate services.
**Architecture:** Keep server page, fonts, native disclosures and WhatsApp helper; ScrollStory owns ViewTimeline and its fallback.
**Stack:** Existing Next.js 16, React 19, CSS, react-icons. No added dependency.
**Spec:** DESIGN.md and the owner's latest scope correction.

## Constraints

Dashboard and scraping start Rp150.000; prices qualified by scope. Include SPSS,
statistics, ML/deep learning, tabular, imagery, NLP, supervised and unsupervised.
Defer AI Agent. Preserve WhatsApp 6285189345001 and Instagram/TikTok.
No fabricated client proof, model results or statistical inference.
No Git metadata exists: use the authorized directory and a /tmp backup.

## Tasks

- [x] 1. Update services, navigation, FAQ and metadata; assert scope and pricing.
- [x] 2. Build compact page and distinct illustrative scenes; reuse real assets.
- [x] 3. Add native scroll choreography, fallback and complete static content.
- [x] 4. Verify lint/build, responsive layout, contrast, keyboard, every control,
  reverse/direct scroll, reduced motion, no-JS and unavailable-native fallbacks.
- [x] 5. Review changed files and record QA including the Anti-slop gate.

## Review focus

Small/short screens and 200% text must retain complete figures.
Fallback must follow forward/reverse scroll and direct jumps.
Reduced motion and no JS must retain all content.
Visuals must not imply real SPSS results, live inference or guaranteed accuracy.

## Progress

Design and plan recorded before code. User authorized direct execution.
Update existing browser QA for new sections rather than retain old assertions.

Completed: content check, lint, webpack production build and browser suite exit 0.
Independent review found clipped captions: regression reproduced before fixing
panel sizing. Browser regression also covered 125%/200% text and native-API absence.
Final evidence and the itemized Anti-slop gate are in docs/QA.md.
