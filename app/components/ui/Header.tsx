"use client"

import Nav from "./Nav"

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 shadow-lg">
      <div className="max-w-5xl mx-auto flex justify-between items-center px-4 py-6">
        <h1 className="font-bold text-2xl text-white drop-shadow-md">📄 Meus Currículos</h1>
        <Nav />
      </div>
    </header>
  )
}
