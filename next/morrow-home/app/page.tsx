/*! Studio · Next.js page · Motionmart · Morrow pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put MorrowHome.tsx and morrow-home.ts in components/morrow/.
// MorrowHome starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import MorrowHome from '@/components/morrow/MorrowHome';

export default function Page() {
  return (
    <main>
      <MorrowHome />
    </main>
  );
}
