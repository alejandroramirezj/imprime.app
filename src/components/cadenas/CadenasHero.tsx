import { useState } from "react"
import { ArrowRight, Building2, Check, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface BranchRow {
  id: string
  name: string
  city: string
  ordersToday: number
  revenue: string
  online: boolean
  x: number
  y: number
}

const DEMO_BRANCHES: BranchRow[] = [
  { id: "malaga", name: "Málaga Teatinos", city: "Málaga", ordersToday: 51, revenue: "612 €", online: true, x: 43, y: 78 },
  { id: "madrid", name: "Madrid Centro", city: "Madrid", ordersToday: 34, revenue: "448 €", online: true, x: 48, y: 45 },
  { id: "sevilla", name: "Sevilla Nervión", city: "Sevilla", ordersToday: 28, revenue: "336 €", online: true, x: 31, y: 72 },
  { id: "valencia", name: "Valencia Campus", city: "Valencia", ordersToday: 42, revenue: "444 €", online: true, x: 70, y: 55 },
]

export function CadenasHero() {
  const [activeBranchId, setActiveBranchId] = useState<string>("malaga")

  return (
    <section className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Direct HQ Value Proposition */}
        <div className="space-y-5 lg:col-span-6">
          <Badge
            variant="outline"
            className="gap-2 border-[#053b34]/15 bg-[#ecfbf5] px-3 py-1 text-[#053b34]"
          >
            <span className="size-1.5 rounded-full bg-[#2ee6a6]" />
            <span>imprime.app/cadenas</span>
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.08]">
            Más pedidos para cada franquicia.{" "}
            <span className="block text-[#053b34]">Control total desde la matriz.</span>
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-slate-600">
            Tu marca blanca online, tarifas centralizadas y cada tienda imprimiendo en 1 clic sin
            desarrollo propio.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button asChild size="lg">
              <a href="#contacto-cadenas">
                Piloto en 3 tiendas
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#flujo-cadenas">Cómo funciona la red</a>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <span>Sin desarrollo propio</span>
            <span>·</span>
            <span>Despliegue en 2 min por tienda</span>
            <span>·</span>
            <span>Tu dominio y tu marca</span>
          </div>
        </div>

        {/* Right: Interactive HQ Multi-Store Dashboard Card */}
        <div className="lg:col-span-6">
          <Card className="overflow-hidden shadow-md shadow-slate-900/5">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                <Building2 className="size-4 text-[#053b34]" />
                <span>Panel Central · Red de tiendas</span>
              </div>
              <span className="rounded-full bg-[#ecfbf5] px-2.5 py-1 text-xs font-semibold tabular-nums text-[#053b34] border border-[#053b34]/15">
                1.840 € hoy
              </span>
            </div>

            {/* Stylized Spain Network Mini-Map */}
            <div className="relative h-44 border-b border-slate-100 bg-[#f7f6f2] overflow-hidden">
              <svg
                className="h-full w-full"
                viewBox="0 0 420 176"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* Clean Iberian peninsula minimal silhouette */}
                <path
                  d="M115 28 L255 24 L318 48 L302 92 L262 128 L215 152 L145 148 L112 122 L106 68 Z"
                  fill="#ffffff"
                  stroke="#e2e8f0"
                  strokeWidth="1.5"
                />
                {/* Subtle network lines from HQ */}
                <path d="M180 137 L202 79" stroke="#053b34" strokeOpacity="0.25" strokeWidth="1.5" className="flow-line" />
                <path d="M180 137 L130 127" stroke="#053b34" strokeOpacity="0.25" strokeWidth="1.5" className="flow-line" />
                <path d="M202 79 L294 97" stroke="#053b34" strokeOpacity="0.25" strokeWidth="1.5" className="flow-line" />
              </svg>

              {DEMO_BRANCHES.map((branch) => {
                const active = branch.id === activeBranchId
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => setActiveBranchId(branch.id)}
                    style={{ left: `${branch.x}%`, top: `${branch.y}%` }}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-semibold shadow-sm transition-transform cursor-pointer",
                      active
                        ? "z-10 scale-110 border-[#2ee6a6] bg-[#053b34] text-white"
                        : "border-[#053b34]/20 bg-white text-slate-800 hover:scale-105"
                    )}
                  >
                    <MapPin className="size-2.5 text-[#2ee6a6]" />
                    <span>{branch.city}</span>
                  </button>
                )
              })}
            </div>

            {/* Live Store Table */}
            <div className="divide-y divide-slate-100">
              <div className="grid grid-cols-12 px-4 py-2 text-[11px] font-medium text-slate-400">
                <span className="col-span-6">Sucursal</span>
                <span className="col-span-3">Estado</span>
                <span className="col-span-3 text-right">Pedidos hoy</span>
              </div>
              {DEMO_BRANCHES.map((branch) => {
                const active = branch.id === activeBranchId
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => setActiveBranchId(branch.id)}
                    className={cn(
                      "grid w-full grid-cols-12 items-center px-4 py-2.5 text-left text-xs transition-colors cursor-pointer",
                      active ? "bg-[#ecfbf5]/70" : "hover:bg-slate-50"
                    )}
                  >
                    <span className="col-span-6 flex items-center gap-2 font-medium text-slate-900">
                      <span
                        className={cn(
                          "size-2 rounded-full",
                          active ? "bg-[#053b34]" : "bg-[#2ee6a6]"
                        )}
                      />
                      <span className="truncate">{branch.name}</span>
                    </span>
                    <span className="col-span-3 inline-flex items-center gap-1 text-[11px] text-emerald-700">
                      <Check className="size-3" />
                      Online
                    </span>
                    <span className="col-span-3 text-right font-semibold tabular-nums text-slate-900">
                      {branch.ordersToday} pedidos
                    </span>
                  </button>
                )
              })}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
