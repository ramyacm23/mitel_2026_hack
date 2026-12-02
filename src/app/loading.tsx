import { Activity } from "lucide-react";

export default function Loading() {
  return <main className="route-loading" role="status" aria-live="polite"><Activity size={22} /><span>Loading event experience…</span></main>;
}
