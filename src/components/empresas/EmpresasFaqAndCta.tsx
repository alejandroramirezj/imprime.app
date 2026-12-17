import { ArrowRight, Download } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

const FAQS = [
  {
    id: "impresora",
    q: "¿Sirve cualquier impresora?",
    a: "Sí, cualquiera que ya uses en tu ordenador Windows.",
  },
  {
    id: "precio",
    q: "¿Cuánto cuesta?",
    a: "Empezar es gratis y sin permanencia.",
  },
  {
    id: "cobro",
    q: "¿Cómo cobro los pedidos?",
    a: "Tú pones tus precios y el cliente te paga al recoger.",
  },
  {
    id: "app",
    q: "¿Cómo instalo el programa?",
    a: "Al poner tus precios descargas el instalador para Windows en un clic.",
  },
]

export function EmpresasFaqAndCta() {
  return (
    <section className="mx-auto max-w-6xl border-t border-slate-100 px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">
            Preguntas frecuentes
          </h2>
          <Accordion type="single" collapsible defaultValue="impresora" className="border-t border-slate-200">
            {FAQS.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#f7f6f2] lg:col-span-5">
          <img
            src="/images/vinilo-escaparate.jpg"
            alt="Vinilo QR de imprime.app en la puerta de una copistería"
            className="aspect-[16/9] w-full object-cover"
          />
          <div className="p-6 space-y-4">
            <div className="space-y-1.5">
              <h3 className="text-lg font-bold tracking-tight text-slate-950">
                Te enviamos el vinilo QR para tu puerta
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Pon tus precios en 2 minutos, conecta tu impresora y empieza hoy.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex-1"
              >
                Poner mis precios
                <ArrowRight className="size-4" />
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <a href="https://api.imprime.app/desktop-release/latest/installer">
                  <Download className="size-4" />
                  Windows
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
