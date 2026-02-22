'use client'

import { useEffect, useState } from 'react'
import {
    DollarSign,
    ShoppingCart,
    Package,
    AlertTriangle,
    TrendingUp,
    TrendingDown,
    ArrowUpRight,
    ArrowDownRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
} from 'recharts'
import { formatarMoeda } from '@/lib/utils'

interface DadosDashboard {
    totalVendas: number
    receitaHoje: number
    produtosBaixoEstoque: number
    totalProdutos: number
    varianceVendas: number
    varianceReceita: number
    vendasPorDia: { nome: string; valor: number }[]
    topProdutos: { nome: string; quantidade: number; receita: number }[]
    vendasPorCategoria: { nome: string; valor: number }[]
    vendasRecentes: {
        id: string
        numero: number
        cliente: string
        total: number
        data: string
        status: string
    }[]
}

const CHART_COLORS = ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd', '#818cf8', '#6366f1']

function KPICard({
    titulo,
    valor,
    icone: Icon,
    variacao,
    corIcone,
    bgIcone,
    indice,
}: {
    titulo: string
    valor: string
    icone: React.ComponentType<{ className?: string }>
    variacao?: number
    corIcone: string
    bgIcone: string
    indice: number
}) {
    return (
        <div
            className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
            style={{ animationDelay: `${indice * 100}ms` }}
        >
            <div className="flex items-center justify-between mb-4">
                <div
                    className={cn('w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner', bgIcone)}
                >
                    <Icon className={cn('w-6 h-6', corIcone)} />
                </div>
                {variacao !== undefined && (
                    <div
                        className={cn(
                            'flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider',
                            variacao >= 0
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                                : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        )}
                    >
                        {variacao >= 0 ? (
                            <ArrowUpRight className="w-3 h-3" />
                        ) : (
                            <ArrowDownRight className="w-3 h-3" />
                        )}
                        {Math.abs(variacao)}%
                    </div>
                )}
            </div>
            <div>
                <p className="text-3xl font-extrabold text-[var(--text-primary)] tracking-tight mb-1">
                    {valor}
                </p>
                <p className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-widest">
                    {titulo}
                </p>
            </div>
        </div>
    )
}

