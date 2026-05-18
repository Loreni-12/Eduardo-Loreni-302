import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"

export default function CurriculoCard({ curriculo }: any) {
  return (
    <Link href={`/sistema/paginas/curriculos/${curriculo.id}`}>
      <Card className="hover:shadow-xl hover:border-blue-400 transition-all duration-200 cursor-pointer border-blue-200 bg-white">
        <CardContent className="p-6">
          <h2 className="font-bold text-lg text-blue-950">{curriculo.nome}</h2>
          <p className="text-sm text-blue-600 font-medium mt-1">{curriculo.cargo}</p>
          <p className="text-sm text-blue-700 mt-3 line-clamp-2">
            {curriculo.resumo}
          </p>
          <div className="mt-4 pt-4 border-t border-blue-100">
            <span className="text-xs font-medium text-blue-500 hover:text-blue-700">Ver mais →</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
