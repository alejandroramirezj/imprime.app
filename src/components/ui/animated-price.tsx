import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface AnimatedPriceProps {
  value: number
  className?: string
  suffix?: string
}

export function AnimatedPrice({
  value,
  className,
  suffix = " €",
}: AnimatedPriceProps) {
  const [displayValue, setDisplayValue] = useState(value)
  const [pulsing, setPulsing] = useState(false)
  const prevRef = useRef(value)

  useEffect(() => {
    const start = prevRef.current
    const end = value
    if (Math.abs(end - start) < 0.001) return

    prevRef.current = end
    setPulsing(true)

    const duration = 280
    const startTime = performance.now()
    let rafId = 0

    function tick(now: number) {
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplayValue(start + (end - start) * eased)
      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setDisplayValue(end)
      }
    }

    rafId = requestAnimationFrame(tick)
    const timeoutId = window.setTimeout(() => setPulsing(false), 320)

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(timeoutId)
    }
  }, [value])

  return (
    <span
      className={cn(
        "inline-block font-sans tabular-nums tracking-tight transition-transform duration-200",
        pulsing && "scale-105 text-[#0f766e]",
        className
      )}
    >
      {displayValue.toFixed(2).replace(".", ",")}
      {suffix}
    </span>
  )
}
