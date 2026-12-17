import { useEffect, useRef } from "react"
import { ShieldCheck } from "lucide-react"

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string
          action?: string
          theme?: "light" | "dark" | "auto"
          language?: string
          callback?: (token: string) => void
          "expired-callback"?: () => void
          "error-callback"?: () => void
        }
      ) => string
      remove: (widgetId: string) => void
      reset: (widgetId: string) => void
    }
  }
}

const TURNSTILE_SCRIPT_ID = "cf-turnstile-script"
const TURNSTILE_SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"

interface TurnstileWidgetProps {
  action?: string
  onVerify: (token: string) => void
  onExpire?: () => void
  onError?: () => void
}

export function TurnstileWidget({
  action = "create_order",
  onVerify,
  onExpire,
  onError,
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const widgetIdRef = useRef<string | null>(null)
  const callbacksRef = useRef({ onVerify, onExpire, onError })
  callbacksRef.current = { onVerify, onExpire, onError }

  const sitekey = (
    import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined
  )?.trim()

  useEffect(() => {
    // Without a real VITE_TURNSTILE_SITE_KEY in local dev, avoid Cloudflare's red "Testing only" dummy box
    if (!sitekey) {
      const timer = window.setTimeout(() => {
        callbacksRef.current.onVerify("dev-local-verified")
      }, 250)
      return () => window.clearTimeout(timer)
    }

    let cancelled = false

    function mountWidget() {
      if (cancelled || !containerRef.current || !window.turnstile || !sitekey) return
      if (widgetIdRef.current) return

      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey,
        action,
        theme: "light",
        language: "es",
        callback: (token) => callbacksRef.current.onVerify(token),
        "expired-callback": () => callbacksRef.current.onExpire?.(),
        "error-callback": () => callbacksRef.current.onError?.(),
      })
    }

    if (window.turnstile) {
      mountWidget()
    } else {
      let script = document.getElementById(
        TURNSTILE_SCRIPT_ID
      ) as HTMLScriptElement | null
      if (!script) {
        script = document.createElement("script")
        script.id = TURNSTILE_SCRIPT_ID
        script.src = TURNSTILE_SCRIPT_SRC
        script.async = true
        script.defer = true
        document.head.appendChild(script)
      }
      script.addEventListener("load", mountWidget)
      return () => {
        cancelled = true
        script?.removeEventListener("load", mountWidget)
        if (widgetIdRef.current && window.turnstile) {
          window.turnstile.remove(widgetIdRef.current)
          widgetIdRef.current = null
        }
      }
    }

    return () => {
      cancelled = true
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current)
        widgetIdRef.current = null
      }
    }
  }, [sitekey, action])

  if (!sitekey) {
    return (
      <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 shadow-xs">
        <ShieldCheck className="size-4 text-[#0f766e]" />
        <span>Verificación Cloudflare lista (añade tu sitekey en producción)</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-start gap-1.5">
      <div ref={containerRef} className="min-h-[65px]" />
    </div>
  )
}
