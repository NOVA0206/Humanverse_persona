import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { PERSONAS } from "@/lib/personas"

export default function LandingPage() {
  const categories = ["Emotional & Social", "Adult & Life", "Career & Tech", "India-Specific"] as const
  const featuredPersonas = PERSONAS.slice(0, 6)

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative px-4 py-32 md:py-48 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.15),transparent_50%)] -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.12),transparent_50%)] -z-10" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] -z-10" />

        <div className="max-w-6xl mx-auto text-center space-y-12 relative">
          {/* Animated badge */}
          <div className="inline-flex items-center gap-3 px-6 py-3 glass rounded-full text-sm font-medium animate-float">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
            </span>
            <span className="text-gradient font-semibold">AI Personas That Feel Human</span>
          </div>

          {/* Making typography bolder and more immersive */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-balance leading-[0.9]">
            Not chatbots.
            <br />
            <span className="text-gradient">Digital humans.</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed font-light">
            Experience conversations with AI personas that remember you, have opinions, set boundaries, and feel like
            talking to real people.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <Button
              asChild
              size="lg"
              className="text-lg px-14 py-8 rounded-2xl bg-primary hover:bg-primary/90 glow-strong font-semibold text-lg h-auto"
            >
              <Link href="/auth/login">Enter HUMANVERSE</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-lg px-14 py-8 rounded-2xl border-2 border-primary/40 hover:border-primary/60 glass h-auto font-semibold bg-transparent"
            >
              <Link href="#explore">Explore Personas</Link>
            </Button>
          </div>

          {/* Redesigning stats with more visual impact */}
          <div className="pt-20 grid grid-cols-3 gap-8 md:gap-16 max-w-4xl mx-auto">
            <div className="glass p-6 rounded-3xl">
              <div className="text-5xl md:text-6xl font-black text-gradient mb-2">{PERSONAS.length}</div>
              <div className="text-sm md:text-base text-muted-foreground font-medium">Unique Personas</div>
            </div>
            <div className="glass p-6 rounded-3xl">
              <div className="text-5xl md:text-6xl font-black text-gradient mb-2">4</div>
              <div className="text-sm md:text-base text-muted-foreground font-medium">Life Categories</div>
            </div>
            <div className="glass p-6 rounded-3xl">
              <div className="text-5xl md:text-6xl font-black text-gradient mb-2">∞</div>
              <div className="text-sm md:text-base text-muted-foreground font-medium">Human Moments</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Personas */}
      <section id="explore" className="px-4 py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background -z-10" />

        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-6 mb-20">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
              Meet Your <span className="text-gradient">Digital Circle</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance font-light">
              Each persona has a distinct personality, background, speaking style, and emotional intelligence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPersonas.map((persona, idx) => (
              <Card
                key={persona.id}
                className="group relative p-8 glass hover:border-primary/60 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/30 overflow-hidden"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-chart-3/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

                <div className="flex items-start gap-5 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/30 to-chart-3/30 flex items-center justify-center text-primary font-black text-2xl flex-shrink-0 group-hover:scale-125 group-hover:rotate-6 transition-all duration-500 border-2 border-primary/40">
                    {persona.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-2xl mb-2 group-hover:text-gradient transition-all">{persona.name}</h3>
                    <p className="text-sm text-muted-foreground font-medium">
                      {persona.age} • {persona.category}
                    </p>
                  </div>
                </div>

                <p className="text-base text-foreground/80 leading-relaxed mb-6">{persona.shortDescription}</p>

                <div className="flex items-center gap-2 text-primary font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Start Talking
                  <svg
                    className="w-5 h-5 group-hover:translate-x-2 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-2xl border-2 border-primary/40 glass px-12 py-7 text-lg font-semibold bg-transparent"
            >
              <Link href="/auth/login">Explore All {PERSONAS.length} Personas</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="px-4 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-4xl md:text-5xl font-bold">
              How it <span className="text-gradient">works</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Built on advanced persona architecture for genuinely human conversations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-6 text-center group">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary/20 to-chart-3/20 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform border border-primary/30">
                <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold">Choose a persona</h3>
              <p className="text-muted-foreground leading-relaxed">
                Browse {PERSONAS.length} unique digital humans. Each with distinct personality, background, and
                communication style.
              </p>
            </div>

            <div className="space-y-6 text-center group">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-chart-2/20 to-chart-4/20 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform border border-chart-2/30">
                <svg className="w-10 h-10 text-chart-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold">Natural conversations</h3>
              <p className="text-muted-foreground leading-relaxed">
                They remember context. They have opinions. They might disagree. Just like talking to a real person.
              </p>
            </div>

            <div className="space-y-6 text-center group">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-chart-3/20 to-primary/20 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform border border-chart-3/30">
                <svg className="w-10 h-10 text-chart-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold">Build connections</h3>
              <p className="text-muted-foreground leading-relaxed">
                Long-term memory means every conversation builds on previous ones. Real relationships over time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="px-4 py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(239,68,68,0.08),transparent_50%)] -z-10" />

        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 mb-20">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
              Why We're <span className="text-gradient">Different</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
              We didn't build another assistant. We built digital humans.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <Card className="p-10 space-y-6 bg-destructive/5 border-2 border-destructive/40 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-destructive/10 rounded-full blur-3xl -z-10" />
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 rounded-full bg-destructive animate-pulse" />
                <h3 className="font-bold text-2xl">Traditional AI Chatbots</h3>
              </div>
              <ul className="space-y-4 text-base">
                <li className="flex items-start gap-3">
                  <span className="text-destructive mt-1 text-2xl font-bold">✕</span>
                  <span className="text-foreground/70">"I am here to help you today"</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-destructive mt-1 text-2xl font-bold">✕</span>
                  <span className="text-foreground/70">Generic bullet-point advice</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-destructive mt-1 text-2xl font-bold">✕</span>
                  <span className="text-foreground/70">Artificially positive responses</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-destructive mt-1 text-2xl font-bold">✕</span>
                  <span className="text-foreground/70">No personality or character</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-destructive mt-1 text-2xl font-bold">✕</span>
                  <span className="text-foreground/70">Forgets everything quickly</span>
                </li>
              </ul>
            </Card>

            <Card className="p-10 space-y-6 border-2 border-primary/60 glass relative overflow-hidden glow">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10" />
              <div className="flex items-center gap-4">
                <div className="relative flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-primary" />
                </div>
                <h3 className="font-bold text-2xl text-gradient">HUMANVERSE</h3>
              </div>
              <ul className="space-y-4 text-base">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-2xl font-bold">✓</span>
                  <span className="text-foreground font-medium">Talks like a real human being</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-2xl font-bold">✓</span>
                  <span className="text-foreground font-medium">Natural, flowing conversations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-2xl font-bold">✓</span>
                  <span className="text-foreground font-medium">Real opinions and emotions</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-2xl font-bold">✓</span>
                  <span className="text-foreground font-medium">Unique personality & boundaries</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1 text-2xl font-bold">✓</span>
                  <span className="text-foreground font-medium">Remembers your entire history</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.2),transparent_70%)] -z-10" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.1)_1px,transparent_1px)] bg-[size:6rem_6rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] -z-10" />

        <div className="max-w-5xl mx-auto text-center space-y-12 relative">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-balance leading-[0.95]">
            Ready to experience
            <br />
            <span className="text-gradient">genuinely human AI?</span>
          </h2>
          <p className="text-2xl text-muted-foreground text-balance max-w-3xl mx-auto font-light">
            Join thousands having real, meaningful conversations with our {PERSONAS.length} unique personas
          </p>
          <Button
            asChild
            size="lg"
            className="text-xl px-16 py-9 rounded-2xl bg-primary hover:bg-primary/90 glow-strong font-bold h-auto"
          >
            <Link href="/auth/login">Enter HUMANVERSE</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-20 border-t border-border/50 glass">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
            <div className="text-center md:text-left">
              <h3 className="font-black text-3xl mb-4">
                <span className="text-gradient">HUMANVERSE</span>
              </h3>
              <p className="text-muted-foreground text-lg font-light">AI that feels genuinely human</p>
            </div>
            <div className="flex gap-12 text-base font-medium">
              <Link href="/auth/login" className="hover:text-primary transition-colors">
                Get Started
              </Link>
              <Link href="#explore" className="hover:text-primary transition-colors">
                Personas
              </Link>
              <Link href="#how-it-works" className="hover:text-primary transition-colors">
                How It Works
              </Link>
            </div>
          </div>
          <div className="pt-10 border-t border-border/30 text-center text-base text-muted-foreground font-light">
            © 2025 HUMANVERSE — Building genuine human connections in the digital age
          </div>
        </div>
      </footer>
    </main>
  )
}
