import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return <main className="not-found-page"><div className="not-found-card"><span><FileQuestion size={23} /></span><p className="eyebrow">PAGE NOT FOUND</p><h1>This page isn’t in the event portal.</h1><p>Check the link or return to the Health Tech-A-Thon 2026 overview.</p><Button asChild variant="outline"><Link href="/"><ArrowLeft size={14} /> Event overview</Link></Button></div></main>;
}
