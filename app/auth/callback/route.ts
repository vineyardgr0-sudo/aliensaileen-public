import { NextResponse } from "next/server";
import { safeRedirect } from "@/lib/auth/safeRedirect";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const destination = safeRedirect(url.searchParams.get("next"));

  if (!code) {
    return NextResponse.redirect(new URL("/?message=auth_failed", url.origin));
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) throw error;

    return NextResponse.redirect(new URL(destination, url.origin));
  } catch {
    return NextResponse.redirect(new URL("/?message=auth_failed", url.origin));
  }
}

