import "./globals.css"
import Header from "@/components/ui/Header"
import Footer from "@/components/ui/Footer"
import { Toaster } from "sonner"

export default function RootLayout({ children }: any) {
  return (
    <html lang="pt-br">
      <body className="bg-gradient-to-b from-blue-50 via-blue-25 to-blue-100 text-blue-950 min-h-screen flex flex-col">
        <Header />

        <main className="max-w-5xl mx-auto px-4 py-8 flex-grow">
          {children}
        </main>

        <Footer />
        <Toaster richColors position="top-right" />
      </body>
    </html>
  )
}