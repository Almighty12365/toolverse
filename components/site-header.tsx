"use client"

import Link from "next/link"
import { useState } from "react"
import {
  Menu,
  X,
  ChevronDown,
  Search,
} from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { TOOLS, COLOR_CLASSES } from "@/lib/tools"
import { BrandLogo } from "@/components/brand-logo"

const PRIMARY_LINKS = TOOLS.slice(0, 4)

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [toolsOpen, setToolsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#070B14]/80 backdrop-blur-2xl">
      <div className="mx-auto flex h-24 max-w-[1500px] items-center px-8">

        {/* Left */}

        <div className="flex items-center gap-10">

          <BrandLogo />

          <nav className="hidden xl:flex items-center gap-2">

            {PRIMARY_LINKS.map((tool) => (

              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="rounded-xl px-4 py-2 text-sm font-medium text-white/70 transition-all duration-300 hover:bg-white/5 hover:text-white"
              >
                {tool.title}
              </Link>

            ))}

            <div
              className="relative"
              onMouseEnter={() => setToolsOpen(true)}
              onMouseLeave={() => setToolsOpen(false)}
            >

              <button
                aria-expanded={toolsOpen}
                className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-white/70 transition-all duration-300 hover:bg-white/5 hover:text-white"
              >
                All PDF Tools

                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    toolsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {toolsOpen && (
 <div
  className="absolute left-0 top-full z-50 w-[760px] max-h-[70vh] overflow-y-auto rounded-3xl border border-white/10 bg-[#0E1424]/95 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.45)] backdrop-blur-3xl"
>

    <div className="mb-5 flex items-center justify-between">

      <div>
        <h3 className="text-lg font-semibold text-white">
          All PDF Tools
        </h3>

        <p className="mt-1 text-sm text-white/50">
          Professional PDF utilities for every workflow.
        </p>
      </div>

      <div className="rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1 text-xs font-medium text-violet-300">
        {TOOLS.length} Tools
      </div>

    </div>

    <div className="grid grid-cols-4 gap-4">

      {TOOLS.map((tool) => {

        const colors = COLOR_CLASSES[tool.color]

        return (

          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="group flex items-start gap-4 rounded-2xl border border-transparent p-4 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]"
          >

            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${colors.iconBg}`}
            >
              <tool.icon
                className={`h-5 w-5 transition-transform duration-300 group-hover:scale-110 ${colors.text}`}
              />
            </span>

            <div className="flex flex-col">

              <span className="font-semibold text-white transition-colors group-hover:text-violet-300">
                {tool.title}
              </span>

              <span className="mt-1 line-clamp-2 text-xs leading-5 text-white/45">
                {tool.description}
              </span>

            </div>

          </Link>

        )
      })}

    </div>

  </div>
)}

</div>

<div className="mx-10 hidden flex-1 xl:flex">

  <div className="relative w-full max-w-xl">

    <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-white/35" />

    <input
      type="text"
      placeholder="Search tools, features, PDF converters..."
      className="h-14 w-full rounded-2xl border border-white/10 bg-white/[0.03] pl-14 pr-5 text-sm text-white placeholder:text-white/35 outline-none transition-all duration-300 focus:border-violet-500/60 focus:bg-white/[0.05] focus:ring-4 focus:ring-violet-500/10"
    />

  </div>

</div>
</nav>

</div>
<div className="hidden xl:flex items-center gap-4 shrink-0">

  <Link
    href="/login"
    className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white/80 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
  >
    Login
  </Link>

  <Link
    href="/signup"
    className="rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_35px_rgba(124,58,237,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_18px_45px_rgba(124,58,237,0.60)]"
  >
    Sign up
  </Link>

</div>

<button
  className="ml-auto inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-white transition-all duration-300 hover:bg-white/[0.06] xl:hidden"
  onClick={() => setMobileOpen((v) => !v)}
  aria-label="Toggle menu"
  aria-expanded={mobileOpen}
>
  {mobileOpen ? (
    <X className="h-6 w-6" />
  ) : (
    <Menu className="h-6 w-6" />
  )}
</button>

</div>
{mobileOpen && (
  <div className="border-t border-white/10 bg-[#070B14]/95 backdrop-blur-3xl xl:hidden">

    <div className="mx-auto max-w-[1500px] px-6 py-6">

      {/* Mobile Search */}

      <div className="relative mb-6">

        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-white/35" />

        <input
          type="text"
          placeholder="Search PDF tools..."
          className="h-14 w-full rounded-2xl border border-white/10 bg-white/[0.03] pl-14 pr-5 text-sm text-white placeholder:text-white/35 outline-none transition-all duration-300 focus:border-violet-500/50"
        />

      </div>

      {/* Navigation */}

      <div className="grid gap-2">

        {TOOLS.map((tool) => {
          const colors = COLOR_CLASSES[tool.color]

          return (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              onClick={() => setMobileOpen(false)}
              className="group flex items-center gap-4 rounded-2xl border border-transparent p-4 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]"
            >
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${colors.iconBg}`}
              >
                <tool.icon
                  className={`h-5 w-5 transition-transform duration-300 group-hover:scale-110 ${colors.text}`}
                />
              </span>

              <div className="flex flex-col">

                <span className="font-medium text-white">
                  {tool.title}
                </span>

                <span className="mt-1 text-xs text-white/45 line-clamp-1">
                  {tool.description}
                </span>

              </div>
            </Link>
          )
        })}

      </div>

      {/* CTA */}

      <div className="mt-8 grid gap-3 border-t border-white/10 pt-6">

        <Link
          href="/login"
          onClick={() => setMobileOpen(false)}
          className="flex h-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] font-semibold text-white transition-all duration-300 hover:bg-white/[0.06]"
        >
          Login
        </Link>

        <Link
          href="/signup"
          onClick={() => setMobileOpen(false)}
          className="flex h-12 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-blue-600 font-semibold text-white shadow-[0_10px_35px_rgba(124,58,237,0.45)] transition-all duration-300 hover:scale-[1.02]"
        >
          Sign up
        </Link>

      </div>

    </div>

  </div>
)}

</header>
)
}