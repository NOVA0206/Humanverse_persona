// Simple localStorage-based authentication
export interface User {
  id: string
  email: string
  createdAt: string
}

const STORAGE_KEY = "humanverse_user"

export function setUser(user: User): void {
  if (typeof window !== "undefined") {
    try {
      const userData = JSON.stringify(user)
      localStorage.setItem(STORAGE_KEY, userData)
      console.log("[v0] User saved to localStorage:", user)
    } catch (error) {
      console.error("[v0] Failed to save user to localStorage:", error)
    }
  }
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const user = JSON.parse(stored)
      console.log("[v0] User loaded from localStorage:", user)
      return user
    }
    console.log("[v0] No user found in localStorage")
    return null
  } catch (error) {
    console.error("[v0] Failed to parse user from localStorage:", error)
    return null
  }
}

export function clearUser(): void {
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem(STORAGE_KEY)
      console.log("[v0] User cleared from localStorage")
    } catch (error) {
      console.error("[v0] Failed to clear user from localStorage:", error)
    }
  }
}

export function generateUserId(): string {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}
