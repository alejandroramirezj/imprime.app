import { Link, useLocation } from "react-router-dom"
import { ArrowRight, Building2, MapPin, Store } from "lucide-react"
import { BrandLogo } from "@/components/ui/brand-logo"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Navbar() {
  const { pathname } = useLocation()
  const isLocations = pathname.startsWith("/location")
  const isEmpresas = pathname.startsWith("/empresas")
  const isCadenas = pathname.startsWith("/cadenas")
  const isHome = pathname === "/"

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="shrink-0 transition-opacity hover:opacity-85">
          <BrandLogo />
        </Link>

        {/* Clean, deduplicated navigation — max 3 destinations + 1 contextual CTA */}
        <nav aria-label="Navegación principal" className="flex items-center gap-1 sm:gap-1.5">
          <Link
            to="/locations"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors sm:px-3 sm:text-sm",
              isLocations
                ? "bg-[#ecfbf5] text-[#053b34] font-semibold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
            )}
          >
            <MapPin className="hidden size-4 text-[#053b34] sm:inline" />
            <span>Tiendas</span>
          </Link>

          <Link
            to="/empresas"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors sm:px-3 sm:text-sm",
              isEmpresas
                ? "bg-[#ecfbf5] text-[#053b34] font-semibold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
            )}
          >
            <Store className="hidden size-4 text-[#053b34] sm:inline" />
            <span>Copisterías</span>
          </Link>

          <Link
            to="/cadenas"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors sm:px-3 sm:text-sm",
              isCadenas
                ? "bg-[#ecfbf5] text-[#053b34] font-semibold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
            )}
          >
            <Building2 className="hidden size-4 text-[#053b34] sm:inline" />
            <span>Cadenas</span>
          </Link>

          {/* Single contextual primary CTA (never duplicated on /locations) */}
          {isHome && (
            <Button asChild size="sm" className="ml-1 hidden md:inline-flex">
              <Link to="/locations">
                Imprimir ahora
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          )}

          {isEmpresas && (
            <Button
              type="button"
              size="sm"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="ml-1 hidden md:inline-flex"
            >
              Poner mis precios
            </Button>
          )}

          {isCadenas && (
            <Button asChild size="sm" className="ml-1 hidden md:inline-flex">
              <a href="#contacto-cadenas">
                Solicitar piloto
                <ArrowRight className="size-3.5" />
              </a>
            </Button>
          )}
        </nav>
      </div>
    </header>
  )
}
