import { createContext, useContext, useState, type ReactNode } from "react"

export interface PendingUpload {
  file: File
  pages: number | null
}

interface PendingFilesContextValue {
  pendingUpload: PendingUpload | null
  setPendingUpload: (item: PendingUpload | null) => void
}

const PendingFilesContext = createContext<PendingFilesContextValue | null>(null)

export function PendingFilesProvider({ children }: { children: ReactNode }) {
  const [pendingUpload, setPendingUpload] = useState<PendingUpload | null>(null)

  return (
    <PendingFilesContext.Provider value={{ pendingUpload, setPendingUpload }}>
      {children}
    </PendingFilesContext.Provider>
  )
}

export function usePendingFiles() {
  const ctx = useContext(PendingFilesContext)
  if (!ctx) {
    throw new Error("usePendingFiles must be used within PendingFilesProvider")
  }
  return ctx
}
