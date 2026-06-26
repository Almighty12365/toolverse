import Link from "next/link"
import { COLOR_CLASSES, type Tool } from "@/lib/tools"

export function ToolCard({ tool }: { tool: Tool }) {
  const colors = COLOR_CLASSES[tool.color]
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
    >
      <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors.iconBg}`}>
        <tool.icon className={`h-6 w-6 ${colors.text}`} />
      </span>
      <h3 className="mt-4 text-base font-semibold text-card-foreground">{tool.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{tool.description}</p>
    </Link>
  )
}
