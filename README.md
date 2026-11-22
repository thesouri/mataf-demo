# Mataf public demo

Public showcase, including the independent client portal and CMS demonstrations. No account or password is required.

## Share these links

- Website: https://thesouri.github.io/mataf-demo/
- Portal welcome landing: https://thesouri.github.io/mataf-demo/portal/
- Portal dashboard demo: https://thesouri.github.io/mataf-demo/portal/demo/
- CMS demo: https://thesouri.github.io/mataf-demo/portal/cms/?demo=1

The website navigation points to the portal welcome landing. Visitors enter the dashboard from there and can switch between agency and client views. All public demonstration routes stay on GitHub Pages.

## Demo boundaries

- Website forms intentionally do not submit personal information.
- Portal and CMS use fictional/browser-local sample data. Changes disappear on reload and never publish to the real website.
- No real payment, production login, CRM intake, notification delivery or persistent customer onboarding is provided by this static demo.
- Demo pages are marked noindex. Production indexing requires a separate production domain and release.
- Published CMS changes are not fetched from an external hosting platform. Updating this static showcase requires a new GitHub publication.

## Review on 2026-11-22

Repository inspection covered 140 marketing pages plus the 404 and three portal routes. Marketing titles, descriptions, JSON-LD parsing, form demo guards, navigation/footer slogan placement and local href/src/anchor targets passed source checks. A legacy external CMS feed/redirect bridge was removed from app.js. The independent portal bundle contains no ChatGPT/OpenAI URL references.

This review did not include a fresh browser rendering, device test, production authentication test, performance measurement or backup restoration test; the execution/browser environment was unavailable. Prior GitHub versions remain available through commit history.

## Production sequence

1. Confirm production domain, hosting and authoritative frontend/backend repositories; preserve this public demo.
2. Finalize real contact details, recipients, staff roles and customer accounts.
3. Connect website intake and briefs to durable CRM records with validation, duplicate protection, ownership and acknowledgement.
4. Configure email/SMS providers and verify delivery and retry behavior.
5. Verify invitations, password recovery, logout/session revocation and company/role isolation with real test accounts.
6. Test the complete request-to-project-to-delivery-to-invoice journey in a staging environment.
7. Configure monitoring, backups and an actual restore; test uploads and access control.
8. Complete mobile/accessibility/performance and translation review; configure analytics and consent as applicable.
9. Set production canonical URLs, sitemap, redirects and indexing, then release a limited pilot before broad onboarding.
