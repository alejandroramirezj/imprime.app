import { useEffect, useRef } from "react"
import * as maplibregl from "maplibre-gl"
import maplibreWorkerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url"
import "maplibre-gl/dist/maplibre-gl.css"

maplibregl.setWorkerUrl(maplibreWorkerUrl)

export interface StoreLocation {
  id: string
  slug: string
  name: string
  address: string
  city: string
  lat: number
  lng: number
  hoursToday: string
  isOpenNow: boolean
  nextOpenText?: string
  acceptsInStorePayment: boolean
}

interface LocationsMapProps {
  stores: StoreLocation[]
  selectedId: string | null
  onSelect: (id: string) => void
  userCoords: [number, number] | null
}

const BRIGHT_STYLE = "https://tiles.openfreemap.org/styles/bright"

export function LocationsMap({
  stores,
  selectedId,
  onSelect,
  userCoords,
}: LocationsMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const markersRef = useRef<Map<string, maplibregl.Marker>>(new Map())
  const userMarkerRef = useRef<maplibregl.Marker | null>(null)
  const hasInteractedRef = useRef(false)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const initial = stores[0]
    const center: [number, number] = initial
      ? [initial.lng, initial.lat]
      : [-16.2978, 28.4765]

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: BRIGHT_STYLE,
      center,
      zoom: 15,
      attributionControl: false,
    })

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right")
    map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right")

    mapRef.current = map

    return () => {
      markersRef.current.forEach((m) => m.remove())
      markersRef.current.clear()
      userMarkerRef.current?.remove()
      map.remove()
      mapRef.current = null
    }
  }, [])

  // Sync store markers & fit bounds when stores list updates
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    markersRef.current.forEach((m) => m.remove())
    markersRef.current.clear()

    stores.forEach((store) => {
      const isSelected = store.id === selectedId
      const el = document.createElement("button")
      el.type = "button"
      el.setAttribute("aria-label", `Ver ${store.name}`)
      el.className =
        "group relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold shadow-md transition-transform cursor-pointer border-2"
      el.style.backgroundColor = isSelected ? "#053b34" : "#ffffff"
      el.style.color = isSelected ? "#ffffff" : "#053b34"
      el.style.borderColor = isSelected ? "#2ee6a6" : "#053b34"
      el.style.transform = isSelected ? "scale(1.08)" : "scale(1)"
      el.innerHTML = `
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 9V4h12v5"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>
        </svg>
        <span>${store.name}</span>
      `
      el.addEventListener("click", () => onSelect(store.id))

      const marker = new maplibregl.Marker({ element: el, anchor: "center" })
        .setLngLat([store.lng, store.lat])
        .addTo(map)

      markersRef.current.set(store.id, marker)
    })

    if (!hasInteractedRef.current && stores.length > 0) {
      if (stores.length === 1) {
        map.jumpTo({ center: [stores[0].lng, stores[0].lat], zoom: 15.2 })
      } else {
        const bounds = new maplibregl.LngLatBounds()
        stores.forEach((s) => bounds.extend([s.lng, s.lat]))
        map.fitBounds(bounds, { padding: 72, maxZoom: 14.5, duration: 0 })
      }
    }
  }, [stores, selectedId, onSelect])

  // Fly to selected store on user interaction
  useEffect(() => {
    const map = mapRef.current
    if (!map || !selectedId) return
    if (!hasInteractedRef.current) {
      hasInteractedRef.current = true
      return
    }
    const store = stores.find((s) => s.id === selectedId)
    if (!store) return
    map.flyTo({
      center: [store.lng, store.lat],
      zoom: 15.2,
      duration: 650,
    })
  }, [selectedId, stores])

  // Show user location dot when requested
  useEffect(() => {
    const map = mapRef.current
    if (!map || !userCoords) return

    userMarkerRef.current?.remove()
    const dot = document.createElement("div")
    dot.className = "size-4 rounded-full bg-sky-500 border-2 border-white shadow-md"
    userMarkerRef.current = new maplibregl.Marker({ element: dot })
      .setLngLat(userCoords)
      .addTo(map)

    map.flyTo({ center: userCoords, zoom: 14, duration: 750 })
  }, [userCoords])

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#f3f6f8]">
      <div ref={containerRef} className="h-full w-full" />
    </div>
  )
}
