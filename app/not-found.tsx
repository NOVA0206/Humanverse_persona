import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center space-y-6">
        <h1 className="text-6xl font-bold text-primary">404</h1>
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold">Persona not found</h2>
          <p className="text-muted-foreground">The persona you're looking for doesn't exist.</p>
        </div>
        <Button asChild className="rounded-full">
          <Link href="/personas">Browse all personas</Link>
        </Button>
      </div>
    </div>
  )
}
