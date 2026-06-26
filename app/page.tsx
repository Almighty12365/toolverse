import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ToolCard } from "@/components/tool-card"
import { TOOLS } from "@/lib/tools"
import { ShieldCheck, Zap, Infinity as InfinityIcon } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-gradient-to-b from-accent/40 to-background">
          <div className="mx-auto max-w-4xl px-6 py-16 text-center sm:py-20">

            <h1 className="text-balance text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
              Every tool you need
              <br />
              to work with PDFs
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              Every PDF tool you need, powered by ToolVerse.
              Fast, secure and effortless.
              Merge, split, compress, convert, edit and organize
              your PDFs in seconds.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

              <a
                href="#tools"
                className="rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition hover:scale-105"
              >
                Explore All Tools
              </a>

              <a
                href="#features"
                className="rounded-xl border border-border px-7 py-3 text-sm font-semibold transition hover:bg-muted"
              >
                How it Works
              </a>

            </div>

          </div>
        </section>

        {/* Tools */}
        <section
          id="tools"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {TOOLS.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
              />
            ))}
          </div>
        </section>
                {/* Features */}
        <section
          id="features"
          className="border-t border-border bg-muted/40"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
            <Feature
              icon={Zap}
              title="Fast and simple"
              description="Process your documents in seconds with a clean, distraction-free interface designed for getting things done."
            />

            <Feature
              icon={ShieldCheck}
              title="Secure processing"
              description="Your files are processed on demand and are not stored permanently. Your privacy is always respected."
            />

            <Feature
              icon={InfinityIcon}
              title="Free to use"
              description="Access the essential PDF tools you need without limits, paywalls, or watermarks on your documents."
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

function Feature({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center transition-all hover:-translate-y-1 hover:shadow-lg">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
        <Icon className="h-7 w-7 text-primary" />
      </span>

      <h3 className="mt-5 text-lg font-semibold text-foreground">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        {description}
      </p>
    </div>
  )
}