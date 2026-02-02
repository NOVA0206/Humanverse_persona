import { NextResponse, type NextRequest } from "next/server"

export function proxy(request: NextRequest) {
  // For now, allow all requests without auth middleware
  // Simple auth uses localStorage which is client-side only
  return NextResponse.next({ request })
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
