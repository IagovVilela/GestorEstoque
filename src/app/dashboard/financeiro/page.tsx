'use client'

import { useState } from 'react'
import {
    DollarSign,
    TrendingUp,
    TrendingDown,
    ArrowUpRight,
    ArrowDownRight,
    Plus,
    Search,
    Filter,
    Calendar,
    CheckCircle,
    Clock,
    AlertCircle,
} from 'lucide-react'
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
} from 'recharts'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import { formatarMoeda, formatarData } from '@/lib/utils'

const fluxoCaixaMock = [
    { mes: 'Jan', entradas: 45000, saidas: 32000 },
    { mes: 'Fev', entradas: 52000, saidas: 35000 },
    { mes: 'Mar', entradas: 48000, saidas: 38000 },
    { mes: 'Abr', entradas: 61000, saidas: 41000 },
    { mes: 'Mai', entradas: 55000, saidas: 37000 },
    { mes: 'Jun', entradas: 67000, saidas: 43000 },
]

const contasMock = [
    { id: '1', descricao: 'Aluguel escritório', tipo: 'pagar', valor: 3500, vencimento: '2024-01-25', status: 'PENDENTE', fornecedor: 'Imobiliária Central' },
    { id: '2', descricao: 'Venda #1001', tipo: 'receber', valor: 2800, vencimento: '2024-01-20', status: 'PAGA', cliente: 'João Silva' },
    { id: '3', descricao: 'Fornecedor materiais', tipo: 'pagar', valor: 12400, vencimento: '2024-01-15', status: 'VENCIDA', fornecedor: 'Distribuidora ABC' },
    { id: '4', descricao: 'Venda #1005', tipo: 'receber', valor: 5200, vencimento: '2024-01-30', status: 'PENDENTE', cliente: 'Maria Souza' },
    { id: '5', descricao: 'Internet', tipo: 'pagar', valor: 350, vencimento: '2024-01-10', status: 'PAGA', fornecedor: 'Telecom SA' },
    { id: '6', descricao: 'Energia elétrica', tipo: 'pagar', valor: 890, vencimento: '2024-01-22', status: 'PENDENTE', fornecedor: 'CEMIG' },
]

const statusConfig = {
    PENDENTE: { label: 'Pendente', variante: 'warning' as const, icone: Clock },
    PAGA: { label: 'Paga', variante: 'success' as const, icone: CheckCircle },
    VENCIDA: { label: 'Vencida', variante: 'danger' as const, icone: AlertCircle },
    PARCIAL: { label: 'Parcial', variante: 'info' as const, icone: Clock },
    CANCELADA: { label: 'Cancelada', variante: 'neutral' as const, icone: AlertCircle },
}

