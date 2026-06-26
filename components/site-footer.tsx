import Link from "next/link"
import { TOOLS, CATEGORIES } from "@/lib/tools"
import { BrandLogo } from "@/components/brand-logo"

export function SiteFooter() {
  const byCategory = CATEGORIES.map((category) => ({
    category,
    tools: TOOLS.filter((t) => t.category === category),
  }))

  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {byCategory.map(({ category, tools }) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-foreground">{category}</h3>
              <ul className="mt-3 space-y-2">
                {tools.map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {tool.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <BrandLogo />
          <p className="text-sm text-muted-foreground">
            {"\u00A9"} {new Date().getFullYear()} ToolVerse. A modern PDF toolkit built with Next.js.
          </p>
        </div>
      </div>
    </footer>
  )
}
