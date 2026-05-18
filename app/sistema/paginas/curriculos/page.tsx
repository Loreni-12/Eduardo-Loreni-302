"use client"

import { useCurriculos } from "@/hooks/useCurriculos"
import CurriculoCard from "@/components/ui/CurriculoCard"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function Lista() {
  const { data } = useCurriculos()
  const [search, setSearch] = useState("")

  const filtered = data.filter(c =>
    c.nome.toLowerCase().includes(search.toLowerCase()) ||
    c.cargo.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <Input
        placeholder="Buscar por nome ou cargo..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((c) => (
          <CurriculoCard key={c.id} curriculo={c} />
        ))}
      </div>
    </div>
  )
}