'use client'

import { useState } from 'react'
import { BarChart3, Download, Filter, TrendingUp, Package, DollarSign, ShoppingCart } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { formatarMoeda } from '@/lib/utils'

const curvaABC = [
    { nome: 'Notebook Dell', vendas: 85000, percentual: 28, classe: 'A' },
    { nome: 'Monitor LG 4K', vendas: 56000, percentual: 18, classe: 'A' },
    { nome: 'Mouse Logitech', vendas: 38000, percentual: 12, classe: 'A' },
    { nome: 'Cadeira Ergonômica', vendas: 29900, percentual: 10, classe: 'B' },
    { nome: 'Teclado Redragon', vendas: 23920, percentual: 8, classe: 'B' },
    { nome: 'Headset HyperX', vendas: 19950, percentual: 7, classe: 'B' },
    { nome: 'Webcam C920', vendas: 13470, percentual: 4, classe: 'C' },
    { nome: 'Camiseta Polo', vendas: 7990, percentual: 3, classe: 'C' },
]

const receitaMensal = [
    { mes: 'Jul', receita: 42000, custos: 28000 },
    { mes: 'Ago', receita: 48000, custos: 31000 },
    { mes: 'Set', receita: 45000, custos: 29000 },
    { mes: 'Out', receita: 55000, custos: 34000 },
    { mes: 'Nov', receita: 62000, custos: 38000 },
    { mes: 'Dez', receita: 78000, custos: 45000 },
]

const giroEstoque = [
    { nome: 'Eletrônicos', giro: 4.2 },
    { nome: 'Vestuário', giro: 2.8 },
    { nome: 'Alimentos', giro: 8.5 },
    { nome: 'Móveis', giro: 1.2 },
]

const COLORS = ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd']

export default function RelatoriosPage() {
    const [periodo, setPeriodo] = useState('mensal')

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
                <div><h1 className="text-2xl font-bold text-[var(--text-primary)]">Relatórios</h1><p className="text-sm text-[var(--text-secondary)] mt-1">Análises e inteligência do negócio</p></div>
                <div className="flex items-center gap-2">
                    <Button variante="secondary" tamanho="sm" icone={<Filter className="w-4 h-4" />}>Filtros</Button>
                    <Button variante="secondary" tamanho="sm" icone={<Download className="w-4 h-4" />}>Exportar PDF</Button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 stagger-children">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-5 text-white">
                    <ShoppingCart className="w-6 h-6 mb-2 opacity-80" />
                    <p className="text-2xl font-bold">1.248</p>
                    <p className="text-sm opacity-80">Vendas no Período</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-5 text-white">
                    <DollarSign className="w-6 h-6 mb-2 opacity-80" />
                    <p className="text-2xl font-bold">{formatarMoeda(330000)}</p>
                    <p className="text-sm opacity-80">Receita Total</p>
                </div>
                <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-5 text-white">
                    <TrendingUp className="w-6 h-6 mb-2 opacity-80" />
                    <p className="text-2xl font-bold">{formatarMoeda(125000)}</p>
                    <p className="text-sm opacity-80">Lucro Bruto</p>
                </div>
                <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl p-5 text-white">
                    <Package className="w-6 h-6 mb-2 opacity-80" />
                    <p className="text-2xl font-bold">37.9%</p>
                    <p className="text-sm opacity-80">Margem Média</p>
                </div>
            </div>

            {/* Revenue vs Cost Chart */}
            <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 animate-fade-in-up">
                <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">Receita vs Custos</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={receitaMensal}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                        <XAxis dataKey="mes" tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                        <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                        <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px' }} formatter={(value) => formatarMoeda(value as number)} />
                        <Line type="monotone" dataKey="receita" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} name="Receita" />
                        <Line type="monotone" dataKey="custos" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} strokeDasharray="5 5" name="Custos" />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* ABC Curve */}
                <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 animate-fade-in-up">
                    <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">Curva ABC</h3>
                    <div className="space-y-3">
                        {curvaABC.map((item) => (
                            <div key={item.nome} className="flex items-center gap-3">
                                <Badge variante={item.classe === 'A' ? 'success' : item.classe === 'B' ? 'warning' : 'neutral'} tamanho="md">{item.classe}</Badge>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-1">
                                        <p className="text-sm font-medium text-[var(--text-primary)] truncate">{item.nome}</p>
                                        <p className="text-sm font-semibold text-[var(--text-primary)]">{formatarMoeda(item.vendas)}</p>
                                    </div>
                                    <div className="w-full bg-[var(--bg-tertiary)] rounded-full h-1.5">
                                        <div className={`h-1.5 rounded-full transition-all duration-500 ${item.classe === 'A' ? 'bg-emerald-500' : item.classe === 'B' ? 'bg-amber-500' : 'bg-gray-400'}`} style={{ width: `${item.percentual * 3}%` }} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Stock Turnover */}
                <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 animate-fade-in-up">
                    <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">Giro de Estoque por Categoria</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={giroEstoque} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                            <XAxis type="number" tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                            <YAxis type="category" dataKey="nome" tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} width={100} />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px' }} />
                            <Bar dataKey="giro" fill="#6366f1" radius={[0, 8, 8, 0]} name="Giro (vezes)" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    )
}
