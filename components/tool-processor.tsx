"use client"

import { useCallback, useRef, useState } from "react"
import { UploadCloud, FileText, X, ArrowUp, ArrowDown, Loader2, CheckCircle2, Download, RotateCcw } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { COLOR_CLASSES, type Tool } from "@/lib/tools"

type Status = "idle" | "ready" | "processing" | "done" | "error"

/** Serializable subset of Tool — excludes the `icon` component which cannot
 * be passed from a Server Component to this Client Component. */
export type ProcessorTool = Omit<Tool, "icon">

interface ResultFile {
  url: string
  filename: string
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function ToolProcessor({ tool }: { tool: ProcessorTool }) {
  const colors = COLOR_CLASSES[tool.color]
  const inputRef = useRef<HTMLInputElement>(null)
  const [files, setFiles] = useState<File[]>([])
  const [dragOver, setDragOver] = useState(false)
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<ResultFile | null>(null)
  const [options, setOptions] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {}
    tool.options?.forEach((o) => {
      if (o.defaultValue) initial[o.key] = o.defaultValue
    })
    return initial
  })

  const addFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) return
      const incoming = Array.from(fileList)
      setFiles((prev) => {
        const next = tool.input.multiple ? [...prev, ...incoming] : incoming.slice(0, 1)
        return next
      })
      setStatus("ready")
      setError(null)
      setResult(null)
    },
    [tool.input.multiple],
  )

  const removeFile = (index: number) => {
    setFiles((prev) => {
      const next = prev.filter((_, i) => i !== index)
      if (next.length === 0) setStatus("idle")
      return next
    })
  }

  const moveFile = (index: number, dir: -1 | 1) => {
    setFiles((prev) => {
      const next = [...prev]
      const target = index + dir
      if (target < 0 || target >= next.length) return prev
      ;[next[index], next[target]] = [next[target], next[index]]
      return next
    })
  }

  const handleProcess = async () => {
    if (files.length === 0) return
    if (!tool.functional) {
      setError("This tool is a demo preview and does not process files yet. Try Merge, Split, Compress, Rotate, Organize, Page Numbers, Watermark, or JPG to PDF.")
      setStatus("error")
      return
    }

    setStatus("processing")
    setError(null)
    try {
      const formData = new FormData()
      files.forEach((file) => formData.append("files", file))
      formData.append("options", JSON.stringify(options))

      const res = await fetch(`/api/tools/${tool.slug}`, {
        method: "POST",
        body: formData,
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || "Something went wrong while processing your file.")
      }

      const disposition = res.headers.get("Content-Disposition") || ""
      const match = disposition.match(/filename="?([^"]+)"?/)
      const filename = match?.[1] || "result.pdf"
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      setResult({ url, filename })
      setStatus("done")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error")
      setStatus("error")
    }
  }

  const reset = () => {
    setFiles([])
    setStatus("idle")
    setError(null)
    if (result) URL.revokeObjectURL(result.url)
    setResult(null)
  }

  if (status === "done" && result) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <CheckCircle2 className="h-8 w-8 text-emerald-600" />
        </span>
        <h2 className="mt-5 text-2xl font-bold text-card-foreground">Your file is ready!</h2>
        <p className="mt-2 text-muted-foreground">Your {tool.title.toLowerCase()} operation completed successfully.</p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={result.url} download={result.filename} className={buttonVariants({ size: "lg" })}>
            <Download className="h-5 w-5" />
            Download file
          </a>
          <Button size="lg" variant="outline" onClick={reset}>
            <RotateCcw className="h-5 w-5" />
            Start over
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          addFiles(e.dataTransfer.files)
        }}
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 text-center transition-colors ${
          dragOver ? "border-primary bg-accent/50" : "border-border bg-card"
        }`}
      >
        <span className={`flex h-16 w-16 items-center justify-center rounded-2xl ${colors.iconBg}`}>
          <UploadCloud className={`h-8 w-8 ${colors.text}`} />
        </span>
        <p className="mt-4 text-lg font-semibold text-card-foreground">
          Drag and drop your file{tool.input.multiple ? "s" : ""} here
        </p>
        <p className="mt-1 text-sm text-muted-foreground">or click the button below to browse</p>
        <Button className="mt-5" size="lg" onClick={() => inputRef.current?.click()}>
          Select file{tool.input.multiple ? "s" : ""}
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept={tool.input.accept}
          multiple={tool.input.multiple}
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>

      {files.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-card-foreground">
            Selected file{files.length > 1 ? "s" : ""} ({files.length})
          </h3>
          <ul className="mt-3 flex flex-col gap-2">
            {files.map((file, index) => (
              <li
                key={`${file.name}-${index}`}
                className="flex items-center gap-3 rounded-lg border border-border bg-background p-3"
              >
                <FileText className="h-5 w-5 shrink-0 text-primary" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{formatBytes(file.size)}</p>
                </div>
                {tool.input.multiple && files.length > 1 && (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => moveFile(index, -1)}
                      disabled={index === 0}
                      className="rounded p-1 text-muted-foreground hover:bg-muted disabled:opacity-30"
                      aria-label="Move up"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => moveFile(index, 1)}
                      disabled={index === files.length - 1}
                      className="rounded p-1 text-muted-foreground hover:bg-muted disabled:opacity-30"
                      aria-label="Move down"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                  </div>
                )}
                <button
                  onClick={() => removeFile(index)}
                  className="rounded p-1 text-muted-foreground hover:bg-muted"
                  aria-label="Remove file"
                >
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {files.length > 0 && tool.options && tool.options.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-card-foreground">Options</h3>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {tool.options.map((opt) => (
              <div key={opt.key} className="flex flex-col gap-1.5">
                <label htmlFor={opt.key} className="text-sm font-medium text-foreground">
                  {opt.label}
                </label>
                {opt.type === "select" ? (
                  <select
                    id={opt.key}
                    value={options[opt.key] ?? ""}
                    onChange={(e) => setOptions((o) => ({ ...o, [opt.key]: e.target.value }))}
                    className="h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    {opt.options?.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={opt.key}
                    type={opt.type}
                    placeholder={opt.placeholder}
                    value={options[opt.key] ?? ""}
                    onChange={(e) => setOptions((o) => ({ ...o, [opt.key]: e.target.value }))}
                    className="h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {files.length > 0 && (
        <div className="flex justify-end">
          <Button size="lg" onClick={handleProcess} disabled={status === "processing"}>
            {status === "processing" ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Processing...
              </>
            ) : (
              tool.actionLabel
            )}
          </Button>
        </div>
      )}
    </div>
  )
}
