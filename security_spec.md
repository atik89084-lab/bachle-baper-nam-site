# Security Specification — Play Store Rating & Review System

## 1. Data Invariants
1. **One Review Per User (Identity Integrity):** Every document in `/reviews/{reviewId}` MUST use `reviewId == request.auth.uid` on `create`, and `authorId` MUST match `request.auth.uid` and remain immutable forever.
2. **Verified Users Only for Writes:** Only signed-in users with `request.auth.token.email_verified == true` can create, update, or delete reviews.
3. **Zero PII Exposure:** Public `/reviews` documents never contain emails, phone numbers, or sensitive PII—only `authorId`, `authorName` (1–60 chars), `rating` (int 1..5), `comment` (0–500 chars), `createdAt`, and `updatedAt`.
4. **Strict Field Allowlist:** Extra/shadow fields (e.g., `isVerified`, `role`, `isAdmin`) MUST be rejected via `keys().hasAll(...) && keys().hasOnly(...)` on `create` and `affectedKeys().hasOnly(...)` on `update`.
5. **Server Timestamp Integrity:** `createdAt` and `updatedAt` MUST equal `request.time` on `create`; `createdAt` MUST remain immutable on `update` while `updatedAt == request.time`.
6. **Public Read Scope:** Reviews are intentionally public storefront data (`rating >= 1 && rating <= 5`), while `/admins/{adminId}` is locked down against writes and enumeration.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. Unauthenticated `create` on `/reviews/attacker1` -> Denied (`auth == null`).
2. Unverified email (`email_verified: false`) `create` on `/reviews/uid1` -> Denied.
3. Identity spoofing: `uid1` creating `/reviews/uid2` -> Denied (`reviewId != request.auth.uid`).
4. Author spoofing: `uid1` creating `/reviews/uid1` with `authorId: "uid2"` -> Denied.
5. Shadow field injection: `create` with extra field `isAdmin: true` -> Denied (`hasOnly` rejects).
6. Rating out of bounds (`rating: 0` or `rating: 6` or `rating: 4.5`) -> Denied (`rating is int && >= 1 && <= 5`).
7. Empty `authorName` (`""`) or 1MB `authorName` -> Denied (`size() >= 1 && size() <= 60`).
8. Oversized `comment` (> 500 chars) -> Denied (`size() <= 500`).
9. Invalid document ID (`reviewId` > 128 chars or containing spaces/symbols) -> Denied (`isValidId`).
10. Client-forged timestamps (`createdAt` or `updatedAt != request.time`) -> Denied.
11. Cross-user `update` or `delete`: `uid2` updating or deleting `/reviews/uid1` -> Denied.
12. Immutable field tampering on `update`: `uid1` changing `createdAt` or `authorId` -> Denied.
