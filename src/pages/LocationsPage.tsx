import { useEffect, useMemo, useState, type ChangeEvent } from "react"
import { useNavigate, useParams, useSearchParams } from "react-router-dom"
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  FileUp,
  LocateFixed,
  MapPin,
  Minus,
  Plus,
  Search,
  Store,
  Trash2,
  Wallet,
} from "lucide-react"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import {
  LocationsMap,
  type StoreLocation,
} from "@/components/locations/LocationsMap"
import { AnimatedPrice } from "@/components/ui/animated-price"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  PdfPreview,
  type PagesPerSheet,
  type SheetOrientation,
} from "@/components/ui/pdf-preview"
import {
  LayoutPickers,
  PrintOptionPickers,
} from "@/components/ui/print-option-pickers"
import {
  ACCEPTED_FILE_EXTENSIONS,
  SupportedFormats,
} from "@/components/ui/supported-formats"
import { TurnstileWidget } from "@/components/ui/turnstile-widget"
import { usePendingFiles } from "@/lib/pending-files"
import { cn } from "@/lib/utils"

interface ApiLocation {
  id: string
  slug: string
  name: string
  address?: {
    street?: string
    city?: string
    zipCode?: string
  }
  geoLocation?: string
  acceptsInStorePayment?: boolean
  visible?: boolean
  banned?: boolean
  weeklySchedules?: {
    timezone?: string
    days?: Array<{
      dayOfWeek: number
      ranges: Array<{ openTime: string; closeTime: string }>
    }>
  }
}

interface PrintFileItem {
  id: string
  file: File
  name: string
  sizeKb: number
  pages: number
  color: "bw" | "color"
  sides: "single" | "double"
  pagesPerSheet: PagesPerSheet
  orientation: SheetOrientation
  printAll: boolean
  fromPage: number
  toPage: number
  copies: number
}

const API_URL = "https://api.imprime.app/locations"
const PRICE_BW_FACE = 0.04
const PRICE_COLOR_FACE = 0.15

const FALLBACK_STORES: StoreLocation[] = [
  {
    id: "548e4ab3-0d8e-482c-bc49-16f2370c9571",
    slug: "paluana-548e4ab3",
    name: "Paluana",
    address: "C. las Nieves, 6, 38205 La Laguna",
    city: "La Laguna",
    lat: 28.476473994499,
    lng: -16.2978128995,
    hoursToday: "08:00 - 21:00",
    isOpenNow: true,
    acceptsInStorePayment: true,
  },
]

function parseSchedule(api: ApiLocation): {
  hoursToday: string
  isOpenNow: boolean
  nextOpenText?: string
} {
  const days = api.weeklySchedules?.days
  if (!days || days.length === 0) {
    return { hoursToday: "Consultar horario", isOpenNow: true }
  }

  const now = new Date()
  const dayIdx = now.getDay()
  const today = days.find((d) => d.dayOfWeek === dayIdx)
  const range = today?.ranges?.[0]

  if (!range) {
    return { hoursToday: "Cerrado hoy", isOpenNow: false, nextOpenText: "Cerrado hoy" }
  }

  const [openH, openM] = range.openTime.split(":").map(Number)
  const [closeH, closeM] = range.closeTime.split(":").map(Number)
  const nowMinutes = now.getHours() * 60 + now.getMinutes()
  const openMinutes = openH * 60 + openM
  const closeMinutes = closeH * 60 + closeM
  const isOpenNow = nowMinutes >= openMinutes && nowMinutes < closeMinutes

  return {
    hoursToday: `${range.openTime} - ${range.closeTime}`,
    isOpenNow,
    nextOpenText: isOpenNow ? undefined : `Abre a las ${range.openTime}`,
  }
}

