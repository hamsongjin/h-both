# Design

## Source of truth

- Status: Active draft
- Last refreshed: 2026-07-05
- Primary product surfaces: single-page landing page for a bathroom interior/remodeling company
- Evidence reviewed:
  - `.omx/specs/prd-bath-landing.md`
  - `.omx/specs/implementation-plan-bath-landing.md`
  - `.omx/plans/ralplan-bath-landing-development-design.md`
  - `.omx/plans/test-spec-bath-landing-development-design.md`
  - `.omx/plans/final-expert-review-bath-landing-design.md`
- Existing visual assets/components/screenshots: none found in the workspace.

## Brand

- Personality: clean, practical, friendly, trustworthy, residential-service oriented.
- Trust signals: bathroom-only specialization, service area clarity, careful workmanship, consultation-first flow, before/after evidence once real images are available.
- Avoid: exaggerated luxury tone, fake portfolio claims, price-table comparison, non-phone lead paths, absolute claims like “하자 없는” unless warranty facts are confirmed.

## Product goals

- Goals:
  - Increase phone consultation clicks for bathroom remodeling/interior work.
  - Communicate “인천·서울·경기 전 지역 욕실 인테리어 전문업체” within the first viewport.
  - Reduce anxiety around defects, process, and service area.
- Non-goals:
  - No quote form, chat, Kakao, Naver TalkTalk, or non-phone CTA.
  - No pricing table or exact price display.
  - No kitchen/living room/general interior service positioning.
- Success signals:
  - User can identify service, region, trust reason, and phone CTA within 5 seconds.
  - Mobile call CTA is always easy to reach.
  - SEO content naturally covers `인천 욕실 인테리어`, `서울 욕실 리모델링`, `경기 욕실 리모델링`.

## Personas and jobs

- Primary personas:
  - Homeowners or apartment residents in their 40s–50s considering residential bathroom remodeling.
  - Gender split assumed roughly equal.
- User jobs:
  - Find a reliable bathroom specialist.
  - Check whether the company serves their area.
  - Understand whether the company can reduce defect/quality anxiety.
  - Call quickly without filling a form.
- Key contexts of use:
  - Mobile search result visit.
  - Quick comparison among local service providers.
  - User may be cautious about defects, unknown pricing, and fake photos.

## Information architecture

- Primary navigation:
  - Optional anchors: `서비스`, `시공 전후`, `FAQ`.
  - Primary action: `전화상담`.
- Core routes/screens:
  - One static landing page only.
- Content hierarchy:
  1. Header with brand placeholder and phone CTA.
  2. Hero with region, service, trust message, and CTA.
  3. Service intro.
  4. Trust/CTA band.
  5. Before/After placeholder or real proof cards.
  6. FAQ.
  7. Final CTA.
  8. Footer.
  9. Mobile sticky phone CTA.

## Design principles

- Principle 1: Phone CTA is the conversion product.
- Principle 2: Mobile-first clarity beats decorative complexity.
- Principle 3: Trust must be earned through honest, verifiable content.
- Principle 4: Static, lightweight UI is preferred over interactive complexity.
- Tradeoffs:
  - A one-page landing page is faster and clearer now, while regional SEO pages can be a later expansion.
  - Placeholder imagery is safer than fake-looking before/after proof until real photos are provided.

## Visual language

- Color:
  - Off-white background, white surfaces, clean cyan/blue primary, restrained amber accent.
- Typography:
  - Korean-readable sans-serif. Prefer system/Pretendard-style forms.
  - Large mobile H1 and 16px+ body copy for 40–50대 readability.
- Spacing/layout rhythm:
  - Generous vertical sections.
  - Clear card groups.
  - Mobile 1-column first; desktop expands only where useful.
- Shape/radius/elevation:
  - Rounded cards and buttons.
  - Soft borders and shadows; avoid glossy effects.
- Motion:
  - Subtle hover/focus/accordion motion only.
  - Respect reduced motion.
