/*! Contact · Next.js page · Motionmart · Morrow pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put MorrowContact.tsx and morrow-contact.ts in components/morrow/.
// MorrowContact starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import MorrowContact from '@/components/morrow/MorrowContact';

export default function Page() {
  return (
    <main>
      <MorrowContact />
    </main>
  );
}
