import { BarChart3, Globe, QrCode } from "lucide-react"
import { Card } from "@/components/ui/card"

export function CadenasBento() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* Card 1: White-label domain */}
        <Card className="flex flex-col overflow-hidden bg-[#f7f6f2]/60">
          <div className="flex h-44 items-end justify-center border-b border-slate-200/70 px-6 pt-6">
            <div className="w-full max-w-[230px] rounded-t-2xl border border-b-0 border-slate-300 bg-white p-3 shadow-sm">
              <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-slate-200" />
              <div className="flex items-center justify-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] font-medium text-slate-700">
                <Globe className="size-3 text-[#053b34]" />
                <span>imprimir.tucadena.es</span>
              </div>
              <div className="mt-3 space-y-1.5">
                <div className="h-2.5 w-3/4 rounded bg-slate-200/80" />
                <div className="h-7 w-full rounded-lg bg-[#053b34]" />
              </div>
            </div>
          </div>
          <div className="bg-white p-5 flex-1">
            <h3 className="text-sm font-semibold text-slate-950">Tu marca y tu dominio</h3>
            <p className="mt-1 text-xs text-slate-600">
              Subdominio propio con tu identidad visual y mapa exclusivo de tus franquicias.
            </p>
          </div>
        </Card>

        {/* Card 2: Central pricing & metrics */}
        <Card className="flex flex-col overflow-hidden bg-[#f7f6f2]/60">
          <div className="flex h-44 items-end justify-center gap-3 border-b border-slate-200/70 px-6 pb-5 pt-8">
            {[
              { dark: "h-20", mint: "h-12" },
              { dark: "h-14", mint: "h-10" },
              { dark: "h-28", mint: "h-16" },
              { dark: "h-18", mint: "h-12" },
              { dark: "h-24", mint: "h-14" },
            ].map((bar, idx) => (
              <div key={idx} className="flex items-end gap-1">
                <div className={`w-3.5 rounded-t-md bg-[#053b34] ${bar.dark}`} />
                <div className={`w-3.5 rounded-t-md bg-[#2ee6a6] ${bar.mint}`} />
              </div>
            ))}
          </div>
          <div className="bg-white p-5 flex-1">
            <div className="flex items-center gap-1.5">
              <BarChart3 className="size-3.5 text-[#053b34]" />
              <h3 className="text-sm font-semibold text-slate-950">Tarifas y métricas globales</h3>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Fija precios estándar desde central y consulta pedidos en tiempo real por tienda.
            </p>
          </div>
        </Card>

        {/* Card 3: Personalized QR decal per branch */}
        <Card className="flex flex-col overflow-hidden bg-[#f7f6f2]/60">
          <div className="flex h-44 items-center justify-center border-b border-slate-200/70 p-5">
            <div className="flex flex-col items-center gap-2 rounded-2xl border border-[#053b34]/20 bg-white px-5 py-4 shadow-sm">
              <QrCode className="size-16 text-[#053b34]" strokeWidth={1.6} />
              <span className="text-[11px] font-semibold text-[#053b34]">
                Escanea e imprime aquí
              </span>
            </div>
          </div>
          <div className="bg-white p-5 flex-1">
            <h3 className="text-sm font-semibold text-slate-950">Vinilo QR propio por tienda</h3>
            <p className="mt-1 text-xs text-slate-600">
              Cada escaparate lleva su QR directo a esa franquicia para evitar colas en mostrador.
            </p>
          </div>
        </Card>
      </div>
    </section>
  )
}
