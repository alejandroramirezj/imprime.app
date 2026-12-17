import { useState, type FormEvent } from "react"
import { ArrowRight, Check, MapPin, Printer } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function EmpresasHero() {
  const [shopName, setShopName] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [heroPrinted, setHeroPrinted] = useState(false)

  const slug =
    shopName
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "tu-copisteria"

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Minimalist Copy + Self-Service Pre-Onboarding */}
        <div className="space-y-5 lg:col-span-6">
          <Badge variant="outline" className="gap-2 border-slate-200 bg-slate-50/80 px-3 py-1 text-slate-600">
            <span className="size-1.5 rounded-full bg-[#14b8a6]" />
            <span>imprime.app/empresas</span>
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.08]">
            Más pedidos para tu copistería.{" "}
            <span className="block text-[#0f766e]">Listos para imprimir en 1 clic.</span>
          </h1>

          <p className="max-w-md text-base leading-relaxed text-slate-600">
            Te llegan los pedidos configurados al ordenador. Pulsas imprimir y listo.
          </p>

          <form onSubmit={handleSubmit} className="max-w-lg space-y-2.5 pt-1">
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                value={shopName}
                onChange={(e) => {
                  setShopName(e.target.value)
                  if (submitted) setSubmitted(false)
                }}
                placeholder="Nombre de tu copistería"
                aria-label="Nombre de tu copistería"
                className="h-11 flex-1"
              />
              <Button type="submit" size="lg" className="shrink-0">
                Poner mis precios
                <ArrowRight className="size-4" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <span>2 min</span>
              <span>·</span>
              <span>Usa tu impresora actual</span>
              <span>·</span>
              <span>Sin permanencia</span>
              <span>·</span>
              <a
                href="https://imprime.app/legal/privacidad"
                className="underline underline-offset-2 hover:text-[#0f766e]"
              >
                Privacidad
              </a>
            </div>

            {submitted && (
              <div className="rounded-xl border border-teal-200 bg-teal-50/70 px-3.5 py-2.5 text-xs text-[#0f766e]">
                Enlace reservado:{" "}
                <span className="font-mono font-semibold">imprime.app/{slug}</span> ·{" "}
                <a
                  href="https://imprime.app/empresas"
                  className="font-semibold underline underline-offset-2"
                >
                  Continuar al alta de tarifas →
                </a>
              </div>
            )}
          </form>
        </div>

        {/* Right: Editorial Copy Shop Photo + Live Floating Product Cards */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm">
              <img
                src="/images/hero-copisteria.jpg"
                alt="Dueño de copistería de barrio sonriendo junto a su impresora"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>

            {/* Floating Incoming Order Card (interactive!) */}
            <div className="mt-3 rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-lg shadow-slate-900/5 sm:absolute sm:-left-6 sm:top-8 sm:mt-0 sm:w-68">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tabular-nums text-slate-950">
                  Laura M. · 4,80 €
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  Impresora conectada
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Apuntes_Derecho.pdf · B/N · Doble cara
              </p>
              <div className="mt-3">
                <Button
                  type="button"
                  size="sm"
                  variant={heroPrinted ? "secondary" : "default"}
                  onClick={() => setHeroPrinted((prev) => !prev)}
                  className="h-8 px-3 text-xs"
                >
                  {heroPrinted ? (
                    <>
                      <Check className="size-3.5 text-emerald-600" />
                      Imprimiendo...
                    </>
                  ) : (
                    <>
                      <Printer className="size-3.5" />
                      Imprimir
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Floating Nearby Demand Pill */}
            <div className="mt-2 inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-800 shadow-lg shadow-slate-900/5 sm:absolute sm:-bottom-4 sm:-right-3 sm:mt-0">
              <MapPin className="size-3.5 text-[#0f766e]" />
              <span>14 búsquedas hoy cerca</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
