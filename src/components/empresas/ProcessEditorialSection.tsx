export function ProcessEditorialSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-xl text-center space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#0f766e]">
          Cómo funciona
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Así de simple
        </h2>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2 sm:p-4 shadow-xs">
        <img
          src="/images/proceso-personas.jpg"
          alt="Flujo en 3 pasos: 01 El cliente pide desde el barrio, 02 Te llega listo al PC, 03 Recoge y cobra sin colas"
          className="mx-auto w-full max-w-4xl rounded-xl object-contain"
        />
      </div>
    </section>
  )
}