export default function DashboardPage() {
    const [dados, setDados] = useState<DadosDashboard | null>(null)
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
        // Dados de demonstração
        const dadosMock: DadosDashboard = {
            totalVendas: 156,
            receitaHoje: 12540.0,
            produtosBaixoEstoque: 8,
            totalProdutos: 342,
            varianceVendas: 12.5,
            varianceReceita: -3.2,
            vendasPorDia: [
                { nome: 'Seg', valor: 4200 },
                { nome: 'Ter', valor: 5800 },
                { nome: 'Qua', valor: 3900 },
                { nome: 'Qui', valor: 7200 },
                { nome: 'Sex', valor: 8100 },
                { nome: 'Sáb', valor: 6500 },
                { nome: 'Dom', valor: 3200 },
            ],
            topProdutos: [
                { nome: 'Produto A', quantidade: 85, receita: 4250 },
                { nome: 'Produto B', quantidade: 72, receita: 3600 },
                { nome: 'Produto C', quantidade: 56, receita: 2800 },
                { nome: 'Produto D', quantidade: 41, receita: 2050 },
                { nome: 'Produto E', quantidade: 33, receita: 1650 },
            ],
            vendasPorCategoria: [
                { nome: 'Eletrônicos', valor: 35 },
                { nome: 'Roupas', valor: 25 },
                { nome: 'Alimentos', valor: 20 },
                { nome: 'Outros', valor: 20 },
            ],
            vendasRecentes: [
                { id: '1', numero: 1001, cliente: 'João Silva', total: 350, data: '2024-01-15T14:30:00', status: 'CONCLUIDA' },
                { id: '2', numero: 1002, cliente: 'Maria Souza', total: 780, data: '2024-01-15T13:45:00', status: 'CONCLUIDA' },
                { id: '3', numero: 1003, cliente: 'Pedro Santos', total: 120, data: '2024-01-15T12:20:00', status: 'PENDENTE' },
                { id: '4', numero: 1004, cliente: 'Ana Lima', total: 450, data: '2024-01-15T11:10:00', status: 'CONCLUIDA' },
                { id: '5', numero: 1005, cliente: 'Carlos Ferreira', total: 920, data: '2024-01-15T10:00:00', status: 'CANCELADA' },
            ],
        }

        setTimeout(() => {
            setDados(dadosMock)
            setCarregando(false)
        }, 600)
    }, [])

    if (carregando || !dados) {
        return (
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-5">
                            <div className="animate-shimmer h-10 w-10 rounded-xl mb-3" />
                            <div className="animate-shimmer h-8 w-24 rounded-lg mb-2" />
                            <div className="animate-shimmer h-4 w-20 rounded-lg" />
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Page Title */}
            <div className="animate-fade-in">
                <h1 className="text-2xl font-bold text-[var(--text-primary)]">Dashboard</h1>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                    Visão geral do seu negócio
                </p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard
                    titulo="Vendas Hoje"
                    valor={String(dados.totalVendas)}
                    icone={ShoppingCart}
                    variacao={dados.varianceVendas}
                    corIcone="text-indigo-600 dark:text-indigo-400"
                    bgIcone="bg-indigo-50 dark:bg-indigo-900/20"
                    indice={0}
                />
                <KPICard
                    titulo="Receita Mensal"
                    valor={formatarMoeda(dados.receitaHoje)}
                    icone={DollarSign}
                    variacao={dados.varianceReceita}
                    corIcone="text-emerald-600 dark:text-emerald-400"
                    bgIcone="bg-emerald-50 dark:bg-emerald-900/20"
                    indice={1}
                />
                <KPICard
                    titulo="Baixo Estoque"
                    valor={String(dados.produtosBaixoEstoque)}
                    icone={AlertTriangle}
                    corIcone="text-amber-600 dark:text-amber-400"
                    bgIcone="bg-amber-50 dark:bg-amber-900/20"
                    indice={2}
                />
                <KPICard
                    titulo="Total Produtos"
                    valor={String(dados.totalProdutos)}
                    icone={Package}
                    corIcone="text-purple-600 dark:text-purple-400"
                    bgIcone="bg-purple-50 dark:bg-purple-900/20"
                    indice={3}
                />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-base font-semibold text-[var(--text-primary)]">
                                Receita Semanal
                            </h3>
                            <p className="text-sm text-[var(--text-secondary)]">
                                Últimos 7 dias
                            </p>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-emerald-600 bg-emerald-50 dark:bg-emerald-950 dark:text-emerald-400 px-2.5 py-1 rounded-lg font-medium">
                            <TrendingUp className="w-4 h-4" />
                            +12.5%
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={dados.vendasPorDia}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                            <XAxis dataKey="nome" tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                            <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'var(--bg-card)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: '12px',
                                    boxShadow: 'var(--shadow-lg)',
                                }}
                                labelStyle={{ color: 'var(--text-primary)' }}
                                formatter={(value) => [formatarMoeda(value as number), 'Receita']}
                            />
                            <Bar dataKey="valor" fill="#6366f1" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Category Pie Chart */}
                <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                    <h3 className="text-base font-semibold text-[var(--text-primary)] mb-6">
                        Vendas por Categoria
                    </h3>
                    <ResponsiveContainer width="100%" height={220}>
                        <PieChart>
                            <Pie
                                data={dados.vendasPorCategoria}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={90}
                                dataKey="valor"
                                paddingAngle={4}
                            >
                                {dados.vendasPorCategoria.map((_, i) => (
                                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                        {dados.vendasPorCategoria.map((cat, i) => (
                            <div key={cat.nome} className="flex items-center gap-2">
                                <div
                                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }}
                                />
                                <span className="text-xs text-[var(--text-secondary)] truncate">
                                    {cat.nome} ({cat.valor}%)
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top Products */}
                <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                    <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">
                        Produtos Mais Vendidos
                    </h3>
                    <div className="space-y-3">
                        {dados.topProdutos.map((produto, i) => (
                            <div
                                key={produto.nome}
                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--bg-hover)] transition-colors"
                            >
                                <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-sm font-bold text-indigo-600">
                                    {i + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                                        {produto.nome}
                                    </p>
                                    <p className="text-xs text-[var(--text-tertiary)]">
                                        {produto.quantidade} vendidos
                                    </p>
                                </div>
                                <p className="text-sm font-semibold text-[var(--text-primary)]">
                                    {formatarMoeda(produto.receita)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Sales */}
                <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 shadow-sm animate-fade-in-up" style={{ animationDelay: '500ms' }}>
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-[var(--text-primary)]">
                            Vendas Recentes
                        </h3>
                        <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors uppercase tracking-wider">
                            Ver todas
                        </button>
                    </div>
                    <div className="space-y-4">
                        {dados.vendasRecentes.map((venda) => (
                            <div
                                key={venda.id}
                                className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--bg-secondary)]/30 border border-transparent hover:border-[var(--border-color)] hover:bg-[var(--bg-hover)] transition-all group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-[var(--bg-tertiary)] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                    <ShoppingCart className="w-5 h-5 text-[var(--text-secondary)]" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-[var(--text-primary)] truncate">
                                        #{venda.numero} — {venda.cliente}
                                    </p>
                                    <p className="text-xs font-medium text-[var(--text-tertiary)] mt-0.5">
                                        {new Date(venda.data).toLocaleDateString('pt-BR')} às {new Date(venda.data).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-[var(--text-primary)]">
                                        {formatarMoeda(venda.total)}
                                    </p>
                                    <span
                                        className={cn(
                                            'inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter',
                                            venda.status === 'CONCLUIDA'
                                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400'
                                                : venda.status === 'PENDENTE'
                                                    ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400'
                                                    : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'
                                        )}
                                    >
                                        {venda.status === 'CONCLUIDA' ? 'Concluída' : venda.status === 'PENDENTE' ? 'Pendente' : 'Cancelada'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
