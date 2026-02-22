'use client'

import { useState } from 'react'
import { FileSearch, Search, Filter, Download, Eye, Clock, User, Database, AlertTriangle, ArrowUpCircle, ArrowDownCircle, Edit } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import { formatarDataHora } from '@/lib/utils'

const auditoriaLogsMock = [
    { id: '1', entidade: 'Produto', entidadeId: 'Notebook Dell Inspiron 15', acao: 'ATUALIZAR', campo: 'precoVenda', valorAnterior: '4299.00', valorNovo: '4599.00', usuario: 'Administrador', criadoEm: '2024-01-15T14:30:00' },
    { id: '2', entidade: 'Estoque', entidadeId: 'Mouse Logitech MX Master 3', acao: 'CRIAR', campo: null, valorAnterior: null, valorNovo: 'Entrada: +20 unidades', usuario: 'Administrador', criadoEm: '2024-01-15T13:45:00' },
    { id: '3', entidade: 'Venda', entidadeId: 'Venda #1003', acao: 'ATUALIZAR', campo: 'status', valorAnterior: 'CONCLUIDA', valorNovo: 'CANCELADA', usuario: 'Gerente Financeiro', criadoEm: '2024-01-15T12:20:00' },
    { id: '4', entidade: 'Produto', entidadeId: 'Arroz Integral 5kg', acao: 'DELETAR', campo: null, valorAnterior: 'Ativo', valorNovo: 'Inativo (soft delete)', usuario: 'Administrador', criadoEm: '2024-01-15T11:10:00' },
    { id: '5', entidade: 'Usuario', entidadeId: 'Operador PDV 1', acao: 'LOGIN', campo: null, valorAnterior: null, valorNovo: 'Login bem-sucedido', usuario: 'Operador PDV 1', criadoEm: '2024-01-15T08:00:00' },
    { id: '6', entidade: 'Estoque', entidadeId: 'Headset Gamer HyperX', acao: 'ESTORNAR', campo: 'quantidade', valorAnterior: '15', valorNovo: '20', usuario: 'Administrador', criadoEm: '2024-01-14T16:30:00' },
    { id: '7', entidade: 'Produto', entidadeId: 'Cadeira Escritório', acao: 'ATUALIZAR', campo: 'custoUnitario', valorAnterior: '750.00', valorNovo: '800.00', usuario: 'Gerente Financeiro', criadoEm: '2024-01-14T15:00:00' },
    { id: '8', entidade: 'Cliente', entidadeId: 'João Silva', acao: 'ATUALIZAR', campo: 'limiteCredito', valorAnterior: '3000.00', valorNovo: '5000.00', usuario: 'Administrador', criadoEm: '2024-01-14T14:00:00' },
]

const acaoConfig: Record<string, { label: string; cor: string; icone: typeof Eye }> = {
    CRIAR: { label: 'Criação', cor: 'success', icone: ArrowUpCircle },
    ATUALIZAR: { label: 'Alteração', cor: 'warning', icone: Edit },
    DELETAR: { label: 'Exclusão', cor: 'danger', icone: ArrowDownCircle },
    ESTORNAR: { label: 'Estorno', cor: 'info', icone: Clock },
    LOGIN: { label: 'Login', cor: 'neutral', icone: User },
    LOGOUT: { label: 'Logout', cor: 'neutral', icone: User },
}

