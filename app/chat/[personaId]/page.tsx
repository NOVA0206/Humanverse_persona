"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { notFound } from "next/navigation"
import { getPersonaById } from "@/lib/personas"
import ChatInterface from "@/components/chat-interface"
import { getUser } from "@/lib/simple-auth"

export default function ChatPage({ params }: { params: { personaId: string } }) {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const personaId = params.personaId
  const persona = getPersonaById(personaId)

  useEffect(() => {
    const storedUser = getUser()
    setUser(storedUser)
    setIsLoading(false)

    if (!storedUser) {
      router.push("/auth/login")
    }
  }, [router])

  if (isLoading) {
    return null
  }

  if (!persona) {
    return notFound()
  }

  if (!user) {
    return null // Loading state while redirecting
  }

  return <ChatInterface persona={persona} userId={user.id} />
}
