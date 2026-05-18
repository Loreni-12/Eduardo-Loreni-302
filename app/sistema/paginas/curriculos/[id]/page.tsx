"use client"

import { useParams } from "next/navigation"
import { getCurriculos } from "@/lib/storage"
import { Card, CardContent } from "@/components/ui/card"

export default function Detalhes() {
  const { id } = useParams()
  const data = getCurriculos().find((c: any) => c.id == id)

  if (!data) return <p>Não encontrado</p>

  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <h1 className="text-2xl font-bold">{data.nome}</h1>

        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Cargo:</strong> {data.cargo}</p>

        <h2 className="font-semibold">Experiências</h2>

        {data.experiencias?.map((exp: any, i: number) => (
          <div key={i}>
            {exp.empresa} - {exp.cargo}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}