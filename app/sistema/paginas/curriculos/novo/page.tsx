"use client"

import CurriculoForm from "@/components/ui/CurriculoForm"
import { saveCurriculo } from "@/lib/storage"
import { toast } from "sonner"

export default function Novo() {
  const handleSave = (data: any) => {
    saveCurriculo(data)
    toast.success("Salvo com sucesso!")
  }

  return <CurriculoForm onSubmit={handleSave} />
}