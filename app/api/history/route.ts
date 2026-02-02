import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const personaId = searchParams.get("personaId")

    if (!personaId) {
      return NextResponse.json({ error: "Missing personaId parameter" }, { status: 400 })
    }

    const { data: conversations, error } = await supabase
      .from("conversations")
      .select("*")
      .eq("user_id", user.id)
      .eq("persona_id", personaId)
      .limit(1)

    if (error) {
      console.error("[v0] Database error:", error)
      return NextResponse.json({ messages: [], memorySummary: "" })
    }

    if (!conversations || conversations.length === 0) {
      return NextResponse.json({ messages: [], memorySummary: "" })
    }

    return NextResponse.json({
      messages: conversations[0].messages || [],
      memorySummary: "",
    })
  } catch (error) {
    console.error("[v0] History API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
