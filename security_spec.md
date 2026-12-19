# Danova Private Admin CMS — Security Specification

## 1. Data Invariants
1. Only the single verified administrator Google account (`devdanova9@gmail.com` with `email_verified == true`) can create, update, delete, or read private CMS records (`draft` projects, `draft` testimonials, `enquiries`, `media_assets`, and `site_content` mutations).
2. Public visitors can ONLY read `cms_projects` and `cms_testimonials` whose `status == 'published'`, and the single `site_content/settings` document.
3. Public visitors can submit a new `enquiries` document ONLY if every required field passes type/length checks, `status == 'new'`, and `createdAt == request.time`. They can NEVER read, list, update, or delete any enquiry.
4. No client can inject shadow/ghost fields (`isVerified`, `role`, `isAdmin`, etc.) on any collection due to strict `hasAll` + `hasOnly` allowlists on create and `affectedKeys().hasOnly(...)` on update.
5. All timestamps (`createdAt`, `updatedAt`) are strictly verified against `request.time`. `createdAt` and `createdBy` remain immutable after creation.
6. All document IDs are hardened via `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Draft Read**: GET `/cms_projects/draft-1` without auth -> `PERMISSION_DENIED`.
2. **Email Spoof Attack**: User with `email == 'devdanova9@gmail.com'` and `email_verified == false` attempts WRITE `/cms_projects/p1` -> `PERMISSION_DENIED`.
3. **Non-Admin CMS Write**: Signed-in verified user `attacker@example.com` attempts CREATE `/cms_projects/p1` -> `PERMISSION_DENIED`.
4. **Non-Admin Enquiry Read**: Signed-in verified user `attacker@example.com` attempts LIST `/enquiries` -> `PERMISSION_DENIED`.
5. **Shadow Field Injection on Enquiry**: Public CREATE `/enquiries/e1` with extra field `isAdmin: true` -> `PERMISSION_DENIED`.
6. **Enquiry Status Manipulation**: Public CREATE `/enquiries/e1` with `status: 'completed'` instead of `'new'` -> `PERMISSION_DENIED`.
7. **Timestamp Forgery**: Public CREATE `/enquiries/e1` with forged past `createdAt` -> `PERMISSION_DENIED`.
8. **Payload Exhaustion (DoW)**: Public CREATE `/enquiries/e1` with 50KB `message` string -> `PERMISSION_DENIED`.
9. **ID Poisoning**: Admin CREATE `/cms_projects/invalid$id%20name` -> `PERMISSION_DENIED`.
10. **Author UID Spoofing**: Admin CREATE `/cms_testimonials/t1` with `createdBy: 'other-uid'` -> `PERMISSION_DENIED`.
11. **Draft Scraping Query**: Unauthenticated LIST `/cms_testimonials` without `where('status', '==', 'published')` -> `PERMISSION_DENIED`.
12. **Media Library Exposure**: Non-admin GET `/media_assets/m1` -> `PERMISSION_DENIED`.