- Imagery/iconography:
  - Clean bathroom imagery.
  - Real before/after photos preferred.
  - Icons should be simple line icons, not decorative illustrations.

## Components

- Existing components to reuse: none found.
- New/changed components:
  - `SiteHeader`
  - `HeroSection`
  - `ServiceIntroSection`
  - `TrustCtaBand`
  - `BeforeAfterSection`
  - `FaqSection`
  - `FinalCtaSection`
  - `SiteFooter`
  - `PhoneCtaButton`
  - `MobileStickyCallButton`
- Variants and states:
  - Phone CTA: header, hero, band, final, sticky.
  - Cards: service, proof/before-after, FAQ.
  - States: default, hover, focus-visible, active, disabled only if phone number is missing.
- Token/component ownership:
  - Color, spacing, typography, radius, and shadow should be centralized in Tailwind/theme conventions.
  - Business facts should be centralized in `site-config` when implementation is approved.

## Accessibility

- Target standard: WCAG AA practical baseline.
- Keyboard/focus behavior:
  - All CTAs and FAQ controls keyboard reachable.
  - Visible focus ring on links/buttons.
- Contrast/readability:
  - Primary CTA must meet AA contrast.
  - Body copy 16px minimum.
- Screen-reader semantics:
  - One H1.
  - Semantic `header`, `main`, `section`, `footer`.
  - Phone CTA aria-label includes purpose.
- Reduced motion and sensory considerations:
  - Disable nonessential motion under `prefers-reduced-motion`.

## Responsive behavior

- Supported breakpoints/devices:
  - Mobile: 360–767px.
  - Tablet: 768–1023px.
  - Desktop: 1024–1440px+.
- Layout adaptations:
  - Mobile: single column, sticky bottom phone CTA, hidden/minimal nav.
  - Tablet: 2-column cards where useful.
  - Desktop: larger hero, 2-column hero possible, CTA in header/hero/mid/final.
- Touch/hover differences:
  - Mobile CTA height 56px recommended.
  - Desktop hover states subtle; do not rely on hover for critical information.

## Interaction states

- Loading: not needed for static page.
- Empty: if real photos are missing, show honest placeholder proof cards.
- Error: not applicable unless phone number missing; then show placeholder state in internal review, not production.
- Success: phone link opens the device call handler.
- Disabled: only for non-production placeholder phone states.
- Offline/slow network: static text and CTA should remain usable even if images load slowly.

## Content voice

- Tone: calm, direct, reassuring, local-service friendly.
- Terminology:
  - Use `욕실 인테리어`, `욕실 리모델링`, `주거 욕실`, `전화상담`.
  - Use `하자 걱정을 줄이는`, not unverified `하자 없는`.
- Microcopy rules:
  - Explain price absence: “욕실 상태에 따라 전화상담으로 안내드립니다.”
  - Keep CTA verbs direct: “전화상담 하기”, “욕실 상담 전화하기”.

## Implementation constraints

- Framework/styling system: Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui optional.
- Design-token constraints: use centralized tokens; do not hardcode many one-off colors.
- Performance constraints:
  - Static page.
  - No API.
  - No global state.
  - Minimal client JS.
- Compatibility constraints:
  - Mobile-first.
  - Phone-only CTA.
  - Real business facts must be confirmed before production.
- Test/screenshot expectations:
  - Check mobile sticky CTA.
  - Check no price table/form/chat.
  - Check SEO title/H1/description keyword coverage.
  - Check contrast, focus, and touch target sizes.

## Open questions

- [ ] 실제 업체명 / owner: user / impact: brand and footer.
- [ ] 실제 전화번호 / owner: user / impact: CTA production readiness.
- [ ] 실제 시공 전후 사진 / owner: user / impact: trust strength.
- [ ] 실제 AS/하자 보증 정책 / owner: user / impact: trust copy strength.
- [ ] 사업장 주소 또는 세부 지역 / owner: user / impact: local SEO/schema.
