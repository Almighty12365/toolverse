import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ToolProcessor } from "@/components/tool-processor"
import { ToolCard } from "@/components/tool-card"
import { TOOLS, getTool, COLOR_CLASSES } from "@/lib/tools"

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ slug: tool.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const tool = getTool(slug)
  if (!tool) return { title: "Tool not found | PDFLove" }
  return {
    title: `${tool.title} | PDFLove`,
    description: tool.description,
  }
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const tool = getTool(slug)
  if (!tool) notFound()

  const { icon: _icon, ...processorTool } = tool
  const colors = COLOR_CLASSES[tool.color]
  const related = TOOLS.filter((t) => t.category === tool.category && t.slug !== tool.slug).slice(0, 4)
  const fallbackRelated = TOOLS.filter((t) => t.slug !== tool.slug).slice(0, 4)
  const relatedTools = related.length > 0 ? related : fallbackRelated

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-gradient-to-b from-accent/40 to-background">
          <div className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 lg:px-8">
            <span className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${colors.iconBg}`}>
              <tool.icon className={`h-8 w-8 ${colors.text}`} />
            </span>
            <h1 className="mt-5 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {tool.title}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {tool.longDescription}
            </p>
            {!tool.functional && (
              <p className="mx-auto mt-4 inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-medium text-amber-700">
                Demo preview — processing for this tool is coming soon
              </p>
            )}
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
          <ToolProcessor tool={processorTool} />
        </section>

        <section
  id="features"
  className="border-t border-border bg-muted/40"
>
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Related tools</h2>
              <Link href="/" className="text-sm font-medium text-primary hover:underline">
                View all tools
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedTools.map((t) => (
                <ToolCard key={t.slug} tool={t} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
