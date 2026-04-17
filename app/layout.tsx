import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dashboard RTT — Cmax Air',
  description: 'Análisis comparativo del mercado Rooftop Tents en USA — 6 competidores clave, inflables, mercado y estrategias de lanzamiento',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
