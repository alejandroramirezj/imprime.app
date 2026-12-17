import { useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  FileUp,
  MapPin,
  PackageCheck,
  Star,
  Store,
} from "lucide-react"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { ProcessEditorialSection } from "@/components/empresas/ProcessEditorialSection"
import { AnimatedPrice } from "@/components/ui/animated-price"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { PrintOptionPickers } from "@/components/ui/print-option-pickers"
import {
  ACCEPTED_FILE_EXTENSIONS,
  SupportedFormats,
} from "@/components/ui/supported-formats"

export function ClientesPage() {
  const [fileName, setFileName] = useState("Apuntes_Examen.pdf")
  const [colorMode, setColorMode] = useState<"bw" | "color">("bw")
  const [sides, setSides] = useState<"single" | "double">("double")
  const [pagesPerSheet, setPagesPerSheet] = useState<1 | 2 | 4>(1)

  const printedFaces = Math.ceil(64 / pagesPerSheet)
  const estimatedTotal = (colorMode === "bw" ? 0.04 : 0.15) * printedFaces

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />

      <main>
        {/* HERO */}
        <section className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Headline + Interactive WeTransfer-style PDF Quick Configurator */}
            <div className="space-y-6 lg:col-span-6">
              <div className="space-y-3">
                <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.08]">
                  Imprime de camino, sin hacer cola.
                </h1>
                <p className="max-w-md text-base leading-relaxed text-slate-600">
                  Sube tu PDF, elige una copistería cerca y pásate a recogerlo.
                </p>
              </div>

              <Card className="max-w-md space-y-4 p-4 sm:p-5 shadow-sm">
                {/* Clickable / Droppable WeTransfer-style File Row */}
                <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-3.5 py-3 transition-colors hover:border-[#14b8a6] hover:bg-teal-50/30">
                  <input
                    type="file"
                    accept={ACCEPTED_FILE_EXTENSIONS}
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) setFileName(file.name)
                    }}
                  />
                  <div className="flex min-w-0 items-center gap-2.5">
                    <FileText className="size-4 shrink-0 text-[#0f766e]" />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-slate-900">
                        {fileName} · 64 págs
                      </div>
                      <div className="text-xs text-slate-500">
                        Cambiar archivo
                      </div>
                    </div>
                  </div>
                  <CheckCircle2 className="size-4 shrink-0 text-[#0f766e]" />
                </label>

                {/* Visual pickers for Negro/Color & Una/Doble cara */}
                <PrintOptionPickers
                  color={colorMode}
                  sides={sides}
                  onColorChange={setColorMode}
                  onSidesChange={setSides}
                />

                {/* Pages per sheet + Animated estimated price */}
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-0.5">
                    {([1, 2, 4] as const).map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setPagesPerSheet(val)}
                        className={
                          pagesPerSheet === val
                            ? "rounded-md bg-white px-2.5 py-1 font-semibold text-[#0f766e] shadow-xs cursor-pointer"
                            : "rounded-md px-2.5 py-1 font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                        }
                      >
                        {val === 1 ? "1 pág" : `${val} en 1`}
                      </button>
                    ))}
                  </div>
                  <AnimatedPrice
                    value={estimatedTotal}
                    suffix=" € aprox."
                    className="text-sm font-bold text-slate-950"
                  />
                </div>

                <Button asChild size="lg" className="w-full">
                  <Link
                    to={`/locations?color=${colorMode}&sides=${sides}&pps=${pagesPerSheet}`}
                  >
                    Elegir copistería cercana
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>

                <SupportedFormats className="pt-1 gap-x-2.5 gap-y-1.5" />
              </Card>
            </div>

            {/* Right: Editorial Student Photo + Floating Nearby Map Card */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-xl">
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm">
                  <img
                    src="/images/hero-student.jpg"
                    alt="Estudiante saliendo de su copistería de barrio con apuntes encuadernados"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                {/* Floating Map Card with crisp detailed street grid */}
                <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-lg shadow-slate-900/5 sm:absolute sm:-bottom-5 sm:-left-8 sm:mt-0 sm:w-72">
                  <div className="relative h-28 border-b border-slate-100 bg-[#f3f6f8] overflow-hidden">
                    <svg
                      className="h-full w-full"
                      viewBox="0 0 320 120"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      {/* Subtle park & plaza tint */}
                      <path d="M18 12 L84 18 L76 58 L12 52 Z" fill="#e6f4ef" />
                      <path d="M236 62 L308 56 L312 108 L244 112 Z" fill="#e6f4ef" />

                      {/* Fine secondary streets */}
                      <path
                        d="M0 24 L320 38 M0 68 L320 52 M0 98 L320 88 M44 0 L32 120 M96 0 L86 120 M148 0 L164 120 M212 0 L198 120 M268 0 L282 120"
                        stroke="#ffffff"
                        strokeWidth="3.5"
                      />
                      {/* Main diagonal avenues */}
                      <path
                        d="M-10 86 L330 22 M72 -8 L138 128 M234 -8 L188 128"
                        stroke="#ffffff"
                        strokeWidth="6.5"
                      />
                      {/* Subtle street outlines for crisp cartographic contrast */}
                      <path
                        d="M-10 86 L330 22 M72 -8 L138 128 M234 -8 L188 128"
                        stroke="#e2e8f0"
                        strokeWidth="0.75"
                      />
                      {/* Walking route between pins */}
                      <path
                        d="M92 42 Q145 50 202 64"
                        stroke="#0f766e"
                        strokeWidth="1.75"
                        className="flow-line"
                      />
                    </svg>
                    <span className="absolute left-[26%] top-[24%] flex size-7 items-center justify-center rounded-full bg-[#14b8a6] text-white shadow-md ring-2 ring-white">
                      <MapPin className="size-3.5" />
                    </span>
                    <span className="absolute left-[60%] top-[44%] flex size-7 items-center justify-center rounded-full bg-[#0f766e] text-white shadow-md ring-2 ring-white">
                      <MapPin className="size-3.5" />
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                    <div>
                      <div className="text-xs font-semibold text-slate-950">
                        Copistería Goya · 3 min · 0,04€/pág
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                        <Star className="size-3 fill-amber-400 text-amber-400" />
                        <span className="font-medium text-slate-700">4.9</span>
                        <span>(124) · Abierta ahora</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-STEP STRIP */}
        <section className="border-y border-slate-100 bg-slate-50/50 py-10">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-teal-200/70 bg-teal-50 text-[#0f766e]">
                <Store className="size-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-950">1. Elige tienda</h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Busca copisterías en tu zona con precios claros.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-teal-200/70 bg-teal-50 text-[#0f766e]">
                <FileUp className="size-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-950">2. Sube tu PDF</h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Configura copias, color o doble cara en segundos.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-teal-200/70 bg-teal-50 text-[#0f766e]">
                <PackageCheck className="size-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-950">3. Recoge sin esperar</h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Pasa directamente a recogerlo ya impreso.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EDITORIAL PROCESS GRAPHIC */}
        <ProcessEditorialSection />

        {/* B2B BANNER WITH NOTEBOOK STICKER VISUAL */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="grid grid-cols-1 items-center overflow-hidden rounded-2xl border border-slate-200 bg-[#f7f6f2] md:grid-cols-12">
            <div className="space-y-3 p-6 sm:p-8 md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#053b34]">
                Para copisterías
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">
                ¿Tienes una copistería?
              </h2>
              <p className="max-w-md text-sm text-slate-600">
                Recibe más pedidos listos para imprimir en un clic.
              </p>
              <div className="pt-1">
                <Button asChild size="lg">
                  <Link to="/empresas">
                    Recibir pedidos
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="h-52 md:col-span-5 md:h-full">
              <img
                src="/images/pegatina-cuaderno.jpg"
                alt="Cuaderno de apuntes con la pegatina de imprime.app"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