export default function AuditoriaPage() {
    const [busca, setBusca] = useState('')
    const [modalDetalhe, setModalDetalhe] = useState(false)
    const [logSelecionado, setLogSelecionado] = useState<typeof auditoriaLogsMock[0] | null>(null)
    const [filtroEntidade, setFiltroEntidade] = useState('todos')

    const filtrados = auditoriaLogsMock
        .filter(l => filtroEntidade === 'todos' || l.entidade === filtroEntidade)
        .filter(l => l.entidadeId.toLowerCase().includes(busca.toLowerCase()) || l.usuario.toLowerCase().includes(busca.toLowerCase()))

    const entidades = ['todos', ...new Set(auditoriaLogsMock.map(l => l.entidade))]

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
                <div><h1 className="text-2xl font-bold text-[var(--text-primary)]">Auditoria</h1><p className="text-sm text-[var(--text-secondary)] mt-1">Rastreabilidade completa de todas as operações</p></div>
                <Button variante="secondary" tamanho="sm" icone={<Download className="w-4 h-4" />}>Exportar Relatório</Button>
            </div>

            {/* Info Banner */}
            <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 rounded-2xl p-4 flex items-start gap-3 animate-fade-in">
                <FileSearch className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                <div>
                    <p className="text-sm font-medium text-indigo-800 dark:text-indigo-200">Rastreabilidade Total</p>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-0.5">Todos os registros são imutáveis. Cada ação realizada no sistema é registrada permanentemente com dados do usuário, timestamp, e valores antes/depois da alteração.</p>
                </div>
            </div>

            {/* Entity filter pills */}
            <div className="flex items-center gap-2 flex-wrap">
                {entidades.map((e) => (
                    <button key={e} onClick={() => setFiltroEntidade(e)} className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${filtroEntidade === e ? 'bg-indigo-600 text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'}`}>
                        {e === 'todos' ? '📋 Todos' : e}
                    </button>
                ))}
            </div>

            <Input placeholder="Buscar por entidade ou usuário..." value={busca} onChange={(e) => setBusca(e.target.value)} icone={<Search className="w-4 h-4" />} />

            {/* Audit Log Timeline */}
            <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] overflow-hidden animate-fade-in-up">
                <div className="px-5 py-3 border-b border-[var(--border-color)] bg-[var(--bg-tertiary)]/50">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                        <Database className="w-4 h-4 text-indigo-500" />
                        Log de Auditoria — Registros Imutáveis
                    </h3>
                </div>

                <div className="divide-y divide-[var(--border-color)]">
                    {filtrados.map((log) => {
                        const config = acaoConfig[log.acao] || acaoConfig.CRIAR
                        const Icon = config.icone
                        return (
                            <div key={log.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-[var(--bg-hover)] transition-colors cursor-pointer group" onClick={() => { setLogSelecionado(log); setModalDetalhe(true) }}>
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${log.acao === 'CRIAR' ? 'bg-emerald-50 dark:bg-emerald-950' :
                                        log.acao === 'DELETAR' ? 'bg-red-50 dark:bg-red-950' :
                                            log.acao === 'ATUALIZAR' ? 'bg-amber-50 dark:bg-amber-950' :
                                                'bg-blue-50 dark:bg-blue-950'
                                    }`}>
                                    <Icon className={`w-4 h-4 ${log.acao === 'CRIAR' ? 'text-emerald-600' :
                                            log.acao === 'DELETAR' ? 'text-red-600' :
                                                log.acao === 'ATUALIZAR' ? 'text-amber-600' :
                                                    'text-blue-600'
                                        }`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <Badge variante={config.cor as 'success'} tamanho="sm">{config.label}</Badge>
                                        <span className="text-sm font-medium text-[var(--text-primary)]">{log.entidade}</span>
                                        <span className="text-xs text-[var(--text-tertiary)]">— {log.entidadeId}</span>
                                    </div>
                                    <p className="text-xs text-[var(--text-tertiary)] mt-0.5">
                                        <span className="font-medium">{log.usuario}</span> • {formatarDataHora(log.criadoEm)}
                                        {log.campo && <> • Campo: <span className="font-mono">{log.campo}</span></>}
                                    </p>
                                </div>
                                {log.valorAnterior && log.valorNovo && (
                                    <div className="hidden md:flex items-center gap-2 text-xs flex-shrink-0">
                                        <span className="line-through text-red-500 bg-red-50 dark:bg-red-950 px-2 py-0.5 rounded">{log.valorAnterior}</span>
                                        <span className="text-[var(--text-tertiary)]">→</span>
                                        <span className="text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded font-medium">{log.valorNovo}</span>
                                    </div>
                                )}
                                <Eye className="w-4 h-4 text-[var(--text-tertiary)] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                            </div>
                        )
                    })}
                </div>
            </div>

            <Modal aberto={modalDetalhe} onFechar={() => setModalDetalhe(false)} titulo="Detalhes do Log de Auditoria">
                {logSelecionado && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div><p className="text-xs text-[var(--text-tertiary)]">Entidade</p><p className="text-sm font-medium">{logSelecionado.entidade}</p></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">ID da Entidade</p><p className="text-sm font-medium">{logSelecionado.entidadeId}</p></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">Ação</p><Badge variante={acaoConfig[logSelecionado.acao]?.cor as 'success'}>{acaoConfig[logSelecionado.acao]?.label}</Badge></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">Usuário</p><p className="text-sm">{logSelecionado.usuario}</p></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">Data/Hora</p><p className="text-sm">{formatarDataHora(logSelecionado.criadoEm)}</p></div>
                            {logSelecionado.campo && <div><p className="text-xs text-[var(--text-tertiary)]">Campo Alterado</p><p className="text-sm font-mono">{logSelecionado.campo}</p></div>}
                        </div>
                        {logSelecionado.valorAnterior && (
                            <div className="bg-[var(--bg-tertiary)] rounded-xl p-4">
                                <p className="text-xs text-[var(--text-tertiary)] mb-2">Alteração</p>
                                <div className="flex items-center gap-3"><span className="text-sm line-through text-red-500">{logSelecionado.valorAnterior}</span><span className="text-[var(--text-tertiary)]">→</span><span className="text-sm font-medium text-emerald-600">{logSelecionado.valorNovo}</span></div>
                            </div>
                        )}
                        <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-3 text-xs text-amber-700 dark:text-amber-300">🔒 Este registro é permanente e imutável. Não pode ser alterado ou excluído.</div>
                    </div>
                )}
            </Modal>
        </div>
    )
}
