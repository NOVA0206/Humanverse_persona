"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { getPersonasByCategory } from "@/lib/personas"
import { getUser } from "@/lib/simple-auth"

export default function PersonasPage() {
  const router = useRouter()
  const [user, setUserState] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedUser = getUser()
    setUserState(storedUser)
    setIsLoading(false)

    if (!storedUser) {
      router.push("/auth/login")
    }
  }, [router])

  const categories = [
    {
      name: "Emotional & Social",
      description: "Friends who truly listen and keep it real",
      color: "bg-primary/10 text-primary",
    },
    {
      name: "Adult & Life",
      description: "Life wisdom from those who have been there",
      color: "bg-chart-2/10 text-chart-2",
    },
    {
      name: "Career & Tech",
      description: "Honest career guidance without the BS",
      color: "bg-chart-3/10 text-chart-3",
    },
    {
      name: "India-Specific",
      description: "Cultural context and relatable experiences",
      color: "bg-chart-4/10 text-chart-4",
    },
  ] as const

  if (isLoading) {
    return null
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 glass">
        <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">
          <Link href="/" className="font-black text-2xl hover:text-primary transition-colors">
            <span className="text-gradient">HUMANVERSE</span>
          </Link>
          <div className="flex items-center gap-6">
            <span className="text-sm text-muted-foreground font-medium hidden md:block">{user?.email}</span>
            <Button
              onClick={() => {
                localStorage.removeItem("humanverse_user")
                router.push("/auth/login")
              }}
              variant="outline"
              size="sm"
              className="border-primary/40 glass hover:border-primary/60 font-semibold bg-transparent"
            >
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="px-4 py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.15),transparent_60%)] -z-10" />

        <div className="max-w-5xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-balance">
            Choose Your <span className="text-gradient">Digital Human</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed font-light">
            Each persona has their own personality, memories, and communication style. Pick based on what you need.
          </p>
        </div>
      </section>

      {/* Personas by Category */}
      <section className="px-4 py-16 max-w-7xl mx-auto space-y-24">
        {categories.map((category) => {
          const personas = getPersonasByCategory(category.name)

          return (
            <div key={category.name} className="space-y-10">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className={`px-5 py-2 rounded-full text-sm font-bold ${category.color} border-2`}>
                    {personas.length} Personas
                  </div>
                </div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight">{category.name}</h2>
                <p className="text-lg text-muted-foreground font-light max-w-2xl">{category.description}</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {personas.map((persona) => (
                  <Card
                    key={persona.id}
                    className="group relative overflow-hidden glass hover:border-primary/60 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
                  >
                    <Link href={`/chat/${persona.id}`} className="block p-8 space-y-5">
                      <div className="flex items-start gap-5">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/30 to-chart-3/30 flex items-center justify-center text-primary font-black text-2xl flex-shrink-0 group-hover:scale-125 group-hover:rotate-6 transition-all duration-500 border-2 border-primary/40">
                          {persona.name[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-xl mb-2 group-hover:text-gradient transition-all">
                            {persona.name}
                          </h3>
                          <p className="text-sm text-muted-foreground font-medium">{persona.age} years old</p>
                        </div>
                      </div>

                      <p className="text-base text-foreground/80 leading-relaxed">{persona.shortDescription}</p>

                      <div className="pt-2 flex flex-wrap gap-2">
                        {persona.personalityTraits.slice(0, 3).map((trait) => (
                          <span
                            key={trait}
                            className="px-3 py-1.5 text-xs rounded-lg bg-muted/50 text-muted-foreground font-semibold border border-border/50"
                          >
                            {trait}
                          </span>
                        ))}
                      </div>

                      <div className="pt-3 flex items-center gap-2 text-base text-primary font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                        Start Talking
                        <svg
                          className="w-5 h-5 group-hover:translate-x-2 transition-transform"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                      </div>
                    </Link>
                  </Card>
                ))}
              </div>
            </div>
          )
        })}
      </section>

      {/* Bottom CTA */}
      <section className="px-4 py-24 glass border-t border-border/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1),transparent_50%)] -z-10" />

        <div className="max-w-4xl mx-auto text-center space-y-10">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">Not Sure Where to Start?</h2>
          <p className="text-xl text-muted-foreground font-light">
            Try one of our most popular personas to get a feel for genuine AI conversations.
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-2xl glass border-2 border-primary/40 hover:border-primary/60 font-bold px-8 py-6 text-base bg-transparent"
            >
              <Link href="/chat/calm-listener">Talk to Maya</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-2xl glass border-2 border-primary/40 hover:border-primary/60 font-bold px-8 py-6 text-base bg-transparent"
            >
              <Link href="/chat/reality-check-friend">Talk to Priya</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
