import { NextResponse } from "next/server"
import { PERSONAS } from "@/lib/personas"

export async function GET() {
  try {
    return NextResponse.json({
      personas: PERSONAS.map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        age: p.age,
        shortDescription: p.shortDescription,
        personalityTraits: p.personalityTraits,
      })),
    })
  } catch (error) {
    console.error("[v0] Personas API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
