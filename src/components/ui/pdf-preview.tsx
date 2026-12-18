import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, Expand, FileText, Loader2, X } from "lucide-react"
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url"
import { cn } from "@/lib/utils"

export type PagesPerSheet = 1 | 2 | 4
export type SheetOrientation = "portrait" | "landscape"

interface PdfPreviewProps {
  file: File | null
  fileName: string
  color: "bw" | "color"
  sides?: "single" | "double"
  pagesPerSheet: PagesPerSheet
  orientation: SheetOrientation
  compact?: boolean
  onPageCount?: (count: number) => void
}

export function PdfPreview({
  file,
  fileName,
  color,
  sides = "single",
  pagesPerSheet,
  orientation,
  compact = false,
  onPageCount,
}: PdfPreviewProps) {
  const [totalPages, setTotalPages] = useState(0)
  const [sheetIndex, setSheetIndex] = useState(0)
  const [pageImages, setPageImages] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [zoomed, setZoomed] = useState(false)

  const isPdf = fileName.toLowerCase().endsWith(".pdf")
  const totalSheets = Math.max(1, Math.ceil(totalPages / pagesPerSheet))

  useEffect(() => {
    setSheetIndex(0)
  }, [file, pagesPerSheet])

  useEffect(() => {
    if (!zoomed) return
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setZoomed(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [zoomed])

  useEffect(() => {
    if (!file || !isPdf) {
      setPageImages([])
      setTotalPages(0)
      setError(false)
      return
    }

    let cancelled = false
    setLoading(true)
    setError(false)

    async function renderCurrentSheet() {
      try {
        const pdfjs = await import("pdfjs-dist")
        pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

        const buffer = await file!.arrayBuffer()
        const doc = await pdfjs.getDocument({ data: buffer }).promise
        if (cancelled) return

        setTotalPages(doc.numPages)
        onPageCount?.(doc.numPages)

        const startPage = sheetIndex * pagesPerSheet + 1
        const endPage = Math.min(doc.numPages, startPage + pagesPerSheet - 1)
        const rendered: string[] = []

        for (let i = startPage; i <= endPage; i++) {
          const page = await doc.getPage(i)
          const viewport = page.getViewport({ scale: 1.5 })
          const canvas = document.createElement("canvas")
          canvas.width = viewport.width
          canvas.height = viewport.height
          const ctx = canvas.getContext("2d")
          if (!ctx) continue
          await page.render({ canvasContext: ctx, viewport, canvas }).promise
          rendered.push(canvas.toDataURL("image/jpeg", 0.88))
        }

        if (!cancelled) {
          setPageImages(rendered)
          setLoading(false)
        }
      } catch {
        if (!cancelled) {
          setError(true)
          setLoading(false)
        }
      }
    }

    renderCurrentSheet()
    return () => {
      cancelled = true
    }
  }, [file, isPdf, pagesPerSheet, sheetIndex])

  const sheetContent = (isModal: boolean) => (
    <div
      className={cn(
        "relative mx-auto overflow-hidden rounded-lg border border-slate-300/90 bg-white p-2.5 shadow-md transition-all duration-200",
        sides === "double" && "ring-1 ring-slate-200",
        isModal
          ? orientation === "landscape"
            ? "aspect-[297/210] w-full max-w-3xl"
            : "aspect-[210/297] h-[75vh] max-h-[720px]"
          : orientation === "landscape"
            ? "aspect-[297/210] w-full max-w-[360px]"
            : "aspect-[210/297] w-full max-w-[250px]"
      )}
    >
      <div
        className={cn(
          "grid h-full w-full gap-1.5 transition-all duration-200",
          pagesPerSheet === 1 && "grid-cols-1",
          pagesPerSheet === 2 &&
            (orientation === "landscape" ? "grid-cols-2" : "grid-rows-2"),
          pagesPerSheet === 4 && "grid-cols-2 grid-rows-2",
          color === "bw" && "grayscale contrast-105"
        )}
      >
        {pageImages.map((src, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center overflow-hidden rounded-[2px] border border-slate-100 bg-white"
          >
            <img
              src={src}
              alt={`Página ${sheetIndex * pagesPerSheet + idx + 1}`}
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  )

  const zoomModal = zoomed ? (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Vista previa ampliada"
      onClick={() => setZoomed(false)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-4xl flex-col items-center gap-3"
      >
        <button
          type="button"
          onClick={() => setZoomed(false)}
          aria-label="Cerrar vista ampliada"
          className="self-end rounded-full bg-white/95 p-2 text-slate-800 shadow-md hover:bg-white cursor-pointer"
        >
          <X className="size-4" />
        </button>
        {sheetContent(true)}
        {totalPages > 0 && (
          <div className="flex items-center gap-3 text-xs text-white">
            <button
              type="button"
              disabled={sheetIndex === 0}
              onClick={() => setSheetIndex((s) => Math.max(0, s - 1))}
              className="rounded-lg bg-white/15 px-3 py-1.5 disabled:opacity-40 cursor-pointer"
            >
              Anterior
            </button>
            <span className="tabular-nums">
              Cara {sheetIndex + 1} de {totalSheets} · {color === "bw" ? "Negro" : "Color"}
            </span>
            <button
              type="button"
              disabled={sheetIndex >= totalSheets - 1}
              onClick={() => setSheetIndex((s) => Math.min(totalSheets - 1, s + 1))}
              className="rounded-lg bg-white/15 px-3 py-1.5 disabled:opacity-40 cursor-pointer"
            >
              Siguiente
            </button>
          </div>
        )}
      </div>
    </div>
  ) : null

  // Compact mobile strip: live thumbnail + 1-tap full-screen expand
  if (compact) {
    return (
      <>
        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-2.5">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => isPdf && pageImages.length > 0 && setZoomed(true)}
              aria-label="Ampliar vista previa"
              className="relative flex h-16 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md border border-slate-300 bg-white shadow-xs cursor-pointer"
            >
              {loading ? (
                <Loader2 className="size-4 animate-spin text-[#053b34]" />
              ) : isPdf && pageImages.length > 0 ? (
                <div
                  className={cn(
                    "grid h-full w-full gap-0.5 p-0.5",
                    pagesPerSheet === 1 && "grid-cols-1",
                    pagesPerSheet === 2 &&
                      (orientation === "landscape" ? "grid-cols-2" : "grid-rows-2"),
                    pagesPerSheet === 4 && "grid-cols-2 grid-rows-2",
                    color === "bw" && "grayscale contrast-105"
                  )}
                >
                  {pageImages.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={`Miniatura ${idx + 1}`}
                      className="h-full w-full object-contain"
                    />
                  ))}
                </div>
              ) : (
                <FileText className="size-5 text-slate-400" />
              )}
            </button>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-slate-900">
                Vista previa en vivo
              </div>
              <div className="text-[11px] text-slate-500">
                {color === "bw" ? "Negro" : "Color"} ·{" "}
                {sides === "double" ? "Doble cara" : "Una cara"} ·{" "}
                {pagesPerSheet === 1 ? "1 pág/hoja" : `${pagesPerSheet} en 1`}
              </div>
            </div>
          </div>

          {isPdf && pageImages.length > 0 && (
            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#053b34] shadow-xs cursor-pointer"
            >
              <Expand className="size-3.5" />
              Ver grande
            </button>
          )}
        </div>
        {zoomModal}
      </>
    )
  }

  if (!isPdf) {
    return (
      <div className="flex h-48 flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-center">
        <FileText className="size-7 text-slate-400" />
        <div className="max-w-full truncate text-xs font-medium text-slate-700">
          {fileName}
        </div>
        <p className="text-[11px] text-slate-500">
          Se convierte automáticamente a PDF al enviar
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-2.5">
      <div className="group relative flex min-h-[260px] items-center justify-center rounded-xl border border-slate-200 bg-slate-100/80 p-3">
        {loading ? (
          <div className="flex flex-col items-center gap-2 text-xs text-slate-500">
            <Loader2 className="size-5 animate-spin text-[#053b34]" />
            <span>Cargando vista previa...</span>
          </div>
        ) : error || pageImages.length === 0 ? (
          <div className="text-xs text-slate-500">Vista previa no disponible</div>
        ) : (
          <button
            type="button"
            onClick={() => setZoomed(true)}
            aria-label="Ampliar vista previa"
            className="relative mx-auto block w-full cursor-zoom-in focus:outline-none"
          >
            <div
              className={cn(
                "relative mx-auto",
                orientation === "landscape"
                  ? "w-full max-w-[360px]"
                  : "w-full max-w-[250px]"
              )}
            >
              {sides === "double" && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-lg border border-slate-300/70 bg-white/85 shadow-xs"
                />
              )}
              <div className="relative">{sheetContent(false)}</div>
            </div>
            <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
              <Expand className="size-3" />
              Ampliar
            </span>
          </button>
        )}
      </div>

      {totalPages > 0 && !loading && !error && (
        <div className="flex items-center justify-between text-xs text-slate-500">
          <button
            type="button"
            disabled={sheetIndex === 0}
            onClick={() => setSheetIndex((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="size-3.5" />
            Anterior
          </button>
          <span className="tabular-nums">
            Cara {sheetIndex + 1} de {totalSheets}
          </span>
          <button
            type="button"
            disabled={sheetIndex >= totalSheets - 1}
            onClick={() => setSheetIndex((s) => Math.min(totalSheets - 1, s + 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            Siguiente
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      )}

      {zoomModal}
    </div>
  )
}
