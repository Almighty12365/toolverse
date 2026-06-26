import Link from "next/link"
import { Boxes } from "lucide-react"

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`} aria-label="ToolVerse home">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
        <Boxes className="h-5 w-5 text-primary-foreground" />
      </span>
      <span className="text-xl font-extrabold tracking-tight text-foreground">
        Tool<span className="text-primary">Verse</span>
      </span>
    </Link>
  )
}
