import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GestãoPro — Sistema de Controle de Estoque e Vendas',
  description:
    'Sistema completo de gestão de estoque, vendas, financeiro e muito mais. Modular, escalável e adaptável a qualquer tipo de empresa.',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head />
      <body>{children}</body>
    </html>
  )
}
