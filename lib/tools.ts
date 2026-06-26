import {
  Combine,
  Scissors,
  Minimize2,
  RotateCw,
  Stamp,
  Hash,
  LayoutGrid,
  ImageIcon,
  FileImage,
  Lock,
  Unlock,
  FileText,
  FileType,
  Presentation,
  Sheet,
  PenLine,
  Crop,
  Eraser,
  GitCompare,
  ScanLine,
  Wrench,
  FileCode,
  type LucideIcon,
} from "lucide-react"

export type ToolCategory =
  | "Organize"
  | "Optimize"
  | "Convert to PDF"
  | "Convert from PDF"
  | "Edit"
  | "Security"

export type ToolColor = "red" | "blue" | "green" | "yellow" | "purple" | "teal"

export interface ToolInput {
  /** accepted file mime/extension hint passed to the file input */
  accept: string
  /** allow selecting more than one file */
  multiple: boolean
}

export interface ToolOption {
  key: string
  label: string
  type: "select" | "text" | "number"
  options?: { label: string; value: string }[]
  placeholder?: string
  defaultValue?: string
}

export interface Tool {
  slug: string
  title: string
  description: string
  longDescription: string
  icon: LucideIcon
  color: ToolColor
  category: ToolCategory
  /** whether the server-side processing is implemented */
  functional: boolean
  input: ToolInput
  options?: ToolOption[]
  /** label for the primary action button on the tool page */
  actionLabel: string
}

const PDF_ACCEPT = "application/pdf,.pdf"
const IMAGE_ACCEPT = "image/jpeg,image/png,.jpg,.jpeg,.png"

