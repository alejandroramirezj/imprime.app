import { cn } from "@/lib/utils"

interface BrandLogoProps {
  size?: "sm" | "md"
  className?: string
}

export function BrandLogo({ size = "md", className }: BrandLogoProps) {
  const iconSize = size === "sm" ? "size-5" : "size-7"
  const textSize = size === "sm" ? "text-sm" : "text-xl"

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-bold tracking-[-0.03em] text-[#053B34]",
        textSize,
        className
      )}
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={cn("shrink-0", iconSize)}
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="8" fill="#053B34" />
        <circle cx="16.5" cy="9.2" r="3.1" fill="#2EE6A6" />
        <path d="M13.3 15.8L19.7 12.6V23.2L13.3 26.4V15.8Z" fill="#2EE6A6" />
      </svg>
      <span>
        imprime<span className="text-[#2EE6A6]">.</span>app
      </span>
    </span>
  )
}
