import { type NextRequest, NextResponse } from "next/server"
import { PDFDocument, degrees, rgb, StandardFonts } from "pdf-lib"
import { getTool } from "@/lib/tools"

export const runtime = "nodejs"
export const maxDuration = 60

type Options = Record<string, string>

function parsePageList(value: string | undefined, max: number): number[] {
  if (!value) return []
  return value
    .split(",")
    .map((s) => Number.parseInt(s.trim(), 10))
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= max)
    .map((n) => n - 1)
}

async function loadPdf(file: File): Promise<PDFDocument> {
  const bytes = new Uint8Array(await file.arrayBuffer())
  return PDFDocument.load(bytes, { ignoreEncryption: true })
}

async function mergePdf(files: File[]): Promise<Uint8Array> {
  const out = await PDFDocument.create()
  for (const file of files) {
    const doc = await loadPdf(file)
    const pages = await out.copyPages(doc, doc.getPageIndices())
    pages.forEach((p) => out.addPage(p))
  }
  return out.save()
}

async function splitPdf(files: File[], options: Options): Promise<Uint8Array> {
  const doc = await loadPdf(files[0])
  const total = doc.getPageCount()
  const from = Math.max(1, Number.parseInt(options.from || "1", 10) || 1)
  const to = Math.min(total, Number.parseInt(options.to || `${total}`, 10) || total)
  if (from > to) throw new Error("The 'from' page cannot be greater than the 'to' page.")
  const out = await PDFDocument.create()
  const indices = Array.from({ length: to - from + 1 }, (_, i) => from - 1 + i)
  const pages = await out.copyPages(doc, indices)
  pages.forEach((p) => out.addPage(p))
  return out.save()
}

async function compressPdf(files: File[]): Promise<Uint8Array> {
  const doc = await loadPdf(files[0])
  // Re-save with object streams enabled to reduce size and strip metadata.
  doc.setTitle("")
  doc.setAuthor("")
  doc.setSubject("")
  doc.setKeywords([])
  doc.setProducer("")
  doc.setCreator("")
  return doc.save({ useObjectStreams: true })
}

async function rotatePdf(files: File[], options: Options): Promise<Uint8Array> {
  const doc = await loadPdf(files[0])
  const angle = Number.parseInt(options.angle || "90", 10) || 90
  doc.getPages().forEach((page) => {
    const current = page.getRotation().angle
    page.setRotation(degrees((current + angle) % 360))
  })
  return doc.save()
}

async function organizePdf(files: File[], options: Options): Promise<Uint8Array> {
  const doc = await loadPdf(files[0])
  const total = doc.getPageCount()
  const toRemove = parsePageList(options.remove, total).sort((a, b) => b - a)
  if (toRemove.length === 0) throw new Error("Enter at least one valid page number to remove.")
  if (toRemove.length >= total) throw new Error("You cannot remove every page from the document.")
  toRemove.forEach((index) => doc.removePage(index))
  return doc.save()
}

async function pageNumbersPdf(files: File[], options: Options): Promise<Uint8Array> {
  const doc = await loadPdf(files[0])
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const position = options.position || "bottom-center"
  const size = 11
  doc.getPages().forEach((page, i) => {
    const { width, height } = page.getSize()
    const text = `${i + 1}`
    const textWidth = font.widthOfTextAtSize(text, size)
    const margin = 24
    let x = width / 2 - textWidth / 2
    let y = margin
    if (position.includes("right")) x = width - margin - textWidth
    if (position.includes("left")) x = margin
    if (position.includes("center")) x = width / 2 - textWidth / 2
    if (position.startsWith("top")) y = height - margin
    page.drawText(text, { x, y, size, font, color: rgb(0.2, 0.2, 0.2) })
  })
  return doc.save()
}

async function watermarkPdf(files: File[], options: Options): Promise<Uint8Array> {
  const doc = await loadPdf(files[0])
  const font = await doc.embedFont(StandardFonts.HelveticaBold)
  const text = (options.text || "CONFIDENTIAL").slice(0, 60)
  const opacity = Math.min(1, Math.max(0.05, Number.parseFloat(options.opacity || "0.3") || 0.3))
  doc.getPages().forEach((page) => {
    const { width, height } = page.getSize()
    const size = Math.min(width, height) / 8
    const textWidth = font.widthOfTextAtSize(text, size)
    page.drawText(text, {
      x: width / 2 - textWidth / 2,
      y: height / 2,
      size,
      font,
      color: rgb(0.6, 0.1, 0.1),
      opacity,
      rotate: degrees(45),
    })
  })
  return doc.save()
}

async function jpgToPdf(files: File[]): Promise<Uint8Array> {
  const out = await PDFDocument.create()
  for (const file of files) {
    const bytes = new Uint8Array(await file.arrayBuffer())
    const isPng = file.type.includes("png") || file.name.toLowerCase().endsWith(".png")
    const image = isPng ? await out.embedPng(bytes) : await out.embedJpg(bytes)
    const page = out.addPage([image.width, image.height])
    page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height })
  }
  return out.save()
}

const HANDLERS: Record<string, (files: File[], options: Options) => Promise<Uint8Array>> = {
  "merge-pdf": (files) => mergePdf(files),
  "split-pdf": splitPdf,
  "compress-pdf": (files) => compressPdf(files),
  "rotate-pdf": rotatePdf,
  "organize-pdf": organizePdf,
  "page-numbers": pageNumbersPdf,
  "watermark-pdf": watermarkPdf,
  "jpg-to-pdf": (files) => jpgToPdf(files),
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tool = getTool(slug)

  if (!tool) {
    return NextResponse.json({ error: "Unknown tool." }, { status: 404 })
  }

  const handler = HANDLERS[slug]
  if (!handler) {
    return NextResponse.json(
      { error: "This tool is a demo preview and does not process files yet." },
      { status: 501 },
    )
  }

  try {
    const formData = await req.formData()
    const files = formData.getAll("files").filter((f): f is File => f instanceof File)
    const optionsRaw = formData.get("options")
    const options: Options = typeof optionsRaw === "string" ? JSON.parse(optionsRaw) : {}

    if (files.length === 0) {
      return NextResponse.json({ error: "No files were uploaded." }, { status: 400 })
    }
    if (!tool.input.multiple && files.length > 1) {
      return NextResponse.json({ error: "This tool accepts only one file." }, { status: 400 })
    }

    const result = await handler(files, options)
    const filename = `${slug}.pdf`

    return new NextResponse(result as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": String(result.byteLength),
      },
    })
  } catch (err) {
    console.log("[v0] PDF processing error:", err instanceof Error ? err.message : err)
    const message =
      err instanceof Error ? err.message : "Something went wrong while processing your file."
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
