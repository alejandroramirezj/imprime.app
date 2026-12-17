import { useState } from "react"
import { Check, FileText, MapPin, Plus } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface QueueOrder {
  id: number
  customer: string
  file: string
  meta: string
  status: "nuevo" | "imprimiendo" | "listo"
}

const INITIAL_ORDERS: QueueOrder[] = [
  { id: 1, customer: "Marta S.", file: "TFG_Enfermeria.pdf", meta: "74 págs · Color", status: "listo" },
  { id: 2, customer: "Carlos R.", file: "Oposiciones_T8.pdf", meta: "128 págs · B/N", status: "imprimiendo" },
  { id: 3, customer: "Laura M.", file: "Apuntes_Derecho.pdf", meta: "64 págs · Doble cara", status: "nuevo" },
]

const EXTRA_ORDERS: Omit<QueueOrder, "id" | "status">[] = [
  { customer: "Javier L.", file: "Ejercicios_Calculo.pdf", meta: "42 págs · B/N" },
  { customer: "Sofía P.", file: "Dosier_Proyecto.pdf", meta: "28 págs · Color" },
  { customer: "Diego A.", file: "Contrato_Alquiler.pdf", meta: "12 págs · 2 copias" },
]

export function EmpresasBento() {
  const [orders, setOrders] = useState<QueueOrder[]>(INITIAL_ORDERS)
  const [extraIdx, setExtraIdx] = useState(0)

  function advanceOrder(id: number) {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o
        if (o.status === "nuevo") return { ...o, status: "imprimiendo" }
        if (o.status === "imprimiendo") return { ...o, status: "listo" }
        return o
      })
    )
  }

  function addDemoOrder() {
    const next = EXTRA_ORDERS[extraIdx % EXTRA_ORDERS.length]
    setExtraIdx((i) => i + 1)
    setOrders((prev) => [{ id: Date.now(), ...next, status: "nuevo" }, ...prev.slice(0, 2)])
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* Card 1: Neighborhood Map Graphic */}
        <Card className="overflow-hidden flex flex-col">
          <div className="relative h-48 border-b border-slate-100 bg-slate-50 overflow-hidden">
            <svg
              className="h-full w-full"
              viewBox="0 0 360 190"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="14" y="14" width="76" height="44" rx="6" fill="#e2e8f0" fillOpacity="0.55" />
              <rect x="104" y="14" width="90" height="44" rx="6" fill="#e2e8f0" fillOpacity="0.55" />
              <rect x="208" y="14" width="72" height="44" rx="6" fill="#e2e8f0" fillOpacity="0.55" />
              <rect x="294" y="14" width="52" height="44" rx="6" fill="#e2e8f0" fillOpacity="0.55" />

              <rect x="14" y="72" width="76" height="54" rx="6" fill="#e2e8f0" fillOpacity="0.55" />
              <rect x="104" y="72" width="90" height="54" rx="6" fill="#e2e8f0" fillOpacity="0.4" />
              <rect x="208" y="72" width="72" height="54" rx="6" fill="#e2e8f0" fillOpacity="0.55" />
              <rect x="294" y="72" width="52" height="54" rx="6" fill="#e2e8f0" fillOpacity="0.55" />

              <rect x="14" y="140" width="180" height="36" rx="6" fill="#e2e8f0" fillOpacity="0.55" />
              <rect x="208" y="140" width="138" height="36" rx="6" fill="#e2e8f0" fillOpacity="0.55" />

              <path
                d="M0 65 H360 M0 133 H360 M97 0 V190 M201 0 V190 M287 0 V190"
                stroke="#ffffff"
                strokeWidth="7"
              />
              <circle
                cx="180"
                cy="95"
                r="56"
                fill="#14b8a6"
                fillOpacity="0.12"
                stroke="#14b8a6"
                strokeOpacity="0.35"
                strokeDasharray="4 4"
              />
              <path d="M72 44 Q122 60 172 91" stroke="#0f766e" strokeWidth="1.75" className="flow-line" />
              <path d="M292 48 Q240 65 188 92" stroke="#0f766e" strokeWidth="1.75" className="flow-line" />
              <circle cx="72" cy="44" r="4" fill="#0f172a" />
              <circle cx="292" cy="48" r="4" fill="#0f172a" />
            </svg>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex size-10 items-center justify-center rounded-full bg-[#0f766e] text-white shadow-md">
              <MapPin className="size-5" />
            </div>
          </div>
          <div className="p-5">
            <h3 className="text-sm font-semibold text-slate-950">Más clientes de tu zona</h3>
            <p className="mt-1 text-xs text-slate-500">
              Te encuentran en el mapa cuando necesitan imprimir cerca.
            </p>
          </div>
        </Card>

        {/* Card 2: Time Comparison Visual Bar */}
        <Card className="overflow-hidden flex flex-col">
          <div className="flex h-48 flex-col justify-center gap-5 border-b border-slate-100 bg-slate-50/70 px-5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-600">9 min mostrador</span>
                <span className="text-[11px] text-slate-400">Correo, USB, Word</span>
              </div>
              <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-full rounded-full bg-slate-400/80" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1 font-semibold text-[#0f766e]">
                  15 seg imprime.app
                  <Check className="size-3.5" />
                </span>
                <span className="text-[11px] text-[#0f766e]">1 clic</span>
              </div>
              <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[22%] rounded-full bg-[#14b8a6]" />
              </div>
            </div>
          </div>
          <div className="p-5">
            <h3 className="text-sm font-semibold text-slate-950">Sin correos ni pendrives</h3>
            <p className="mt-1 text-xs text-slate-500">
              El cliente ya configuró su archivo. Llega, dice su nombre y recoge.
            </p>
          </div>
        </Card>

        {/* Card 3: Interactive Windows Desktop Print Queue */}
        <Card className="overflow-hidden flex flex-col">
          <div className="flex h-48 flex-col justify-between border-b border-slate-100 bg-slate-50/70 p-3.5">
            <div className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-3 py-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-medium text-slate-600">
                    Impresora conectada
                  </span>
                </div>
                <button
                  type="button"
                  onClick={addDemoOrder}
                  className="inline-flex items-center gap-0.5 text-[10px] font-medium text-[#0f766e] hover:underline cursor-pointer"
                >
                  <Plus className="size-3" />
                  Simular
                </button>
              </div>
              <div className="divide-y divide-slate-100">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between gap-2 px-3 py-2 text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <FileText className="size-3.5 shrink-0 text-slate-400" />
                      <div className="min-w-0">
                        <div className="truncate font-medium text-slate-900">
                          {order.customer} · <span className="font-normal text-slate-600">{order.file}</span>
                        </div>
                        <div className="text-[10px] text-slate-400">{order.meta}</div>
                      </div>
                    </div>

                    {order.status === "nuevo" && (
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => advanceOrder(order.id)}
                        className="h-6 px-2 text-[10px]"
                      >
                        Imprimir
                      </Button>
                    )}
                    {order.status === "imprimiendo" && (
                      <button
                        type="button"
                        onClick={() => advanceOrder(order.id)}
                        className="cursor-pointer"
                      >
                        <Badge variant="default" className="px-2 py-0.5 text-[10px]">
                          Imprimiendo
                        </Badge>
                      </button>
                    )}
                    {order.status === "listo" && (
                      <Badge variant="success" className="px-2 py-0.5 text-[10px]">
                        Listo
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="p-5">
            <h3 className="text-sm font-semibold text-slate-950">Directo a tu impresora</h3>
            <p className="mt-1 text-xs text-slate-500">
              Conectas tu impresora una vez y sacas cada pedido en un clic.
            </p>
          </div>
        </Card>
      </div>
    </section>
  )
}
