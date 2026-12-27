/*! Work · Next.js page · Motionmart · Morrow pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put MorrowWork.tsx and morrow-work.ts in components/morrow/.
// MorrowWork starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import MorrowWork from '@/components/morrow/MorrowWork';

export default function Page() {
  return (
    <main>
      <MorrowWork />
    </main>
  );
}
