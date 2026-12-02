"use client";

import { useEffect } from "react";
import { AlertCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error("Health Tech-A-Thon page error"); }, []);
  return <main className="not-found-page"><div className="not-found-card"><span className="error-icon"><AlertCircle size={23} /></span><p className="eyebrow">SOMETHING WENT WRONG</p><h1>This view could not be loaded.</h1><p>Try loading the page again.</p><Button type="button" onClick={reset}><RotateCcw size={14} /> Try again</Button></div></main>;
}