function mapApiLocation(api: ApiLocation): StoreLocation | null {
  if (api.visible === false || api.banned === true) return null
  const [latStr, lngStr] = (api.geoLocation ?? "").split(",")
  const lat = Number(latStr)
  const lng = Number(lngStr)
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null

  const addrParts = [
    api.address?.street,
    [api.address?.zipCode, api.address?.city].filter(Boolean).join(" "),
  ].filter(Boolean)

  const schedule = parseSchedule(api)

  return {
    id: api.id,
    slug: api.slug,
    name: api.name,
    address: addrParts.join(", ") || "Dirección disponible en tienda",
    city: api.address?.city ?? "",
    lat,
    lng,
    hoursToday: schedule.hoursToday,
    isOpenNow: schedule.isOpenNow,
    nextOpenText: schedule.nextOpenText,
    acceptsInStorePayment: api.acceptsInStorePayment ?? true,
  }
}

function calcFilePricing(item: PrintFileItem) {
  const safeFrom = Math.max(1, Math.min(item.pages, item.fromPage))
  const safeTo = Math.max(safeFrom, Math.min(item.pages, item.toPage))
  const effectivePages = item.printAll ? item.pages : safeTo - safeFrom + 1
  const printedFaces = Math.ceil(effectivePages / item.pagesPerSheet)
  const physicalSheets =
    item.sides === "double" ? Math.ceil(printedFaces / 2) : printedFaces
  const unitPrice = item.color === "color" ? PRICE_COLOR_FACE : PRICE_BW_FACE
  const total = printedFaces * unitPrice * item.copies
  return { effectivePages, printedFaces, physicalSheets, total }
}

