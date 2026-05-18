import Link from "next/link"

export default function Home() {
  return (
    <div className="space-y-8 text-center">
      <h1 className="text-4xl font-bold">Bem-vindo ao Sistema de Currículos</h1>
      <p className="text-xl text-gray-600">
        Organize, crie e gerencie seus currículos de forma simples e eficiente.
      </p>
      
      <div className="flex gap-4 justify-center">
        <Link href="/sistema/paginas/curriculos" className="bg-blue-600 text-white px-6 py-3 rounded font-medium hover:bg-blue-700">
          Ver Currículos
        </Link>
        <Link href="/sistema/paginas/curriculos/novo" className="bg-green-600 text-white px-6 py-3 rounded font-medium hover:bg-green-700">
          Criar Novo
        </Link>
      </div>
    </div>
  )
}
