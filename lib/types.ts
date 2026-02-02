export interface Persona {
  id: string
  name: string
  category: "Emotional & Social" | "Adult & Life" | "Career & Tech" | "India-Specific"
  age: string
  shortDescription: string
  avatar: string
  background: string
  personalityTraits: string[]
  emotionalRange: string
  beliefs: string[]
  speakingStyle: string
  culturalContext: string
  likes: string[]
  annoyances: string[]
  boundaries: string[]
  systemPrompt: string
}

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export interface Conversation {
  userId: string
  personaId: string
  messages: Message[]
  memorySummary: string
  lastUpdated: Date
}

export interface MemoryStore {
  [key: string]: Conversation // key is `${userId}-${personaId}`
}
