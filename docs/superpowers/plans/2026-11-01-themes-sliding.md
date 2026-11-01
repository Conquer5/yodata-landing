# YOData themes and sliding

User authorized direct implementation of scroll sliding, transparent logo,
and working light/dark modes. Preserve current page content and pricing.

- [x] Add regression checks for theme control, persistence, both-theme contrast,
  small-screen header layout, transparent logo presentation and scroll sliding.
- [x] Add a native theme toggle and pre-paint saved/system theme initialization.
- [x] Add light palette tokens and replace remaining hardcoded visual colors.
- [x] Remove the logo's CSS background; preserve the existing transparent PNG.
- [x] Add CSS view-timeline sliding without hiding text or affecting sticky geometry.
- [x] Run content/lint/build and browser checks; update DESIGN.md and QA evidence.

No new dependency, generated logo, or unrelated content change is needed.
Use existing browser QA. Reduced motion disables the new sliding; browsers
without CSS view timelines retain readable static sections.

Completed: lint, content check, webpack build, expanded browser suite exit 0.
Independent focused review found no blocking source issue. Browser regressions
reproduced transient light CTA contrast and 200% header overflow; removing
background-color transitions and allowing header wrapping fixed both. Final
checks cover native/fallback scenes, continuous sliding, both themes at nine
widths, reload/system/storage behavior, keyboard, and reduced motion.
