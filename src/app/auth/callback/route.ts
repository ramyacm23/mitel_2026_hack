import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  if (!code) {
    return NextResponse.redirect(`${siteUrl}/login?error=google`);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return NextResponse.redirect(`${siteUrl}/login?error=google`);
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.user_metadata?.registered !== true) {
    await supabase.auth.signOut();
    return NextResponse.redirect(`${siteUrl}/register?notice=register-first`);
  }

  return NextResponse.redirect(`${siteUrl}/dashboard`);
}