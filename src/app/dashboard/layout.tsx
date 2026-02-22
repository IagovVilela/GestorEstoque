'use client'

import { useState, useEffect } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import Header from '@/components/layout/Header'
import ToastContainer from '@/components/ui/ToastContainer'
import { ThemeProvider } from '@/hooks/useTheme'
import { ToastProvider } from '@/hooks/useToast'
import { cn } from '@/lib/utils'

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const [sidebarAberto, setSidebarAberto] = useState(false)
    const [sidebarRecolhido, setSidebarRecolhido] = useState(false)

    useEffect(() => {
        const saved = localStorage.getItem('sidebar-recolhido')
        if (saved === 'true') setSidebarRecolhido(true)
    }, [])

    const toggleRecolher = () => {
        const novo = !sidebarRecolhido
        setSidebarRecolhido(novo)
        localStorage.setItem('sidebar-recolhido', String(novo))
    }

    return (
        <ThemeProvider>
            <ToastProvider>
                <div className="min-h-screen bg-[var(--bg-secondary)]">
                    <Sidebar
                        aberto={sidebarAberto}
                        onFechar={() => setSidebarAberto(false)}
                        recolhido={sidebarRecolhido}
                        onRecolher={toggleRecolher}
                    />
                    <Header
                        onAbrirMenu={() => setSidebarAberto(true)}
                        recolhido={sidebarRecolhido}
                    />
                    <main
                        className={cn(
                            'min-h-screen transition-all duration-300 relative',
                            sidebarRecolhido ? 'lg:pl-[72px]' : 'lg:pl-64'
                        )}
                    >
                        {/* Espaçador superior aditivo (Header: 4rem + Safe Area + Respiro: 1.5rem) */}
                        <div
                            className="w-full"
                            style={{ height: 'calc(4rem + var(--safe-top) + 1.5rem)' }}
                        />

                        <div className="px-4 lg:px-8 pb-10 max-w-[1600px] mx-auto relative z-10">
                            {children}
                        </div>

                        {/* Espaçador inferior para Safe Areas */}
                        <div style={{ height: 'var(--safe-bottom)' }} />
                    </main>
                    <ToastContainer />
                </div>
            </ToastProvider>
        </ThemeProvider>
    )
}
