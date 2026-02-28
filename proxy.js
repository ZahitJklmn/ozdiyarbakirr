import { updateSession } from "@/lib/supabase/middleware"

// proxy fonksiyonu — middleware yerine geçiyor
export default async function proxy(request) {
  return updateSession(request)
}

// Kurallar (eski matcher ile aynı)
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
