---
name: ventablk-accessibility-performance
description: Use when implementing or auditing responsive behavior, accessibility, mobile usability, page speed, Core Web Vitals, image/font loading or JavaScript cost.
---

# Accessibility and performance workflow

1. Read DESIGN.md and user/device/network context.
2. Test responsive behavior at 320, 360, 390, 430, 768, 1024, 1280 and 1440 px plus intermediate widths.
3. Check reflow/zoom, keyboard order, focus visibility, landmarks, headings, labels, error announcements, contrast and reduced motion.
4. Target WCAG 2.2 AA; use automated tools plus manual keyboard and assistive-technology checks.
5. Inspect LCP element, CLS sources, INP interactions, image dimensions/format, font loading, unused JS and third-party scripts.
6. Optimize images, reserve layout space, subset/limit fonts, avoid unnecessary client JavaScript and defer non-critical media.
7. Test under constrained mobile network/CPU where practical and record actual environment and metrics.
8. Fix blockers and retest; do not claim accessibility conformance from Lighthouse/axe alone.

## Output
Issue list with severity, reproduction, evidence, fix and retest result.