export const TOOLS: Tool[] = [
  {
    slug: "merge-pdf",
    title: "Merge PDF",
    description: "Combine PDFs in the order you want with the easiest PDF merger available.",
    longDescription:
      "Combine multiple PDF files into a single document. Drag to reorder your files, then merge them into one PDF in seconds.",
    icon: Combine,
    color: "red",
    category: "Organize",
    functional: true,
    input: { accept: PDF_ACCEPT, multiple: true },
    actionLabel: "Merge PDF",
  },
  {
    slug: "split-pdf",
    title: "Split PDF",
    description: "Separate one page or a whole set for easy conversion into independent PDF files.",
    longDescription:
      "Extract a range of pages from your PDF into a brand new document. Choose the first and last page to keep.",
    icon: Scissors,
    color: "red",
    category: "Organize",
    functional: true,
    input: { accept: PDF_ACCEPT, multiple: false },
    options: [
      { key: "from", label: "From page", type: "number", placeholder: "1", defaultValue: "1" },
      { key: "to", label: "To page", type: "number", placeholder: "Last page" },
    ],
    actionLabel: "Split PDF",
  },
  {
    slug: "compress-pdf",
    title: "Compress PDF",
    description: "Reduce file size while optimizing for maximal PDF quality.",
    longDescription:
      "Shrink the size of your PDF by stripping redundant metadata and optimizing the document structure.",
    icon: Minimize2,
    color: "green",
    category: "Optimize",
    functional: true,
    input: { accept: PDF_ACCEPT, multiple: false },
    actionLabel: "Compress PDF",
  },
  {
    slug: "rotate-pdf",
    title: "Rotate PDF",
    description: "Rotate your PDFs the way you need them. You can even rotate multiple PDFs at once.",
    longDescription: "Rotate every page of your PDF clockwise or counter-clockwise by 90, 180 or 270 degrees.",
    icon: RotateCw,
    color: "red",
    category: "Organize",
    functional: true,
    input: { accept: PDF_ACCEPT, multiple: false },
    options: [
      {
        key: "angle",
        label: "Rotation",
        type: "select",
        defaultValue: "90",
        options: [
          { label: "90° clockwise", value: "90" },
          { label: "180°", value: "180" },
          { label: "270° (90° counter-clockwise)", value: "270" },
        ],
      },
    ],
    actionLabel: "Rotate PDF",
  },
  {
    slug: "organize-pdf",
    title: "Organize PDF",
    description: "Delete pages or remove the ones you don't need from your document.",
    longDescription:
      "Remove unwanted pages from your PDF. Enter the page numbers you want to delete, separated by commas.",
    icon: LayoutGrid,
    color: "red",
    category: "Organize",
    functional: true,
    input: { accept: PDF_ACCEPT, multiple: false },
    options: [
      {
        key: "remove",
        label: "Pages to remove (e.g. 1,3,5)",
        type: "text",
        placeholder: "1,3,5",
      },
    ],
    actionLabel: "Organize PDF",
  },
  {
    slug: "page-numbers",
    title: "Add Page Numbers",
    description: "Add page numbers into PDFs with ease. Choose your positions and style.",
    longDescription: "Insert page numbers into your PDF. Pick the position where the numbers should appear.",
    icon: Hash,
    color: "blue",
    category: "Edit",
    functional: true,
    input: { accept: PDF_ACCEPT, multiple: false },
    options: [
      {
        key: "position",
        label: "Position",
        type: "select",
        defaultValue: "bottom-center",
        options: [
          { label: "Bottom center", value: "bottom-center" },
          { label: "Bottom right", value: "bottom-right" },
          { label: "Bottom left", value: "bottom-left" },
          { label: "Top center", value: "top-center" },
          { label: "Top right", value: "top-right" },
          { label: "Top left", value: "top-left" },
        ],
      },
    ],
    actionLabel: "Add Page Numbers",
  },
  {
    slug: "watermark-pdf",
    title: "Watermark",
    description: "Stamp an image or text over your PDF in seconds. Choose the typography and position.",
    longDescription: "Overlay a custom text watermark across every page of your PDF.",
    icon: Stamp,
    color: "blue",
    category: "Edit",
    functional: true,
    input: { accept: PDF_ACCEPT, multiple: false },
    options: [
      { key: "text", label: "Watermark text", type: "text", placeholder: "CONFIDENTIAL", defaultValue: "CONFIDENTIAL" },
      {
        key: "opacity",
        label: "Opacity",
        type: "select",
        defaultValue: "0.3",
        options: [
          { label: "Light (20%)", value: "0.2" },
          { label: "Medium (30%)", value: "0.3" },
          { label: "Strong (50%)", value: "0.5" },
        ],
      },
    ],
    actionLabel: "Add Watermark",
  },
  {
    slug: "jpg-to-pdf",
    title: "JPG to PDF",
    description: "Convert JPG images to PDF in seconds. Easily adjust orientation and margins.",
    longDescription: "Turn your JPG and PNG images into a single PDF document. Each image becomes one page.",
    icon: ImageIcon,
    color: "yellow",
    category: "Convert to PDF",
    functional: true,
    input: { accept: IMAGE_ACCEPT, multiple: true },
    actionLabel: "Convert to PDF",
  },
  {
    slug: "protect-pdf",
    title: "Protect PDF",
    description: "Protect PDF files with a password. Encrypt PDF documents to prevent unauthorized access.",
    longDescription: "Add a password to your PDF so that only people with the password can open it.",
    icon: Lock,
    color: "blue",
    category: "Security",
    functional: false,
    input: { accept: PDF_ACCEPT, multiple: false },
    options: [{ key: "password", label: "Password", type: "text", placeholder: "Enter a password" }],
    actionLabel: "Protect PDF",
  },
  {
    slug: "unlock-pdf",
    title: "Unlock PDF",
    description: "Remove PDF password security, giving you the freedom to use your PDFs as you want.",
    longDescription: "Remove the password from a protected PDF so you can use it freely.",
    icon: Unlock,
    color: "blue",
    category: "Security",
    functional: false,
    input: { accept: PDF_ACCEPT, multiple: false },
    options: [{ key: "password", label: "Current password", type: "text", placeholder: "Enter current password" }],
    actionLabel: "Unlock PDF",
  },
  {
    slug: "pdf-to-jpg",
    title: "PDF to JPG",
    description: "Convert each PDF page into a JPG or extract all images contained in a PDF.",
    longDescription: "Convert the pages of your PDF into JPG images.",
    icon: FileImage,
    color: "yellow",
    category: "Convert from PDF",
    functional: false,
    input: { accept: PDF_ACCEPT, multiple: false },
    actionLabel: "Convert to JPG",
  },
  {
    slug: "pdf-to-word",
    title: "PDF to Word",
    description: "Easily convert your PDF files into easy to edit DOC and DOCX documents.",
    longDescription: "Convert your PDF into an editable Word document.",
    icon: FileText,
    color: "blue",
    category: "Convert from PDF",
    functional: false,
    input: { accept: PDF_ACCEPT, multiple: false },
    actionLabel: "Convert to Word",
  },
  {
    slug: "word-to-pdf",
    title: "Word to PDF",
    description: "Make DOC and DOCX files easy to read by converting them to PDF.",
    longDescription: "Convert Word documents into PDF files.",
    icon: FileType,
    color: "blue",
    category: "Convert to PDF",
    functional: false,
    input: { accept: ".doc,.docx", multiple: false },
    actionLabel: "Convert to PDF",
  },
  {
    slug: "powerpoint-to-pdf",
    title: "PowerPoint to PDF",
    description: "Make PPT and PPTX slideshows easy to view by converting them to PDF.",
    longDescription: "Convert PowerPoint presentations into PDF files.",
    icon: Presentation,
    color: "yellow",
    category: "Convert to PDF",
    functional: false,
    input: { accept: ".ppt,.pptx", multiple: false },
    actionLabel: "Convert to PDF",
  },
  {
    slug: "excel-to-pdf",
    title: "Excel to PDF",
    description: "Make EXCEL spreadsheets easy to read by converting them to PDF.",
    longDescription: "Convert Excel spreadsheets into PDF files.",
    icon: Sheet,
    color: "green",
    category: "Convert to PDF",
    functional: false,
    input: { accept: ".xls,.xlsx", multiple: false },
    actionLabel: "Convert to PDF",
  },
  {
    slug: "sign-pdf",
    title: "Sign PDF",
    description: "Sign yourself or request electronic signatures from others.",
    longDescription: "Add your electronic signature to a PDF document.",
    icon: PenLine,
    color: "purple",
    category: "Edit",
    functional: false,
    input: { accept: PDF_ACCEPT, multiple: false },
    actionLabel: "Sign PDF",
  },
  {
    slug: "crop-pdf",
    title: "Crop PDF",
    description: "Crop margins of PDF documents or select specific areas, then apply to all pages.",
    longDescription: "Trim the margins of your PDF pages.",
    icon: Crop,
    color: "purple",
    category: "Edit",
    functional: false,
    input: { accept: PDF_ACCEPT, multiple: false },
    actionLabel: "Crop PDF",
  },
  {
    slug: "redact-pdf",
    title: "Redact PDF",
    description: "Redact text and graphics to permanently remove sensitive information from a PDF.",
    longDescription: "Permanently remove sensitive content from your PDF.",
    icon: Eraser,
    color: "red",
    category: "Security",
    functional: false,
    input: { accept: PDF_ACCEPT, multiple: false },
    actionLabel: "Redact PDF",
  },
  {
    slug: "compare-pdf",
    title: "Compare PDF",
    description: "Show a side-by-side document comparison and easily spot changes between versions.",
    longDescription: "Compare two PDF documents and highlight the differences.",
    icon: GitCompare,
    color: "teal",
    category: "Edit",
    functional: false,
    input: { accept: PDF_ACCEPT, multiple: true },
    actionLabel: "Compare PDF",
  },
  {
    slug: "ocr-pdf",
    title: "OCR PDF",
    description: "Easily convert scanned PDF into searchable and selectable documents.",
    longDescription: "Recognize text in scanned PDFs to make them searchable.",
    icon: ScanLine,
    color: "teal",
    category: "Optimize",
    functional: false,
    input: { accept: PDF_ACCEPT, multiple: false },
    actionLabel: "Apply OCR",
  },
  {
    slug: "repair-pdf",
    title: "Repair PDF",
    description: "Repair a damaged PDF and recover data from corrupt PDF files.",
    longDescription: "Attempt to recover content from a damaged PDF file.",
    icon: Wrench,
    color: "green",
    category: "Optimize",
    functional: false,
    input: { accept: PDF_ACCEPT, multiple: false },
    actionLabel: "Repair PDF",
  },
  {
    slug: "html-to-pdf",
    title: "HTML to PDF",
    description: "Convert webpages in HTML to PDF. Copy and paste the URL of the page you want.",
    longDescription: "Convert a web page into a PDF document.",
    icon: FileCode,
    color: "yellow",
    category: "Convert to PDF",
    functional: false,
    input: { accept: ".html", multiple: false },
    actionLabel: "Convert to PDF",
  },
]

export const CATEGORIES: ToolCategory[] = [
  "Organize",
  "Optimize",
  "Convert to PDF",
  "Convert from PDF",
  "Edit",
  "Security",
]

export function getTool(slug: string): Tool | undefined {
  return TOOLS.find((t) => t.slug === slug)
}

export const COLOR_CLASSES: Record<ToolColor, { bg: string; text: string; iconBg: string }> = {
  red: { bg: "bg-red-50", text: "text-red-600", iconBg: "bg-red-100" },
  blue: { bg: "bg-blue-50", text: "text-blue-600", iconBg: "bg-blue-100" },
  green: { bg: "bg-emerald-50", text: "text-emerald-600", iconBg: "bg-emerald-100" },
  yellow: { bg: "bg-amber-50", text: "text-amber-600", iconBg: "bg-amber-100" },
  purple: { bg: "bg-violet-50", text: "text-violet-600", iconBg: "bg-violet-100" },
  teal: { bg: "bg-teal-50", text: "text-teal-600", iconBg: "bg-teal-100" },
}
