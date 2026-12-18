import { useState, type FormEvent } from "react"
import { ArrowRight, Check, Copy, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const RECIPIENTS = "alejandro@imprime.app,jorge@imprime.app"
const STORE_RANGES = ["3 – 10 tiendas", "10 – 30 tiendas", "+30 tiendas"] as const

export function CadenasFlowAndContact() {
  const [chainName, setChainName] = useState("")
  const [storeCount, setStoreCount] = useState<string>(STORE_RANGES[0])
  const [contact, setContact] = useState("")
  const [notes, setNotes] = useState("")
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  function buildMailtoHref() {
    const subject = `Piloto imprime.app para ${chainName.trim() || "cadena de copisterías"} (${storeCount})`
    const bodyLines = [
      "Hola Alejandro y Jorge,",
      "",
      `Queremos ver un piloto de imprime.app para nuestra red de tiendas:`,
      `- Cadena / Franquicia: ${chainName.trim() || "(sin indicar)"}`,
      `- Número de tiendas: ${storeCount}`,
      `- Contacto: ${contact.trim() || "(sin indicar)"}`,
      notes.trim() ? `- Comentarios: ${notes.trim()}` : null,
      "",
      "Un saludo.",
    ].filter(Boolean)

    return `mailto:${RECIPIENTS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    window.location.href = buildMailtoHref()
    setSent(true)
  }

  function handleCopyEmails() {
    navigator.clipboard?.writeText(RECIPIENTS).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <>
      {/* Visual Flow Diagram: Matriz -> Franquicias -> Clientes */}
      <section id="flujo-cadenas" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-xl text-center space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#053b34]">
            Arquitectura de red
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Central controla. Cada tienda imprime en 1 clic.
          </h2>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-[#f7f6f2] p-2 sm:p-4 shadow-xs">
          <img
            src="/images/flujo-cadenas.jpg"
            alt="Flujo entre Matriz con control central, cada franquicia en Windows y clientes en marca blanca"
            className="mx-auto w-full max-w-4xl rounded-xl object-contain"
          />
        </div>
      </section>

      {/* Direct Contact CTA -> alejandro@imprime.app & jorge@imprime.app */}
      <section
        id="contacto-cadenas"
        className="mx-auto max-w-6xl border-t border-slate-100 px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#053b34]">
              Piloto sin riesgo
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Pruébalo en 3 tiendas durante 30 días
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Escríbenos directamente a los fundadores. Montamos el piloto con vuestra marca y
              conectamos vuestras primeras tiendas en una sola tarde.
            </p>

            <div className="rounded-xl border border-slate-200 bg-[#f7f6f2] p-4 space-y-2.5 text-xs">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <Mail className="size-4 text-[#053b34]" />
                <span>Contacto directo con Alejandro y Jorge</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-slate-600">
                  alejandro@imprime.app · jorge@imprime.app
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmails}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="size-3 text-emerald-600" />
                      Copiados
                    </>
                  ) : (
                    <>
                      <Copy className="size-3" />
                      Copiar emails
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <Card className="p-6 sm:p-7 lg:col-span-7 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="chain-name" className="text-xs font-medium text-slate-700">
                    Nombre de la cadena o franquicia
                  </label>
                  <Input
                    id="chain-name"
                    required
                    value={chainName}
                    onChange={(e) => setChainName(e.target.value)}
                    placeholder="Ej: Copicentro"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="chain-contact" className="text-xs font-medium text-slate-700">
                    Tu email o teléfono
                  </label>
                  <Input
                    id="chain-contact"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="nombre@empresa.es"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-slate-700">
                  Número aproximado de tiendas
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {STORE_RANGES.map((range) => (
                    <button
                      key={range}
                      type="button"
                      onClick={() => setStoreCount(range)}
                      className={cn(
                        "rounded-xl border px-3 py-2 text-xs transition-all cursor-pointer",
                        storeCount === range
                          ? "border-[#053b34] bg-[#ecfbf5] font-semibold text-[#053b34] ring-1 ring-[#053b34]/20"
                          : "border-slate-200 bg-white font-medium text-slate-600 hover:bg-slate-50"
                      )}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="chain-notes" className="text-xs font-medium text-slate-700">
                  ¿Algo que quieras contarnos? (opcional)
                </label>
                <Input
                  id="chain-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej: Queremos empezar probando en 3 tiendas de Madrid y Málaga"
                />
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit" size="lg" className="sm:w-auto">
                  Escribir a Alejandro y Jorge
                  <ArrowRight className="size-4" />
                </Button>
                <a
                  href="https://imprime.app/legal/privacidad"
                  className="text-xs text-slate-500 underline underline-offset-2 hover:text-[#053b34]"
                >
                  Política de privacidad
                </a>
              </div>

              {sent && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                  Se ha abierto tu correo dirigido a{" "}
                  <strong>alejandro@imprime.app</strong> y <strong>jorge@imprime.app</strong>. Si
                  no se abrió automáticamente, pulsa{" "}
                  <a href={buildMailtoHref()} className="font-semibold underline">
                    aquí para enviarlo
                  </a>{" "}
                  o copia ambos correos arriba.
                </div>
              )}
            </form>
          </Card>
        </div>
      </section>
    </>
  )
}
