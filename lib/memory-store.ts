import type { Conversation, MemoryStore, Message } from "./types"

// In-memory storage for MVP (easily replaceable with database later)
const memoryStore: MemoryStore = {}

export function getConversation(userId: string, personaId: string): Conversation | null {
  const key = `${userId}-${personaId}`
  return memoryStore[key] || null
}

export function saveConversation(conversation: Conversation): void {
  const key = `${conversation.userId}-${conversation.personaId}`
  memoryStore[key] = {
    ...conversation,
    lastUpdated: new Date(),
  }
}

export function addMessage(userId: string, personaId: string, role: "user" | "assistant", content: string): void {
  const key = `${userId}-${personaId}`
  const conversation = memoryStore[key]

  const newMessage: Message = {
    id: `${Date.now()}-${Math.random()}`,
    role,
    content,
    timestamp: new Date(),
  }

  if (conversation) {
    conversation.messages.push(newMessage)
    conversation.lastUpdated = new Date()
  } else {
    memoryStore[key] = {
      userId,
      personaId,
      messages: [newMessage],
      memorySummary: "",
      lastUpdated: new Date(),
    }
  }
}

export function updateMemorySummary(userId: string, personaId: string, summary: string): void {
  const key = `${userId}-${personaId}`
  const conversation = memoryStore[key]

  if (conversation) {
    conversation.memorySummary = summary
    conversation.lastUpdated = new Date()
  }
}

export function getRecentMessages(userId: string, personaId: string, count = 10): Message[] {
  const conversation = getConversation(userId, personaId)
  if (!conversation) return []

  return conversation.messages.slice(-count)
}
