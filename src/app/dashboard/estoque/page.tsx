'use client'

import { useState } from 'react'
import {
    Warehouse,
    ArrowUpCircle,
    ArrowDownCircle,
    ArrowLeftRight,
    Search,
    Filter,
    AlertTriangle,
    Clock,
    TrendingUp,
    TrendingDown,
    Package,
    Eye,
} from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import { formatarMoeda, formatarDataHora } from '@/lib/utils'

type TipoMov = 'ENTRADA' | 'SAIDA' | 'VENDA' | 'AJUSTE_POSITIVO' | 'AJUSTE_NEGATIVO' | 'TRANSFERENCIA_ENTRADA' | 'TRANSFERENCIA_SAIDA' | 'ESTORNO' | 'DEVOLUCAO'

interface Movimentacao {
    id: string
    produto: string
    tipo: TipoMov
    quantidade: number
    saldoAnterior: number
    saldoPosterior: number
    usuario: string
    motivo?: string
    documentoTipo?: string
    documentoId?: string
    criadoEm: string
}

const movimentacoesMock: Movimentacao[] = [
    { id: '1', produto: 'Notebook Dell Inspiron 15', tipo: 'ENTRADA', quantidade: 20, saldoAnterior: 0, saldoPosterior: 20, usuario: 'Admin', documentoTipo: 'Compra', documentoId: 'CP-001', criadoEm: '2024-01-15T14:30:00' },
    { id: '2', produto: 'Mouse Logitech MX Master 3', tipo: 'VENDA', quantidade: 2, saldoAnterior: 36, saldoPosterior: 34, usuario: 'Operador 1', documentoTipo: 'Venda', documentoId: 'V-1001', criadoEm: '2024-01-15T13:45:00' },
    { id: '3', produto: 'Camiseta Polo Básica', tipo: 'SAIDA', quantidade: 5, saldoAnterior: 8, saldoPosterior: 3, usuario: 'Admin', motivo: 'Defeito de fabricação', criadoEm: '2024-01-15T12:20:00' },
    { id: '4', produto: 'Teclado Mecânico Redragon', tipo: 'AJUSTE_POSITIVO', quantidade: 3, saldoAnterior: 25, saldoPosterior: 28, usuario: 'Admin', motivo: 'Contagem física', criadoEm: '2024-01-15T11:10:00' },
    { id: '5', produto: 'Notebook Dell Inspiron 15', tipo: 'VENDA', quantidade: 1, saldoAnterior: 20, saldoPosterior: 19, usuario: 'Operador 2', documentoTipo: 'Venda', documentoId: 'V-1002', criadoEm: '2024-01-15T10:00:00' },
    { id: '6', produto: 'Headset Gamer HyperX', tipo: 'TRANSFERENCIA_SAIDA', quantidade: 5, saldoAnterior: 20, saldoPosterior: 15, usuario: 'Admin', motivo: 'Transferência para Filial 2', criadoEm: '2024-01-14T16:00:00' },
    { id: '7', produto: 'Monitor LG 27" 4K', tipo: 'DEVOLUCAO', quantidade: 1, saldoAnterior: 4, saldoPosterior: 5, usuario: 'Operador 1', motivo: 'Produto com defeito', documentoTipo: 'Venda', documentoId: 'V-998', criadoEm: '2024-01-14T14:30:00' },
    { id: '8', produto: 'Mouse Logitech MX Master 3', tipo: 'ESTORNO', quantidade: 1, saldoAnterior: 33, saldoPosterior: 34, usuario: 'Admin', motivo: 'Estorno de saída incorreta', criadoEm: '2024-01-14T13:00:00' },
]

const tipoConfig: Record<TipoMov, { label: string; cor: string; icone: typeof ArrowUpCircle }> = {
    ENTRADA: { label: 'Entrada', cor: 'success', icone: ArrowUpCircle },
    SAIDA: { label: 'Saída', cor: 'danger', icone: ArrowDownCircle },
    VENDA: { label: 'Venda', cor: 'info', icone: TrendingDown },
    AJUSTE_POSITIVO: { label: 'Ajuste +', cor: 'success', icone: TrendingUp },
    AJUSTE_NEGATIVO: { label: 'Ajuste -', cor: 'warning', icone: TrendingDown },
    TRANSFERENCIA_ENTRADA: { label: 'Transf. Entrada', cor: 'info', icone: ArrowLeftRight },
    TRANSFERENCIA_SAIDA: { label: 'Transf. Saída', cor: 'warning', icone: ArrowLeftRight },
    ESTORNO: { label: 'Estorno', cor: 'neutral', icone: Clock },
    DEVOLUCAO: { label: 'Devolução', cor: 'info', icone: ArrowUpCircle },
}

