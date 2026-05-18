"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Nav() {
  const path = usePathname()

  const link = (href: string) =>
    `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
      path === href
        ? "bg-blue-100 text-blue-950 shadow-md"
        : "text-blue-50 hover:bg-blue-500 hover:shadow-md"
    }`

  return (
    <nav className="flex gap-2 items-center">
      <Link href="/" className={link("/")}>
        🏠 Home
      </Link>
      <Link href="/sistema/paginas/curriculos" className={link("/sistema/paginas/curriculos")}>
        📋 Currículos
      </Link>
      <Link href="/sistema/paginas/curriculos/novo" className={link("/sistema/paginas/curriculos/novo")}>
        ➕ Novo
      </Link>
    </nav>
  )
}