export function LocationsPage() {
  const { slug } = useParams<{ slug?: string }>()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { pendingUpload, setPendingUpload } = usePendingFiles()

  const defaultColor: "bw" | "color" =
    searchParams.get("color") === "color" ? "color" : "bw"
  const defaultSides: "single" | "double" =
    searchParams.get("sides") === "single" ? "single" : "double"
  const ppsParam = Number(searchParams.get("pps"))
  const defaultPps: PagesPerSheet =
    ppsParam === 2 || ppsParam === 4 ? ppsParam : 1

  const [stores, setStores] = useState<StoreLocation[]>(FALLBACK_STORES)
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState("")
  const [onlyOpen, setOnlyOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(FALLBACK_STORES[0].id)
  const [userCoords, setUserCoords] = useState<[number, number] | null>(null)
  const [locating, setLocating] = useState(false)

  // 3-step print flow state
  const [step, setStep] = useState<1 | 2 | 3>(slug ? 2 : 1)
  const [activeStore, setActiveStore] = useState<StoreLocation | null>(
    slug ? FALLBACK_STORES[0] : null
  )
  const [files, setFiles] = useState<PrintFileItem[]>([])
  const [appliedAllFromId, setAppliedAllFromId] = useState<string | null>(null)
  const [previewFileId, setPreviewFileId] = useState<string | null>(null)
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null)
  const [customerName, setCustomerName] = useState("")
  const [orderSent, setOrderSent] = useState(false)

  // Carry over any file uploaded on Home (/) straight into Step 2 once a store is chosen
  useEffect(() => {
    if (step !== 2 || !pendingUpload) return
    const carriedPages = pendingUpload.pages ?? 1
    const carried: PrintFileItem = {
      id: `home-${pendingUpload.file.name}-${Date.now()}`,
      file: pendingUpload.file,
      name: pendingUpload.file.name,
      sizeKb: Math.max(1, Math.round(pendingUpload.file.size / 1024)),
      pages: carriedPages,
      color: defaultColor,
      sides: defaultSides,
      pagesPerSheet: defaultPps,
      orientation: defaultPps === 2 ? "landscape" : "portrait",
      printAll: true,
      fromPage: 1,
      toPage: carriedPages,
      copies: 1,
    }
    setFiles((prev) => [carried, ...prev])
    setPreviewFileId(carried.id)
    setPendingUpload(null)
  }, [step, pendingUpload, defaultColor, defaultSides, defaultPps, setPendingUpload])

  useEffect(() => {
    let cancelled = false
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("API error")
        return res.json() as Promise<{ data?: ApiLocation[] }>
      })
      .then((json) => {
        if (cancelled) return
        const mapped = (json.data ?? [])
          .map(mapApiLocation)
          .filter((item): item is StoreLocation => item !== null)
        if (mapped.length > 0) {
          setStores(mapped)
          setSelectedId(mapped[0].id)
          if (slug) {
            const match = mapped.find((s) => s.slug === slug) ?? mapped[0]
            setActiveStore(match)
            setStep(2)
          }
        }
      })
      .catch(() => {
        // Keep fallback store if offline
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [slug])

  const filteredStores = useMemo(() => {
    const q = query.trim().toLowerCase()
    return stores.filter((store) => {
      if (onlyOpen && !store.isOpenNow) return false
      if (!q) return true
      return (
        store.name.toLowerCase().includes(q) ||
        store.address.toLowerCase().includes(q) ||
        store.city.toLowerCase().includes(q)
      )
    })
  }, [stores, query, onlyOpen])

  const orderTotals = useMemo(() => {
    return files.reduce(
      (acc, f) => {
        const p = calcFilePricing(f)
        acc.total += p.total
        acc.sheets += p.physicalSheets * f.copies
        return acc
      },
      { total: 0, sheets: 0 }
    )
  }, [files])

  const previewFile =
    files.find((f) => f.id === previewFileId) ?? files[0] ?? null

  function handleLocateMe() {
    if (!navigator.geolocation) return
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords([pos.coords.longitude, pos.coords.latitude])
        setLocating(false)
      },
      () => setLocating(false),
      { timeout: 6000 }
    )
  }

  function handleSelectStore(store: StoreLocation) {
    setSelectedId(store.id)
    setActiveStore(store)
    setOrderSent(false)
    setStep(2)
    const qs = searchParams.toString()
    navigate(`/location/${store.slug}${qs ? `?${qs}` : ""}`, { replace: true })
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function handleBackToMap() {
    setStep(1)
    navigate("/locations", { replace: true })
  }

  function handleAddFiles(e: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files ?? [])
    if (selected.length === 0) return
    const next: PrintFileItem[] = selected.map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random()}`,
      file,
      name: file.name,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      pages: 1,
      color: defaultColor,
      sides: defaultSides,
      pagesPerSheet: defaultPps,
      orientation: defaultPps === 2 ? "landscape" : "portrait",
      printAll: true,
      fromPage: 1,
      toPage: 1,
      copies: 1,
    }))
    setFiles((prev) => [...prev, ...next])
    setPreviewFileId(next[0].id)
    e.target.value = ""
  }

  function updateFile(id: string, patch: Partial<PrintFileItem>) {
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)))
  }

  function removeFile(id: string) {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }

  function applySettingsToAll(source: PrintFileItem) {
    setFiles((prev) =>
      prev.map((f) => ({
        ...f,
        color: source.color,
        sides: source.sides,
        pagesPerSheet: source.pagesPerSheet,
        orientation: source.orientation,
        copies: source.copies,
      }))
    )
    setAppliedAllFromId(source.id)
    window.setTimeout(() => setAppliedAllFromId(null), 2000)
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-950">
      <Navbar />

      {/* Compact 3-step bar */}
      <div className="border-b border-slate-200/80 bg-slate-50/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <h1 className="text-base font-bold tracking-tight text-slate-950 sm:text-lg">
              {step === 1 && "Elige un punto de impresión"}
              {step === 2 && "Personaliza tus impresiones"}
              {step === 3 && "Confirma tu pedido"}
            </h1>
            <p className="text-xs text-slate-500">
              {step === 1 && "Elige dónde recoger tus impresiones"}
              {step === 2 && activeStore && `Imprimiendo en ${activeStore.name}`}
              {step === 3 && activeStore && `Recogida en ${activeStore.name}`}
            </p>
          </div>

          <ol className="flex items-center gap-2 text-xs">
            <li
              onClick={handleBackToMap}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium cursor-pointer transition-colors",
                step === 1
                  ? "bg-[#0f766e] text-white"
                  : "border border-teal-200 bg-teal-50 text-[#0f766e]"
              )}
            >
              <MapPin className="size-3.5" />
              <span>1. Punto</span>
            </li>
            <li
              onClick={() => activeStore && setStep(2)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition-colors",
                step === 2
                  ? "bg-[#0f766e] text-white"
                  : step > 2
                    ? "border border-teal-200 bg-teal-50 text-[#0f766e] cursor-pointer"
                    : "border border-slate-200 bg-white text-slate-500"
              )}
            >
              <FileText className="size-3.5" />
              <span className="hidden sm:inline">2. Archivos</span>
            </li>
            <li
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition-colors",
                step === 3
                  ? "bg-[#0f766e] text-white"
                  : "border border-slate-200 bg-white text-slate-500"
              )}
            >
              <Wallet className="size-3.5" />
              <span className="hidden sm:inline">3. Recogida</span>
            </li>
          </ol>
        </div>
      </div>

      {/* STEP 1: STORE PICKER + OPENFREEMAP BRIGHT */}
      {step === 1 && (
        <main className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-5 px-4 py-5 sm:px-6 lg:grid-cols-12">
          <section className="flex flex-col gap-3 lg:col-span-5">
            <div className="space-y-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Busca una tienda..."
                  className="pl-9"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOnlyOpen((v) => !v)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
                    onlyOpen
                      ? "border-teal-600 bg-teal-50 text-[#0f766e]"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  )}
                >
                  <CheckCircle2 className="size-3.5" />
                  Abiertas ahora
                </button>

                <button
                  type="button"
                  onClick={handleLocateMe}
                  disabled={locating}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 cursor-pointer disabled:opacity-50"
                >
                  <LocateFixed className="size-3.5 text-[#0f766e]" />
                  {locating ? "Ubicando..." : "Cerca de mí"}
                </button>

                <span className="ml-auto text-xs text-slate-400">
                  {loading
                    ? "Cargando..."
                    : `${filteredStores.length} ${filteredStores.length === 1 ? "tienda" : "tiendas"}`}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              {filteredStores.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-8 text-center">
                  <p className="text-sm font-medium text-slate-800">
                    No encontramos puntos disponibles
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Prueba con otra búsqueda para ver más resultados.
                  </p>
                </div>
              ) : (
                filteredStores.map((store) => {
                  const isSelected = store.id === selectedId
                  return (
                    <article
                      key={store.id}
                      onClick={() => setSelectedId(store.id)}
                      className={cn(
                        "rounded-2xl border p-4 transition-all cursor-pointer",
                        isSelected
                          ? "border-[#0f766e] bg-teal-50/25 shadow-sm"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/40"
                      )}
                    >
                      <div className="space-y-1">
                        <h2 className="text-sm font-bold text-slate-950">{store.name}</h2>
                        <p className="flex items-center gap-1 text-xs text-slate-500">
                          <MapPin className="size-3.5 shrink-0 text-slate-400" />
                          <span>{store.address}</span>
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        {store.isOpenNow ? (
                          <Badge variant="success" className="text-[11px]">
                            <CheckCircle2 className="size-3" />
                            Horario hoy: {store.hoursToday}
                          </Badge>
                        ) : (
                          <Badge
                            variant="outline"
                            className="border-amber-200 bg-amber-50 text-[11px] text-amber-800"
                          >
                            <Clock className="size-3" />
                            {store.nextOpenText ?? store.hoursToday}
                          </Badge>
                        )}

                        <Button
                          type="button"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleSelectStore(store)
                          }}
                          className="h-8 text-xs"
                        >
                          Seleccionar
                          <ArrowRight className="size-3.5" />
                        </Button>
                      </div>
                    </article>
                  )
                })
              )}
            </div>
          </section>

          <section className="h-[420px] lg:col-span-7 lg:h-[calc(100vh-210px)] lg:min-h-[500px]">
            <LocationsMap
              stores={filteredStores}
              selectedId={selectedId}
              onSelect={setSelectedId}
              userCoords={userCoords}
            />
          </section>
        </main>
      )}

      {/* STEP 2: MODERN 2-COLUMN CONFIG + LIVE PDF PREVIEW + ANIMATED PRICE */}
      {step === 2 && activeStore && (
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* LEFT (7 cols): Store bar, Turnstile-gated Upload & File Config Cards */}
            <div className="space-y-4 lg:col-span-7">
              {/* Store bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-teal-200/70 bg-teal-50 text-[#0f766e]">
                    <Store className="size-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-950">{activeStore.name}</div>
                    <div className="text-xs text-slate-500">{activeStore.address}</div>
                  </div>
                </div>
                <Button type="button" variant="outline" size="sm" onClick={handleBackToMap}>
                  <ArrowLeft className="size-3.5" />
                  Cambiar tienda
                </Button>
              </div>

              {/* Closed store alert (same behavior as production) */}
              {!activeStore.isOpenNow && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-amber-600" />
                  <span>
                    Esta tienda está cerrada ahora. Puedes enviar tu pedido y recogerlo cuando
                    abra ({activeStore.nextOpenText ?? activeStore.hoursToday}).
                  </span>
                </div>
              )}

              {/* Upload Panel: Full dropzone when empty, compact 1-line bar once ≥1 file is added */}
              {files.length === 0 || !turnstileToken ? (
                <div
                  className={cn(
                    "rounded-2xl border-2 border-dashed p-6 text-center transition-colors",
                    turnstileToken
                      ? "border-slate-300 bg-slate-50/50 hover:border-[#14b8a6] hover:bg-teal-50/20"
                      : "border-slate-200 bg-slate-50/60"
                  )}
                >
                  <div className="mx-auto flex max-w-lg flex-col items-center gap-3">
                    <div className="flex size-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0f766e] shadow-xs">
                      <FileUp className="size-5" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-slate-900">
                        Sube tus archivos
                      </div>
                      <p className="text-xs text-slate-500">
                        Arrastra uno o varios documentos para configurarlos.
                      </p>
                    </div>

                    <SupportedFormats className="py-1" />

                    {!turnstileToken ? (
                      <div className="flex flex-col items-center gap-2 pt-1">
                        <TurnstileWidget
                          action="upload_files"
                          onVerify={(token) => setTurnstileToken(token)}
                          onExpire={() => setTurnstileToken(null)}
                          onError={() => setTurnstileToken(null)}
                        />
                        <p className="text-[11px] text-slate-500">
                          Completa el captcha para habilitar la carga de archivos.
                        </p>
                      </div>
                    ) : (
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0f766e] px-4 py-2 text-xs font-medium text-white shadow-xs transition-colors hover:bg-[#115e59]">
                        <input
                          type="file"
                          accept={ACCEPTED_FILE_EXTENSIONS}
                          multiple
                          className="sr-only"
                          onChange={handleAddFiles}
                        />
                        <FileUp className="size-3.5" />
                        Subir archivos
                      </label>
                    )}
                  </div>
                </div>
              ) : (
                <label className="flex cursor-pointer flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-3 transition-colors hover:border-[#0f766e] hover:bg-teal-50/30">
                  <input
                    type="file"
                    accept={ACCEPTED_FILE_EXTENSIONS}
                    multiple
                    className="sr-only"
                    onChange={handleAddFiles}
                  />
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-white border border-slate-200 text-[#0f766e]">
                      <Plus className="size-4" />
                    </span>
                    <div>
                      <span className="font-semibold text-slate-900">Añadir otro archivo</span>
                      <span className="ml-2 hidden text-slate-500 sm:inline">
                        PDF, DOC, DOCX, ODT, PPT, PPTX, ODP
                      </span>
                    </div>
                  </div>
                  <span className="rounded-lg bg-[#0f766e] px-3 py-1.5 text-xs font-medium text-white">
                    Subir
                  </span>
                </label>
              )}

              {/* Per-file Configuration Cards */}
              {files.length > 0 && (
                <div className="space-y-3.5">
                  {files.map((item) => {
                    const stats = calcFilePricing(item)
                    const isPreviewed = previewFile?.id === item.id
                    return (
                      <Card
                        key={item.id}
                        onClick={() => setPreviewFileId(item.id)}
                        className={cn(
                          "p-4 sm:p-5 space-y-4 transition-colors",
                          isPreviewed && "border-[#0f766e]/60"
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <FileText className="size-4 shrink-0 text-[#0f766e]" />
                            <div className="min-w-0">
                              <div className="truncate text-sm font-semibold text-slate-900">
                                {item.name}
                              </div>
                              <div className="text-xs text-slate-500">
                                {item.pages} {item.pages === 1 ? "pág" : "págs"} ·{" "}
                                {stats.physicalSheets}{" "}
                                {stats.physicalSheets === 1 ? "hoja" : "hojas"}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <AnimatedPrice
                              value={stats.total}
                              className="text-sm font-bold text-slate-950"
                            />
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                removeFile(item.id)
                              }}
                              aria-label="Eliminar archivo"
                              className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                            >
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                        </div>

                        {/* Compact Live Preview Strip ONLY on Mobile (< lg) */}
                        <div className="lg:hidden">
                          <PdfPreview
                            file={item.file}
                            fileName={item.name}
                            color={item.color}
                            sides={item.sides}
                            pagesPerSheet={item.pagesPerSheet}
                            orientation={item.orientation}
                            compact
                            onPageCount={(pages) => {
                              if (item.pages !== pages) {
                                updateFile(item.id, { pages, fromPage: 1, toPage: pages })
                              }
                            }}
                          />
                        </div>

                        {/* Color & Caras */}
                        <PrintOptionPickers
                          color={item.color}
                          sides={item.sides}
                          onColorChange={(color) => updateFile(item.id, { color })}
                          onSidesChange={(sides) => updateFile(item.id, { sides })}
                        />

                        {/* Páginas por hoja & Orientación */}
                        <LayoutPickers
                          pagesPerSheet={item.pagesPerSheet}
                          orientation={item.orientation}
                          onPagesPerSheetChange={(pagesPerSheet) =>
                            updateFile(item.id, {
                              pagesPerSheet,
                              orientation: pagesPerSheet === 2 ? "landscape" : item.orientation,
                            })
                          }
                          onOrientationChange={(orientation) =>
                            updateFile(item.id, { orientation })
                          }
                        />

                        {/* Foolproof Page Range (Todas vs Desde/Hasta) + Copias + Aplicar a todos */}
                        <div className="space-y-3 border-t border-slate-100 pt-3">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-0.5 text-xs">
                              <button
                                type="button"
                                onClick={() =>
                                  updateFile(item.id, {
                                    printAll: true,
                                    fromPage: 1,
                                    toPage: item.pages,
                                  })
                                }
                                className={cn(
                                  "rounded-md px-2.5 py-1 transition-colors cursor-pointer",
                                  item.printAll
                                    ? "bg-white font-semibold text-[#053b34] shadow-xs"
                                    : "font-medium text-slate-600"
                                )}
                              >
                                Todas (1–{item.pages})
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  updateFile(item.id, {
                                    printAll: false,
                                    fromPage: item.fromPage || 1,
                                    toPage: item.toPage || item.pages,
                                  })
                                }
                                className={cn(
                                  "rounded-md px-2.5 py-1 transition-colors cursor-pointer",
                                  !item.printAll
                                    ? "bg-white font-semibold text-[#053b34] shadow-xs"
                                    : "font-medium text-slate-600"
                                )}
                              >
                                Elegir páginas
                              </button>
                            </div>

                            <div className="flex items-center gap-2 text-xs">
                              <span className="text-slate-500">Copias</span>
                              <div className="flex h-8 items-center rounded-lg border border-slate-200 bg-white px-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateFile(item.id, {
                                      copies: Math.max(1, item.copies - 1),
                                    })
                                  }
                                  className="rounded p-1 hover:bg-slate-100 cursor-pointer"
                                >
                                  <Minus className="size-3.5" />
                                </button>
                                <span className="w-6 text-center font-semibold tabular-nums">
                                  {item.copies}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateFile(item.id, { copies: item.copies + 1 })
                                  }
                                  className="rounded p-1 hover:bg-slate-100 cursor-pointer"
                                >
                                  <Plus className="size-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>

                          {!item.printAll && (
                            <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs">
                              <label className="inline-flex items-center gap-1.5 text-slate-600">
                                <span>Desde pág</span>
                                <Input
                                  type="number"
                                  min={1}
                                  max={item.pages}
                                  value={item.fromPage}
                                  onChange={(e) => {
                                    const nextFrom = Math.max(
                                      1,
                                      Math.min(item.pages, Number(e.target.value) || 1)
                                    )
                                    updateFile(item.id, {
                                      fromPage: nextFrom,
                                      toPage: Math.max(nextFrom, item.toPage),
                                    })
                                  }}
                                  className="h-8 w-16 px-2 text-center text-xs tabular-nums"
                                />
                              </label>
                              <label className="inline-flex items-center gap-1.5 text-slate-600">
                                <span>hasta</span>
                                <Input
                                  type="number"
                                  min={item.fromPage}
                                  max={item.pages}
                                  value={item.toPage}
                                  onChange={(e) => {
                                    const nextTo = Math.max(
                                      item.fromPage,
                                      Math.min(item.pages, Number(e.target.value) || item.pages)
                                    )
                                    updateFile(item.id, { toPage: nextTo })
                                  }}
                                  className="h-8 w-16 px-2 text-center text-xs tabular-nums"
                                />
                              </label>
                              <span className="ml-auto font-medium text-[#053b34] tabular-nums">
                                {stats.effectivePages}{" "}
                                {stats.effectivePages === 1 ? "pág" : "págs"}
                              </span>
                            </div>
                          )}

                          {files.length >= 2 && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                applySettingsToAll(item)
                              }}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#053b34] transition-colors hover:border-[#053b34]/40 hover:bg-[#ecfbf5] cursor-pointer"
                            >
                              {appliedAllFromId === item.id ? (
                                <>
                                  <Check className="size-3.5 text-emerald-600" />
                                  Aplicado a {files.length} archivos
                                </>
                              ) : (
                                <>
                                  <Copy className="size-3.5" />
                                  Aplicar a todos ({files.length})
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </Card>
                    )
                  })}
                </div>
              )}
            </div>

            {/* RIGHT (5 cols — DESKTOP ONLY STICKY PREVIEW + SUMMARY) */}
            <aside className="hidden space-y-4 lg:sticky lg:top-20 lg:col-span-5 lg:block">
              <Card className="p-5 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-900">
                    Vista previa y resumen
                  </span>
                  {previewFile && (
                    <span className="text-[11px] text-slate-500">
                      {previewFile.color === "bw" ? "Negro" : "Color"} ·{" "}
                      {previewFile.pagesPerSheet === 1
                        ? "1 pág/hoja"
                        : `${previewFile.pagesPerSheet} en 1`}
                    </span>
                  )}
                </div>

                {previewFile ? (
                  <PdfPreview
                    file={previewFile.file}
                    fileName={previewFile.name}
                    color={previewFile.color}
                    sides={previewFile.sides}
                    pagesPerSheet={previewFile.pagesPerSheet}
                    orientation={previewFile.orientation}
                    onPageCount={(pages) => {
                      if (previewFile.pages !== pages) {
                        updateFile(previewFile.id, {
                          pages,
                          fromPage: 1,
                          toPage: pages,
                        })
                      }
                    }}
                  />
                ) : (
                  <div className="flex h-44 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-4 text-center text-xs text-slate-400">
                    Sube un archivo para ver cómo quedará impreso y el precio exacto.
                  </div>
                )}

                <div className="space-y-2 border-t border-slate-100 pt-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Archivos</span>
                    <span className="font-medium text-slate-800">{files.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Total hojas</span>
                    <span className="font-medium text-slate-800 tabular-nums">
                      {orderTotals.sheets}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between pt-2 border-t border-slate-100">
                    <span className="text-sm font-semibold text-slate-950">
                      Total estimado
                    </span>
                    <AnimatedPrice
                      value={orderTotals.total}
                      className="text-2xl font-bold text-slate-950"
                    />
                  </div>
                </div>

                <Button
                  type="button"
                  size="lg"
                  disabled={files.length === 0}
                  onClick={() => setStep(3)}
                  className="w-full"
                >
                  Continuar a recogida
                  <ArrowRight className="size-4" />
                </Button>
              </Card>
            </aside>
          </div>

          {/* STICKY MOBILE BOTTOM CHECKOUT BAR (< lg) */}
          {files.length > 0 && (
            <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm lg:hidden">
              <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] text-slate-500">
                    {files.length} {files.length === 1 ? "archivo" : "archivos"} ·{" "}
                    {orderTotals.sheets} {orderTotals.sheets === 1 ? "hoja" : "hojas"}
                  </div>
                  <AnimatedPrice
                    value={orderTotals.total}
                    className="text-lg font-bold text-slate-950"
                  />
                </div>
                <Button type="button" size="lg" onClick={() => setStep(3)}>
                  Continuar
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          )}
        </main>
      )}

      {/* STEP 3: CONFIRM & PICKUP */}
      {step === 3 && activeStore && (
        <main className="mx-auto w-full max-w-xl flex-1 space-y-5 px-4 py-8 sm:px-6">
          <Card className="p-6 space-y-5">
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-slate-950">Resumen del pedido</h2>
                <p className="text-xs text-slate-500">
                  {activeStore.name} · {activeStore.address}
                </p>
              </div>
              <AnimatedPrice
                value={orderTotals.total}
                className="text-xl font-bold text-[#0f766e]"
              />
            </div>

            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
              {files.map((f) => {
                const stats = calcFilePricing(f)
                return (
                  <div
                    key={f.id}
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-medium text-slate-900">{f.name}</div>
                      <div className="text-[11px] text-slate-500">
                        {f.color === "bw" ? "Negro" : "Color"} ·{" "}
                        {f.sides === "double" ? "Doble cara" : "Una cara"} ·{" "}
                        {f.pagesPerSheet === 1 ? "1 pág/hoja" : `${f.pagesPerSheet} en 1`} ·{" "}
                        {f.copies}x
                      </div>
                    </div>
                    <span className="shrink-0 font-sans tabular-nums font-semibold text-slate-900">
                      {stats.total.toFixed(2).replace(".", ",")} €
                    </span>
                  </div>
                )
              })}
            </div>

            <div className="space-y-2">
              <label htmlFor="customer-name" className="text-xs font-medium text-slate-700">
                Tu nombre para recoger en tienda
              </label>
              <Input
                id="customer-name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ej: Laura"
              />
            </div>

            {activeStore.acceptsInStorePayment && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
                Pago en tienda al recoger tu pedido.
              </div>
            )}

            {orderSent ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-800 space-y-1">
                <div className="font-semibold">Pedido preparado para {activeStore.name}</div>
                <p>
                  Cuando llegues, solo di tu nombre ({customerName || "tu nombre"}) en mostrador.
                </p>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3 pt-1">
                <Button type="button" variant="outline" onClick={() => setStep(2)}>
                  <ArrowLeft className="size-4" />
                  Atrás
                </Button>
                <Button
                  type="button"
                  size="lg"
                  disabled={!customerName.trim()}
                  onClick={() => setOrderSent(true)}
                  className="flex-1"
                >
                  Enviar pedido a {activeStore.name}
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            )}
          </Card>
        </main>
      )}

      <Footer />
    </div>
  )
}
