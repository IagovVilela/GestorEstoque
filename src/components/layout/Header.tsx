'use client'

import { Menu, Search, Bell, Moon, Sun, User, LogOut } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface HeaderProps {
    onAbrirMenu: () => void
    recolhido: boolean
}

export default function Header({ onAbrirMenu, recolhido }: HeaderProps) {
    const { theme, toggleTheme } = useTheme()
    const [menuUsuarioAberto, setMenuUsuarioAberto] = useState(false)
    const menuRef = useRef<HTMLDivElement>(null)
    const router = useRouter()

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setMenuUsuarioAberto(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' })
        router.push('/login')
    }

    return (
        <header
            className={cn(
                'fixed top-0 right-0 z-20 h-16 bg-[var(--bg-primary)]/80 backdrop-blur-md border-b border-[var(--border-color)] shadow-sm',
                'flex items-center justify-between px-4 lg:px-8 transition-all duration-300',
                recolhido ? 'lg:left-[72px]' : 'lg:left-64',
                'left-0'
            )}
        >
            {/* Left side */}
            <div className="flex items-center gap-3">
                <button
                    onClick={onAbrirMenu}
                    className="lg:hidden p-2 rounded-xl hover:bg-[var(--bg-hover)] transition-colors"
                >
                    <Menu className="w-5 h-5 text-[var(--text-secondary)]" />
                </button>

                {/* Search */}
                <div className="hidden md:flex items-center gap-2 bg-[var(--bg-tertiary)]/50 border border-[var(--border-color)] rounded-xl px-3 py-1.5 w-80 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 transition-all">
                    <Search className="w-4 h-4 text-[var(--text-tertiary)]" />
                    <input
                        type="text"
                        placeholder="Buscar produtos, clientes..."
                        className="bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none w-full"
                    />
                    <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-tertiary)] bg-[var(--bg-card)] rounded border border-[var(--border-color)]">
                        ⌘K
                    </kbd>
                </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-1">
                {/* Theme toggle */}
                <button
                    onClick={toggleTheme}
                    className="p-2.5 rounded-xl hover:bg-[var(--bg-hover)] transition-all duration-200 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    title={theme === 'light' ? 'Modo escuro' : 'Modo claro'}
                >
                    {theme === 'light' ? (
                        <Moon className="w-5 h-5" />
                    ) : (
                        <Sun className="w-5 h-5" />
                    )}
                </button>

                {/* Notifications */}
                <button className="relative p-2.5 rounded-xl hover:bg-[var(--bg-hover)] transition-all duration-200 text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-[var(--bg-primary)]" />
                </button>

                {/* User menu */}
                <div ref={menuRef} className="relative ml-1">
                    <button
                        onClick={() => setMenuUsuarioAberto(!menuUsuarioAberto)}
                        className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-[var(--bg-hover)] transition-all duration-200"
                    >
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                            <User className="w-4 h-4 text-white" />
                        </div>
                    </button>

                    {menuUsuarioAberto && (
                        <div className="absolute right-0 top-12 w-56 bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-xl animate-scale-in overflow-hidden">
                            <div className="p-3 border-b border-[var(--border-color)]">
                                <p className="text-sm font-medium text-[var(--text-primary)]">
                                    Administrador
                                </p>
                                <p className="text-xs text-[var(--text-tertiary)]">
                                    admin@gestaopro.com
                                </p>
                            </div>
                            <div className="p-1">
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950 rounded-lg transition-colors"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Sair
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    )
}
