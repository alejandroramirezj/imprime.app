import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { CadenasBento } from "@/components/cadenas/CadenasBento"
import { CadenasFlowAndContact } from "@/components/cadenas/CadenasFlowAndContact"
import { CadenasHero } from "@/components/cadenas/CadenasHero"

export function CadenasPage() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <main>
        <CadenasHero />
        <CadenasBento />
        <CadenasFlowAndContact />
      </main>
      <Footer />
    </div>
  )
}
