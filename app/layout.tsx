import "./globals.css"
import Navbar from "../components/Navbar"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "E-Commerce App",
  description: "Built with Next.js",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}