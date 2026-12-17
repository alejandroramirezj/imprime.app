import { Link } from "react-router-dom"
import { BrandLogo } from "@/components/ui/brand-logo"

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white pb-20 pt-8 sm:pb-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-600 sm:flex-row sm:px-6">
        <Link to="/">
          <BrandLogo size="sm" />
        </Link>

        <nav aria-label="Enlaces legales" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a
            href="https://imprime.app/legal/aviso-legal"
            className="transition-colors hover:text-[#0f766e]"
          >
            Aviso legal
          </a>
          <a
            href="https://imprime.app/legal/privacidad"
            className="transition-colors hover:text-[#0f766e]"
          >
            Privacidad
          </a>
          <a
            href="https://imprime.app/legal/cookies"
            className="transition-colors hover:text-[#0f766e]"
          >
            Cookies
          </a>
          <a
            href="https://imprime.app/legal/terminos"
            className="transition-colors hover:text-[#0f766e]"
          >
            Condiciones de uso
          </a>
          <span>
            Contacto:{" "}
            <a href="mailto:info@imprime.app" className="text-[#0f766e] hover:underline">
              info@imprime.app
            </a>
          </span>
        </nav>
      </div>
    </footer>
  )
}
