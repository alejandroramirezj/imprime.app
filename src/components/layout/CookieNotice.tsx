import { useState } from "react"
import { Button } from "@/components/ui/button"

const STORAGE_KEY = "imprime_cookie_notice_ack"

export function CookieNotice() {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === "1"
    } catch {
      return false
    }
  })

  if (dismissed) return null

  function handleDismiss() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1")
    } catch {
      // ignore storage errors
    }
    setDismissed(true)
  }

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-slate-600 sm:flex-row">
        <p className="text-center sm:text-left">
          Usamos solo almacenamiento técnico necesario para que el sitio funcione:{" "}
          <strong className="font-semibold text-slate-900">
            no hay cookies de publicidad ni de analítica.
          </strong>{" "}
          <a
            href="https://imprime.app/legal/cookies"
            className="text-[#0f766e] underline underline-offset-2 hover:text-[#115e59]"
          >
            Más información.
          </a>
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleDismiss}
          aria-label="Ocultar el aviso de cookies"
          className="h-8 rounded-full px-4 text-xs shrink-0"
        >
          Entendido
        </Button>
      </div>
    </div>
  )
}
