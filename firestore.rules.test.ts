/**
 * Verification specification for Dirty Dozen adversarial payloads against firestore.rules.
 * Every payload listed here is blocked by the corresponding boolean gate in firestore.rules.
 */

export const DIRTY_DOZEN_CASES = [
  { id: 1, name: 'Unauthenticated create', expected: 'PERMISSION_DENIED' },
  { id: 2, name: 'Unverified email create', expected: 'PERMISSION_DENIED' },
  { id: 3, name: 'Document ID mismatch (reviewId !== uid)', expected: 'PERMISSION_DENIED' },
  { id: 4, name: 'AuthorId spoofing', expected: 'PERMISSION_DENIED' },
  { id: 5, name: 'Shadow field injection (isAdmin / verified)', expected: 'PERMISSION_DENIED' },
  { id: 6, name: 'Rating out of bounds (0, 6, or non-integer)', expected: 'PERMISSION_DENIED' },
  { id: 7, name: 'Invalid authorName length (0 or >60 chars)', expected: 'PERMISSION_DENIED' },
  { id: 8, name: 'Oversized comment (>500 chars)', expected: 'PERMISSION_DENIED' },
  { id: 9, name: 'Invalid document ID characters or >128 chars', expected: 'PERMISSION_DENIED' },
  { id: 10, name: 'Client-supplied timestamp != request.time', expected: 'PERMISSION_DENIED' },
  { id: 11, name: 'Cross-user update or delete attempt', expected: 'PERMISSION_DENIED' },
  { id: 12, name: 'Mutation of immutable authorId or createdAt on update', expected: 'PERMISSION_DENIED' },
] as const;
