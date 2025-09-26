import type { Metadata } from "next"
import "./globals.css"
import Navbar from "@/components/Navbar"   // ✅ Import Navbar

export const metadata: Metadata = {
  title: "GPS Project",
  description: "Learn about GPS technology, how it works, and its applications.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* ✅ Navbar will show on every page */}
        
        <main className="container mx-auto px-4 py-8">{children}</main>
        <Navbar />
      </body>
    </html>
  )
}
