import { cn } from "@/lib/utils"

export const ACCEPTED_FILE_EXTENSIONS = ".pdf,.doc,.docx,.odt,.ppt,.pptx,.odp"

interface FormatDef {
  label: string
  badgeBg: string
  badgeText: string
  badgeBorder: string
  glyph: string
}

const FORMATS: FormatDef[] = [
  {
    label: "PDF",
    badgeBg: "bg-red-50",
    badgeText: "text-red-600",
    badgeBorder: "border-red-200",
    glyph: "PDF",
  },
  {
    label: "DOC",
    badgeBg: "bg-blue-600",
    badgeText: "text-white",
    badgeBorder: "border-blue-700",
    glyph: "W",
  },
  {
    label: "DOCX",
    badgeBg: "bg-blue-600",
    badgeText: "text-white",
    badgeBorder: "border-blue-700",
    glyph: "W",
  },
  {
    label: "ODT",
    badgeBg: "bg-sky-600",
    badgeText: "text-white",
    badgeBorder: "border-sky-700",
    glyph: "≡",
  },
  {
    label: "PPT",
    badgeBg: "bg-orange-600",
    badgeText: "text-white",
    badgeBorder: "border-orange-700",
    glyph: "P",
  },
  {
    label: "PPTX",
    badgeBg: "bg-orange-600",
    badgeText: "text-white",
    badgeBorder: "border-orange-700",
    glyph: "P",
  },
  {
    label: "ODP",
    badgeBg: "bg-amber-600",
    badgeText: "text-white",
    badgeBorder: "border-amber-700",
    glyph: "▤",
  },
]

export function SupportedFormats({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5",
        className
      )}
      aria-label="Formatos de archivo compatibles"
    >
      {FORMATS.map((fmt) => (
        <span
          key={fmt.label}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600"
        >
          <span
            className={cn(
              "inline-flex h-5 min-w-5 items-center justify-center rounded border px-1 text-[9px] font-bold leading-none",
              fmt.badgeBg,
              fmt.badgeText,
              fmt.badgeBorder
            )}
            aria-hidden="true"
          >
            {fmt.glyph}
          </span>
          <span>{fmt.label}</span>
        </span>
      ))}
    </div>
  )
}
