import { cn } from "@/lib/utils"
import type { PagesPerSheet, SheetOrientation } from "@/components/ui/pdf-preview"

const ACTIVE_PILL =
  "border-[#053b34] bg-[#ecfbf5] text-[#053b34] ring-1 ring-[#053b34]/20 font-semibold shadow-xs"
const IDLE_PILL =
  "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 font-medium"

interface PrintOptionPickersProps {
  color: "bw" | "color"
  sides: "single" | "double"
  onColorChange: (value: "bw" | "color") => void
  onSidesChange: (value: "single" | "double") => void
  className?: string
}

export function PrintOptionPickers({
  color,
  sides,
  onColorChange,
  onSidesChange,
  className,
}: PrintOptionPickersProps) {
  return (
    <div className={cn("grid grid-cols-1 gap-3 sm:grid-cols-2", className)}>
      {/* Color Picker: Negro vs Color */}
      <div className="space-y-1.5">
        <span className="block text-xs font-medium text-slate-600">Color</span>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => onColorChange("bw")}
            className={cn(
              "flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs transition-all cursor-pointer",
              color === "bw" ? ACTIVE_PILL : IDLE_PILL
            )}
          >
            <span
              className="size-3.5 shrink-0 rounded-full border border-slate-400"
              style={{
                background: "linear-gradient(135deg, #0f172a 50%, #e2e8f0 50%)",
              }}
              aria-hidden="true"
            />
            <span>Negro</span>
          </button>

          <button
            type="button"
            onClick={() => onColorChange("color")}
            className={cn(
              "flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs transition-all cursor-pointer",
              color === "color" ? ACTIVE_PILL : IDLE_PILL
            )}
          >
            <span
              className="size-3.5 shrink-0 rounded-full border border-slate-200"
              style={{
                background:
                  "conic-gradient(#06b6d4 0deg 90deg, #ec4899 90deg 180deg, #facc15 180deg 270deg, #0f172a 270deg 360deg)",
              }}
              aria-hidden="true"
            />
            <span>Color</span>
          </button>
        </div>
      </div>

      {/* Sides Picker: Una cara vs Doble cara */}
      <div className="space-y-1.5">
        <span className="block text-xs font-medium text-slate-600">Caras</span>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => onSidesChange("single")}
            className={cn(
              "flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs transition-all cursor-pointer",
              sides === "single" ? ACTIVE_PILL : IDLE_PILL
            )}
          >
            <svg
              className="size-3.5 shrink-0"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect x="3.5" y="2" width="9" height="12" rx="1.5" />
              <path d="M6 5.5h4M6 8h4M6 10.5h2.5" strokeLinecap="round" />
            </svg>
            <span>Una</span>
          </button>

          <button
            type="button"
            onClick={() => onSidesChange("double")}
            className={cn(
              "flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs transition-all cursor-pointer",
              sides === "double" ? ACTIVE_PILL : IDLE_PILL
            )}
          >
            <svg
              className="size-3.5 shrink-0"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect x="2" y="3" width="7.5" height="10.5" rx="1.2" />
              <path d="M6.5 3V2.2A1.2 1.2 0 0 1 7.7 1h5.1A1.2 1.2 0 0 1 14 2.2v8.6a1.2 1.2 0 0 1-1.2 1.2H11" />
            </svg>
            <span>Doble</span>
          </button>
        </div>
      </div>
    </div>
  )
}

interface LayoutPickersProps {
  pagesPerSheet: PagesPerSheet
  orientation: SheetOrientation
  onPagesPerSheetChange: (value: PagesPerSheet) => void
  onOrientationChange: (value: SheetOrientation) => void
  className?: string
}

export function LayoutPickers({
  pagesPerSheet,
  orientation,
  onPagesPerSheetChange,
  onOrientationChange,
  className,
}: LayoutPickersProps) {
  return (
    <div className={cn("grid grid-cols-1 gap-3 sm:grid-cols-12", className)}>
      {/* Páginas por hoja: 1 | 2 en 1 | 4 en 1 */}
      <div className="space-y-1.5 sm:col-span-7">
        <span className="block text-xs font-medium text-slate-600">
          Páginas por hoja
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          {([1, 2, 4] as const).map((val) => {
            const active = pagesPerSheet === val
            return (
              <button
                key={val}
                type="button"
                onClick={() => onPagesPerSheetChange(val)}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs transition-all cursor-pointer",
                  active ? ACTIVE_PILL : IDLE_PILL
                )}
              >
                {val === 1 && (
                  <svg className="size-4 shrink-0" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <rect x="4" y="2" width="10" height="14" rx="1.5" />
                    <path d="M6.5 6h5M6.5 9h5M6.5 12h3" strokeLinecap="round" />
                  </svg>
                )}
                {val === 2 && (
                  <svg className="size-4 shrink-0" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <rect x="1.5" y="4" width="15" height="10" rx="1.5" />
                    <path d="M9 4v10" />
                  </svg>
                )}
                {val === 4 && (
                  <svg className="size-4 shrink-0" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <rect x="1.5" y="4" width="15" height="10" rx="1.5" />
                    <path d="M9 4v10M1.5 9h15" />
                  </svg>
                )}
                <span>{val === 1 ? "1" : `${val} en 1`}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Orientación de la hoja: Horizontal | Vertical */}
      <div className="space-y-1.5 sm:col-span-5">
        <span className="block text-xs font-medium text-slate-600">
          Orientación
        </span>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => onOrientationChange("landscape")}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs transition-all cursor-pointer",
              orientation === "landscape" ? ACTIVE_PILL : IDLE_PILL
            )}
          >
            <svg className="size-4 shrink-0" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4">
              <rect x="1.5" y="4.5" width="15" height="9" rx="1.5" />
            </svg>
            <span>Horizontal</span>
          </button>

          <button
            type="button"
            onClick={() => onOrientationChange("portrait")}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs transition-all cursor-pointer",
              orientation === "portrait" ? ACTIVE_PILL : IDLE_PILL
            )}
          >
            <svg className="size-4 shrink-0" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4">
              <rect x="4.5" y="1.5" width="9" height="15" rx="1.5" />
            </svg>
            <span>Vertical</span>
          </button>
        </div>
      </div>
    </div>
  )
}