const alertasMock = [
    { produto: 'Camiseta Polo Básica', estoque: 3, minimo: 15 },
    { produto: 'Arroz Integral 5kg', estoque: 0, minimo: 20 },
    { produto: 'Monitor LG 27" 4K', estoque: 5, minimo: 4 },
]

export default function EstoquePage() {
    const [busca, setBusca] = useState('')
    const [modalEntrada, setModalEntrada] = useState(false)
    const [modalDetalhe, setModalDetalhe] = useState(false)
    const [movSelecionada, setMovSelecionada] = useState<Movimentacao | null>(null)
    const [abaAtiva, setAbaAtiva] = useState<'ledger' | 'alertas'>('ledger')

    const movsFiltradas = movimentacoesMock.filter(
        (m) =>
            m.produto.toLowerCase().includes(busca.toLowerCase()) ||
            m.usuario.toLowerCase().includes(busca.toLowerCase())
    )

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--text-primary)]">Estoque</h1>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                        Controle completo de movimentações e saldos
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variante="secondary" tamanho="sm" icone={<ArrowDownCircle className="w-4 h-4" />}>
                        Saída
                    </Button>
                    <Button variante="secondary" tamanho="sm" icone={<ArrowLeftRight className="w-4 h-4" />}>
                        Transferir
                    </Button>
                    <Button onClick={() => setModalEntrada(true)} icone={<ArrowUpCircle className="w-4 h-4" />} tamanho="sm">
                        Entrada
                    </Button>
                </div>
            </div>

            {/* Stock Alert Cards */}
            {alertasMock.length > 0 && (
                <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 animate-fade-in-up">
                    <div className="flex items-center gap-2 mb-3">
                        <AlertTriangle className="w-5 h-5 text-amber-600" />
                        <h3 className="font-semibold text-amber-800 dark:text-amber-200">
                            Alertas de Estoque ({alertasMock.length})
                        </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {alertasMock.map((alerta) => (
                            <div key={alerta.produto} className="flex items-center gap-3 bg-white/60 dark:bg-amber-950/40 rounded-xl p-3">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${alerta.estoque === 0 ? 'bg-red-100 dark:bg-red-950' : 'bg-amber-100 dark:bg-amber-900'}`}>
                                    <Package className={`w-4 h-4 ${alerta.estoque === 0 ? 'text-red-600' : 'text-amber-600'}`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-medium text-[var(--text-primary)] truncate">{alerta.produto}</p>
                                    <p className="text-xs text-[var(--text-tertiary)]">
                                        Atual: <span className="font-bold text-red-600">{alerta.estoque}</span> / Mín: {alerta.minimo}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Tabs */}
            <div className="flex items-center gap-1 bg-[var(--bg-tertiary)] rounded-xl p-1 w-fit">
                <button
                    onClick={() => setAbaAtiva('ledger')}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${abaAtiva === 'ledger' ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                >
                    📋 Extrato de Estoque
                </button>
                <button
                    onClick={() => setAbaAtiva('alertas')}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${abaAtiva === 'alertas' ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                >
                    📊 Saldos por Produto
                </button>
            </div>

            {/* Search */}
            <div className="flex gap-3">
                <div className="flex-1">
                    <Input
                        placeholder="Buscar movimentações..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        icone={<Search className="w-4 h-4" />}
                    />
                </div>
                <Button variante="secondary" icone={<Filter className="w-4 h-4" />}>
                    Filtros
                </Button>
            </div>

            {/* Ledger — Bank Statement Style */}
            <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] overflow-hidden animate-fade-in-up">
                <div className="px-5 py-3 border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]/50">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                        <Warehouse className="w-4 h-4 text-indigo-500" />
                        Livro Razão de Estoque (Ledger)
                    </h3>
                    <p className="text-xs text-[var(--text-tertiary)]">
                        Registro imutável — cada movimentação gera um extrato permanente
                    </p>
                </div>

                <div className="divide-y divide-[var(--border-color)]">
                    {movsFiltradas.map((mov, index) => {
                        const config = tipoConfig[mov.tipo]
                        const Icon = config.icone
                        const isEntrada = ['ENTRADA', 'AJUSTE_POSITIVO', 'TRANSFERENCIA_ENTRADA', 'DEVOLUCAO', 'ESTORNO'].includes(mov.tipo)

                        return (
                            <div
                                key={mov.id}
                                className="flex items-center gap-4 px-5 py-3.5 hover:bg-[var(--bg-hover)] transition-colors cursor-pointer group"
                                onClick={() => { setMovSelecionada(mov); setModalDetalhe(true) }}
                                style={{ animationDelay: `${index * 30}ms` }}
                            >
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${isEntrada ? 'bg-emerald-50 dark:bg-emerald-950' : 'bg-red-50 dark:bg-red-950'
                                    }`}>
                                    <Icon className={`w-4 h-4 ${isEntrada ? 'text-emerald-600' : 'text-red-600'}`} />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                                            {mov.produto}
                                        </p>
                                        <Badge variante={config.cor as 'success' | 'danger' | 'warning' | 'info' | 'neutral'} tamanho="sm">
                                            {config.label}
                                        </Badge>
                                    </div>
                                    <p className="text-xs text-[var(--text-tertiary)] mt-0.5">
                                        {mov.usuario} • {formatarDataHora(mov.criadoEm)}
                                        {mov.documentoId && ` • ${mov.documentoTipo} #${mov.documentoId}`}
                                    </p>
                                </div>

                                <div className="text-right flex-shrink-0">
                                    <p className={`text-sm font-bold ${isEntrada ? 'text-emerald-600' : 'text-red-600'}`}>
                                        {isEntrada ? '+' : '-'}{mov.quantidade}
                                    </p>
                                    <p className="text-xs text-[var(--text-tertiary)]">
                                        Saldo: {mov.saldoAnterior} → <span className="font-semibold">{mov.saldoPosterior}</span>
                                    </p>
                                </div>

                                <Eye className="w-4 h-4 text-[var(--text-tertiary)] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Modal Entrada */}
            <Modal aberto={modalEntrada} onFechar={() => setModalEntrada(false)} titulo="Nova Entrada de Estoque" tamanho="lg">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalEntrada(false) }}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input label="Produto" placeholder="Buscar produto..." required />
                        <Input label="Quantidade" type="number" placeholder="0" required />
                        <Input label="Custo Unitário" type="number" placeholder="0,00" />
                        <Input label="Número do Lote" placeholder="Opcional" />
                        <Input label="Fornecedor" placeholder="Selecionar fornecedor" />
                        <Input label="Nota Fiscal" placeholder="Nº da NF" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">Observação</label>
                        <textarea className="w-full h-20 rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all resize-none" placeholder="Motivo da entrada..." />
                    </div>
                    <div className="flex justify-end gap-2 pt-4 border-t border-[var(--border-color)]">
                        <Button variante="secondary" type="button" onClick={() => setModalEntrada(false)}>Cancelar</Button>
                        <Button type="submit" variante="success" icone={<ArrowUpCircle className="w-4 h-4" />}>Registrar Entrada</Button>
                    </div>
                </form>
            </Modal>

            {/* Modal Detalhe Movimentação */}
            <Modal aberto={modalDetalhe} onFechar={() => setModalDetalhe(false)} titulo="Detalhes da Movimentação">
                {movSelecionada && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div><p className="text-xs text-[var(--text-tertiary)]">Produto</p><p className="text-sm font-medium">{movSelecionada.produto}</p></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">Tipo</p><Badge variante={tipoConfig[movSelecionada.tipo].cor as 'success'}>{tipoConfig[movSelecionada.tipo].label}</Badge></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">Quantidade</p><p className="text-sm font-bold">{movSelecionada.quantidade}</p></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">Saldo</p><p className="text-sm">{movSelecionada.saldoAnterior} → <span className="font-bold">{movSelecionada.saldoPosterior}</span></p></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">Usuário</p><p className="text-sm">{movSelecionada.usuario}</p></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">Data/Hora</p><p className="text-sm">{formatarDataHora(movSelecionada.criadoEm)}</p></div>
                            {movSelecionada.documentoTipo && (
                                <div><p className="text-xs text-[var(--text-tertiary)]">Documento</p><p className="text-sm">{movSelecionada.documentoTipo} #{movSelecionada.documentoId}</p></div>
                            )}
                            {movSelecionada.motivo && (
                                <div className="col-span-2"><p className="text-xs text-[var(--text-tertiary)]">Motivo</p><p className="text-sm">{movSelecionada.motivo}</p></div>
                            )}
                        </div>
                        <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-3 text-xs text-amber-700 dark:text-amber-300">
                            🔒 Este registro é imutável e não pode ser alterado ou excluído. Para corrigir, utilize a função de estorno.
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    )
}
