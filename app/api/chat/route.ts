import { NextResponse } from "next/server"
import { generateText } from "ai"
import { getPersonaById } from "@/lib/personas"
import { buildMCP } from "@/lib/mcp-builder"

export async function POST(request: Request) {
  try {
    console.log("[v0] Chat API called")

    const { userId, personaId, message } = await request.json()
    console.log("[v0] Request data:", { userId, personaId, messageLength: message?.length })

    if (!userId || !personaId || !message) {
      console.log("[v0] Missing required fields:", { userId, personaId, message })
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const persona = getPersonaById(personaId)
    if (!persona) {
      return NextResponse.json({ error: "Persona not found" }, { status: 404 })
    }

    // Build MCP system prompt for the persona
    const memorySummary = ""
    const systemPrompt = buildMCP(persona, memorySummary, [])

    console.log("[v0] Calling AI to generate response")
    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      apiKey: process.env.OPENAI_API_KEY,
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: message,
        },
      ],
      temperature: 0.8,
      maxOutputTokens: 300,
    })

    console.log("[v0] AI response received")
    return NextResponse.json({
      response: text,
    })
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 },
    )
  }
}
