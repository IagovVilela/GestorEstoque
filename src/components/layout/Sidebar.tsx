'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    LayoutDashboard,
    Package,
    Warehouse,
    ShoppingCart,
    DollarSign,
    Users,
    Truck,
    BarChart3,
    Shield,
    Settings,
    ChevronLeft,
    FileSearch,
    X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface SidebarProps {
    aberto: boolean
    onFechar: () => void
    recolhido: boolean
    onRecolher: () => void
}

const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icone: LayoutDashboard },
    { href: '/dashboard/produtos', label: 'Produtos', icone: Package },
    { href: '/dashboard/estoque', label: 'Estoque', icone: Warehouse },
    { href: '/dashboard/vendas', label: 'Vendas', icone: ShoppingCart },
    { href: '/dashboard/financeiro', label: 'Financeiro', icone: DollarSign },
    { href: '/dashboard/clientes', label: 'Clientes', icone: Users },
    { href: '/dashboard/fornecedores', label: 'Fornecedores', icone: Truck },
    { href: '/dashboard/relatorios', label: 'Relatórios', icone: BarChart3 },
    { href: '/dashboard/usuarios', label: 'Usuários', icone: Shield },
    { href: '/dashboard/auditoria', label: 'Auditoria', icone: FileSearch },
    { href: '/dashboard/configuracoes', label: 'Configurações', icone: Settings },
]

export default function Sidebar({ aberto, onFechar, recolhido, onRecolher }: SidebarProps) {
    const pathname = usePathname()

    return (
        <>
            {/* Overlay mobile */}
            {aberto && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
                    onClick={onFechar}
                />
            )}

            {/* Sidebar */}
            <aside
                className={cn(
                    'fixed top-0 left-0 z-50 h-full bg-[var(--bg-sidebar)] border-r border-[var(--border-color)]',
                    'flex flex-col transition-all duration-300 ease-in-out shadow-lg',
                    'lg:z-30',
                    // Mobile
                    aberto ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
                    // Desktop recolhido
                    recolhido ? 'lg:w-[72px]' : 'lg:w-64',
                    // Width mobile
                    'w-64'
                )}
            >
                {/* Logo */}
                <div className="h-16 flex items-center px-5 border-b border-[var(--border-color)] gap-3 bg-[var(--bg-sidebar)]">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Package className="w-5 h-5 text-white" />
                    </div>
                    {!recolhido && (
                        <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent truncate tracking-tight">
                            GestãoPro
                        </span>
                    )}
                    {/* Close mobile */}
                    <button
                        onClick={onFechar}
                        className="lg:hidden ml-auto p-1.5 rounded-lg hover:bg-[var(--bg-hover)] transition-colors"
                    >
                        <X className="w-5 h-5 text-[var(--text-secondary)]" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-4 px-3">
                    <ul className="space-y-1">
                        {menuItems.map((item) => {
                            const isActive =
                                pathname === item.href ||
                                (item.href !== '/dashboard' && pathname.startsWith(item.href))
                            const Icon = item.icone

                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        onClick={onFechar}
                                        className={cn(
                                            'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                                            isActive
                                                ? 'bg-indigo-50 text-indigo-700 shadow-sm dark:bg-indigo-950 dark:text-indigo-300'
                                                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]',
                                            recolhido && 'justify-center px-2'
                                        )}
                                        title={recolhido ? item.label : undefined}
                                    >
                                        <Icon
                                            className={cn(
                                                'w-5 h-5 flex-shrink-0',
                                                isActive ? 'text-indigo-600 dark:text-indigo-400' : ''
                                            )}
                                        />
                                        {!recolhido && <span className="truncate">{item.label}</span>}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </nav>

                {/* Collapse toggle - desktop only */}
                <div className="hidden lg:flex items-center justify-center p-3 border-t border-[var(--border-color)]">
                    <button
                        onClick={onRecolher}
                        className="p-2 rounded-xl hover:bg-[var(--bg-hover)] transition-all duration-200 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                        title={recolhido ? 'Expandir menu' : 'Recolher menu'}
                    >
                        <ChevronLeft
                            className={cn(
                                'w-5 h-5 transition-transform duration-300',
                                recolhido && 'rotate-180'
                            )}
                        />
                    </button>
                </div>
            </aside>
        </>
    )
}
