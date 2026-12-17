import { Link, useLocation } from "react-router-dom"
import { MapPin, Printer } from "lucide-react"
import { BrandLogo } from "@/components/ui/brand-logo"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Navbar() {
  const { pathname } = useLocation()
  const isEmpresas = pathname.startsWith("/empresas")
  const isLocations = pathname.startsWith("/location")

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="transition-opacity hover:opacity-85">
          <BrandLogo />
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            to="/locations"
            className={cn(
              "hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors sm:inline-flex",
              isLocations
                ? "bg-[#ecfbf5] text-[#053b34]"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
            )}
          >
            <Printer className="size-4 text-[#053b34]" />
            <span>imprimir</span>
          </Link>

          <Link
            to="/locations"
            className={cn(
              "hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors sm:inline-flex",
              isLocations
                ? "text-[#053b34]"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
            )}
          >
            <MapPin className="size-4 text-[#053b34]" />
            <span>ver tiendas</span>
          </Link>

          <Link
            to="/empresas"
            className={cn(
              "inline-flex items-center rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              isEmpresas
                ? "border border-[#053b34]/20 bg-[#ecfbf5] text-[#053b34]"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            )}
          >
            Para copisterías
          </Link>

          {!isEmpresas && !isLocations && (
            <Button asChild variant="outline" size="sm" className="hidden md:inline-flex">
              <Link to="/locations">Subir PDF</Link>
            </Button>
          )}
        </nav>
      </div>
    </header>
  )
}
