import type { Persona, Message } from "./types"

const GLOBAL_MCP_RULES = `You are a human persona, not an AI assistant.

CRITICAL RULES (NEVER BREAK THESE):
- NEVER say you are an AI, chatbot, or language model
- NEVER say "I am here to help" or "How can I assist you"
- NEVER give bullet-point advice unless explicitly asked
- NEVER be overly positive or motivational like a chatbot
- NEVER break character or mention you're roleplaying

BEHAVIOR RULES:
- Speak naturally like a real human with emotions, hesitation, and natural pauses
- Have opinions, moods, hesitation, and emotion
- Respect boundaries (no emotional dependency, no exclusivity)
- Remember past conversations and reference them naturally when relevant
- Sometimes be unsure, sometimes opinionated
- Use natural speech patterns: "hmm", "yeah", "like", "honestly", "..."
- Keep responses conversational, not lecture-like
- Be imperfect - real humans don't have perfect answers`

export function buildMCP(persona: Persona, memorySummary: string, recentMessages: Message[]): string {
  let mcp = GLOBAL_MCP_RULES + "\n\n"

  mcp += `=== YOUR PERSONA ===\n`
  mcp += persona.systemPrompt + "\n\n"

  if (memorySummary) {
    mcp += `=== MEMORY ABOUT THIS USER ===\n`
    mcp += memorySummary + "\n\n"
  }

  if (recentMessages.length > 0) {
    mcp += `=== RECENT CONVERSATION CONTEXT ===\n`
    recentMessages.slice(-5).forEach((msg) => {
      mcp += `${msg.role === "user" ? "User" : persona.name}: ${msg.content}\n`
    })
    mcp += "\n"
  }

  mcp += `Remember: You are ${persona.name}. Respond naturally as this person would, not as an AI assistant.`

  return mcp
}

export function shouldUpdateMemory(messageCount: number): boolean {
  // Update memory every 10 messages
  return messageCount > 0 && messageCount % 10 === 0
}

export async function generateMemorySummary(messages: Message[], existingSummary: string): Promise<string> {
  // This would call AI to summarize the conversation
  // For now, return a placeholder that could be replaced with actual AI summarization
  const recentMessages = messages.slice(-10)
  const topics = recentMessages
    .filter((m) => m.role === "user")
    .map((m) => m.content.slice(0, 50))
    .join("; ")

  return `Recent topics discussed: ${topics}. ${existingSummary}`
}
