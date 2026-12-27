/*! Case study · Next.js page · Motionmart · Morrow pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put MorrowCase.tsx and morrow-case.ts in components/morrow/.
// MorrowCase starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import MorrowCase from '@/components/morrow/MorrowCase';

export default function Page() {
  return (
    <main>
      <MorrowCase />
    </main>
  );
}
