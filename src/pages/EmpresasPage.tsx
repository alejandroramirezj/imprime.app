import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { EmpresasBento } from "@/components/empresas/EmpresasBento"
import { EmpresasFaqAndCta } from "@/components/empresas/EmpresasFaqAndCta"
import { EmpresasHero } from "@/components/empresas/EmpresasHero"
import { ProcessEditorialSection } from "@/components/empresas/ProcessEditorialSection"

export function EmpresasPage() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <main>
        <EmpresasHero />
        <EmpresasBento />
        <ProcessEditorialSection />
        <EmpresasFaqAndCta />
      </main>
      <Footer />
    </div>
  )
}
