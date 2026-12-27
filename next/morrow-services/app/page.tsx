/*! Services · Next.js page · Motionmart · Morrow pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put MorrowServices.tsx and morrow-services.ts in components/morrow/.
// MorrowServices starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import MorrowServices from '@/components/morrow/MorrowServices';

export default function Page() {
  return (
    <main>
      <MorrowServices />
    </main>
  );
}
