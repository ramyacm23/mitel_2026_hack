import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function AdminPlaceholderPage() {
  return (
    <main className="admin-placeholder">
      <div className="admin-placeholder-card">
        <span className="admin-placeholder-icon"><ShieldCheck size={24} /></span>
        <p className="eyebrow">FUTURE ADMIN EXPERIENCE</p>
        <h1>Admin tools are reserved for a later phase.</h1>
        <p>This separate layout is a foundation only. No admin navigation, data access or backend controls are connected in Phase 1.</p>
        <Link href="/" className="admin-back-link"><ArrowLeft size={15} /> Return to the event page</Link>
      </div>
    </main>
  );
}