export default function FinanceiroPage() {
    const [abaAtiva, setAbaAtiva] = useState<'fluxo' | 'pagar' | 'receber'>('fluxo')
    const [busca, setBusca] = useState('')
    const [modalNovo, setModalNovo] = useState(false)

    const contasFiltradas = contasMock.filter((c) => {
        if (abaAtiva === 'pagar') return c.tipo === 'pagar'
        if (abaAtiva === 'receber') return c.tipo === 'receber'
        return true
    }).filter(c => c.descricao.toLowerCase().includes(busca.toLowerCase()))

    const totalPagar = contasMock.filter(c => c.tipo === 'pagar' && c.status !== 'PAGA').reduce((a, c) => a + c.valor, 0)
    const totalReceber = contasMock.filter(c => c.tipo === 'receber' && c.status !== 'PAGA').reduce((a, c) => a + c.valor, 0)
    const saldo = totalReceber - totalPagar

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--text-primary)]">Financeiro</h1>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">Controle de contas a pagar e receber</p>
                </div>
                <Button onClick={() => setModalNovo(true)} icone={<Plus className="w-4 h-4" />} tamanho="sm">
                    Nova Conta
                </Button>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 stagger-children">
                <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-5">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950 flex items-center justify-center">
                            <TrendingDown className="w-5 h-5 text-red-600" />
                        </div>
                        <span className="text-sm text-[var(--text-secondary)]">A Pagar</span>
                    </div>
                    <p className="text-2xl font-bold text-red-600">{formatarMoeda(totalPagar)}</p>
                </div>
                <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-5">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 flex items-center justify-center">
                            <TrendingUp className="w-5 h-5 text-emerald-600" />
                        </div>
                        <span className="text-sm text-[var(--text-secondary)]">A Receber</span>
                    </div>
                    <p className="text-2xl font-bold text-emerald-600">{formatarMoeda(totalReceber)}</p>
                </div>
                <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-5">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center">
                            <DollarSign className="w-5 h-5 text-indigo-600" />
                        </div>
                        <span className="text-sm text-[var(--text-secondary)]">Saldo Projetado</span>
                    </div>
                    <p className={`text-2xl font-bold ${saldo >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>{formatarMoeda(saldo)}</p>
                </div>
            </div>

            {/* Cash Flow Chart */}
            <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 animate-fade-in-up">
                <h3 className="text-base font-semibold text-[var(--text-primary)] mb-4">Fluxo de Caixa</h3>
                <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={fluxoCaixaMock}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                        <XAxis dataKey="mes" tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                        <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                        <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px' }} formatter={(value) => formatarMoeda(value as number)} />
                        <Bar dataKey="entradas" fill="#10b981" radius={[4, 4, 0, 0]} name="Entradas" />
                        <Bar dataKey="saidas" fill="#ef4444" radius={[4, 4, 0, 0]} name="Saídas" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 bg-[var(--bg-tertiary)] rounded-xl p-1 w-fit">
                {[
                    { id: 'fluxo' as const, label: 'Todas' },
                    { id: 'pagar' as const, label: '📤 A Pagar' },
                    { id: 'receber' as const, label: '📥 A Receber' },
                ].map((aba) => (
                    <button key={aba.id} onClick={() => setAbaAtiva(aba.id)} className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${abaAtiva === aba.id ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>{aba.label}</button>
                ))}
            </div>

            <div className="flex gap-3">
                <div className="flex-1"><Input placeholder="Buscar contas..." value={busca} onChange={(e) => setBusca(e.target.value)} icone={<Search className="w-4 h-4" />} /></div>
                <Button variante="secondary" icone={<Filter className="w-4 h-4" />}>Filtros</Button>
            </div>

            {/* Accounts Table */}
            <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] overflow-hidden animate-fade-in-up">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead><tr className="border-b border-[var(--border-color)]">
                            <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase">Descrição</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase hidden sm:table-cell">Tipo</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase">Valor</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase hidden md:table-cell">Vencimento</th>
                            <th className="text-center px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase">Status</th>
                        </tr></thead>
                        <tbody>
                            {contasFiltradas.map((conta) => {
                                const config = statusConfig[conta.status as keyof typeof statusConfig]
                                return (
                                    <tr key={conta.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-hover)] transition-colors">
                                        <td className="px-4 py-3">
                                            <p className="text-sm font-medium text-[var(--text-primary)]">{conta.descricao}</p>
                                            <p className="text-xs text-[var(--text-tertiary)]">{conta.fornecedor || conta.cliente}</p>
                                        </td>
                                        <td className="px-4 py-3 hidden sm:table-cell">
                                            <Badge variante={conta.tipo === 'pagar' ? 'danger' : 'success'}>{conta.tipo === 'pagar' ? 'Pagar' : 'Receber'}</Badge>
                                        </td>
                                        <td className="px-4 py-3 text-right"><span className={`text-sm font-bold ${conta.tipo === 'pagar' ? 'text-red-600' : 'text-emerald-600'}`}>{formatarMoeda(conta.valor)}</span></td>
                                        <td className="px-4 py-3 hidden md:table-cell"><span className="text-sm text-[var(--text-secondary)]">{formatarData(conta.vencimento)}</span></td>
                                        <td className="px-4 py-3 text-center"><Badge variante={config.variante}>{config.label}</Badge></td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* New Account Modal */}
            <Modal aberto={modalNovo} onFechar={() => setModalNovo(false)} titulo="Nova Conta">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalNovo(false) }}>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="col-span-2"><Input label="Descrição" placeholder="Ex: Aluguel" required /></div>
                        <Input label="Valor" type="number" placeholder="0,00" required />
                        <Input label="Vencimento" type="date" required />
                    </div>
                    <div className="flex justify-end gap-2 pt-4 border-t border-[var(--border-color)]">
                        <Button variante="secondary" type="button" onClick={() => setModalNovo(false)}>Cancelar</Button>
                        <Button type="submit">Criar</Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}
