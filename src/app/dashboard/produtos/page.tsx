'use client'

import { useState } from 'react'
import {
    Plus,
    Search,
    Filter,
    Package,
    Edit,
    Trash2,
    Eye,
    MoreVertical,
    Download,
    Upload,
    BarChart2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import EstadoVazio from '@/components/ui/EstadoVazio'
import { formatarMoeda } from '@/lib/utils'

interface Produto {
    id: string
    nome: string
    sku: string
    categoria: string
    custoUnitario: number
    precoVenda: number
    margemLucro: number
    estoque: number
    estoqueMinimo: number
    ativo: boolean
}

const produtosMock: Produto[] = [
    { id: '1', nome: 'Notebook Dell Inspiron 15', sku: 'ELET-000001', categoria: 'Eletrônicos', custoUnitario: 3200, precoVenda: 4599, margemLucro: 43.7, estoque: 12, estoqueMinimo: 5, ativo: true },
    { id: '2', nome: 'Mouse Logitech MX Master 3', sku: 'ELET-000002', categoria: 'Eletrônicos', custoUnitario: 350, precoVenda: 549, margemLucro: 56.9, estoque: 34, estoqueMinimo: 10, ativo: true },
    { id: '3', nome: 'Camiseta Polo Básica', sku: 'VEST-000001', categoria: 'Vestuário', custoUnitario: 25, precoVenda: 79.9, margemLucro: 219.6, estoque: 3, estoqueMinimo: 15, ativo: true },
    { id: '4', nome: 'Teclado Mecânico Redragon', sku: 'ELET-000003', categoria: 'Eletrônicos', custoUnitario: 180, precoVenda: 299, margemLucro: 66.1, estoque: 28, estoqueMinimo: 8, ativo: true },
    { id: '5', nome: 'Arroz Integral 5kg', sku: 'ALIM-000001', categoria: 'Alimentos', custoUnitario: 15, precoVenda: 24.9, margemLucro: 66.0, estoque: 0, estoqueMinimo: 20, ativo: false },
    { id: '6', nome: 'Headset Gamer HyperX', sku: 'ELET-000004', categoria: 'Eletrônicos', custoUnitario: 250, precoVenda: 399, margemLucro: 59.6, estoque: 15, estoqueMinimo: 5, ativo: true },
    { id: '7', nome: 'Cadeira Escritório Ergonômica', sku: 'MOVE-000001', categoria: 'Móveis', custoUnitario: 800, precoVenda: 1499, margemLucro: 87.4, estoque: 7, estoqueMinimo: 3, ativo: true },
    { id: '8', nome: 'Monitor LG 27" 4K', sku: 'ELET-000005', categoria: 'Eletrônicos', custoUnitario: 1800, precoVenda: 2799, margemLucro: 55.5, estoque: 5, estoqueMinimo: 4, ativo: true },
]

export default function ProdutosPage() {
    const [busca, setBusca] = useState('')
    const [modalAberto, setModalAberto] = useState(false)
    const [produtoSelecionado, setProdutoSelecionado] = useState<Produto | null>(null)
    const [visualizando, setVisualizando] = useState(false)

    // Form state
    const [form, setForm] = useState({
        nome: '',
        sku: '',
        categoria: '',
        custoUnitario: '',
        precoVenda: '',
        estoqueMinimo: '',
        descricao: '',
    })

    const produtosFiltrados = produtosMock.filter(
        (p) =>
            p.nome.toLowerCase().includes(busca.toLowerCase()) ||
            p.sku.toLowerCase().includes(busca.toLowerCase()) ||
            p.categoria.toLowerCase().includes(busca.toLowerCase())
    )

    const abrirNovo = () => {
        setProdutoSelecionado(null)
        setForm({ nome: '', sku: '', categoria: '', custoUnitario: '', precoVenda: '', estoqueMinimo: '', descricao: '' })
        setModalAberto(true)
    }

    const abrirEditar = (produto: Produto) => {
        setProdutoSelecionado(produto)
        setForm({
            nome: produto.nome,
            sku: produto.sku,
            categoria: produto.categoria,
            custoUnitario: String(produto.custoUnitario),
            precoVenda: String(produto.precoVenda),
            estoqueMinimo: String(produto.estoqueMinimo),
            descricao: '',
        })
        setVisualizando(false)
        setModalAberto(true)
    }

    const abrirVisualizar = (produto: Produto) => {
        setProdutoSelecionado(produto)
        setVisualizando(true)
        setModalAberto(true)
    }

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--text-primary)]">Produtos</h1>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                        Gerencie seu catálogo de produtos
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variante="secondary" tamanho="sm" icone={<Download className="w-4 h-4" />}>
                        Exportar
                    </Button>
                    <Button variante="secondary" tamanho="sm" icone={<Upload className="w-4 h-4" />}>
                        Importar
                    </Button>
                    <Button onClick={abrirNovo} icone={<Plus className="w-4 h-4" />} tamanho="sm">
                        Novo Produto
                    </Button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
                {[
                    { label: 'Total Produtos', value: produtosMock.length, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
                    { label: 'Ativos', value: produtosMock.filter(p => p.ativo).length, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                    { label: 'Baixo Estoque', value: produtosMock.filter(p => p.estoque <= p.estoqueMinimo && p.estoque > 0).length, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20' },
                    { label: 'Sem Estoque', value: produtosMock.filter(p => p.estoque === 0).length, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20' },
                ].map((stat, i) => (
                    <div key={i} className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 shadow-sm hover:shadow-md transition-all">
                        <p className="text-[10px] font-bold text-[var(--text-tertiary)] uppercase tracking-widest mb-2">{stat.label}</p>
                        <div className="flex items-center justify-between">
                            <p className={cn("text-3xl font-extrabold tracking-tight", stat.color)}>{stat.value}</p>
                            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shadow-inner", stat.bg)}>
                                <Package className={cn("w-5 h-5", stat.color)} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-3 animate-fade-in">
                <div className="flex-1">
                    <Input
                        placeholder="Buscar por nome, SKU ou categoria..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        icone={<Search className="w-4 h-4" />}
                    />
                </div>
                <Button variante="secondary" icone={<Filter className="w-4 h-4" />}>
                    Filtros
                </Button>
            </div>

            {/* Products Table */}
            {produtosFiltrados.length === 0 ? (
                <EstadoVazio
                    titulo="Nenhum produto encontrado"
                    descricao="Tente alterar os filtros de busca ou adicione um novo produto."
                    acaoPrimaria={{ label: 'Novo Produto', onClick: abrirNovo }}
                />
            ) : (
                <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] overflow-hidden animate-fade-in-up">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-[var(--border-color)]">
                                    <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">Produto</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide hidden sm:table-cell">SKU</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide hidden md:table-cell">Categoria</th>
                                    <th className="text-right px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">Preço</th>
                                    <th className="text-right px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide hidden lg:table-cell">Margem</th>
                                    <th className="text-right px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">Estoque</th>
                                    <th className="text-center px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide hidden sm:table-cell">Status</th>
                                    <th className="text-right px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {produtosFiltrados.map((produto, index) => (
                                    <tr
                                        key={produto.id}
                                        className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-hover)] transition-colors group"
                                        style={{ animationDelay: `${index * 30}ms` }}
                                    >
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center flex-shrink-0">
                                                    <Package className="w-4 h-4 text-indigo-600" />
                                                </div>
                                                <p className="text-sm font-medium text-[var(--text-primary)] truncate max-w-[200px]">
                                                    {produto.nome}
                                                </p>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 hidden sm:table-cell">
                                            <span className="text-xs font-mono text-[var(--text-secondary)] bg-[var(--bg-tertiary)] px-2 py-1 rounded">
                                                {produto.sku}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 hidden md:table-cell">
                                            <span className="text-sm text-[var(--text-secondary)]">{produto.categoria}</span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <p className="text-sm font-semibold text-[var(--text-primary)]">
                                                {formatarMoeda(produto.precoVenda)}
                                            </p>
                                            <p className="text-xs text-[var(--text-tertiary)]">
                                                Custo: {formatarMoeda(produto.custoUnitario)}
                                            </p>
                                        </td>
                                        <td className="px-4 py-3 text-right hidden lg:table-cell">
                                            <span className={`text-sm font-medium ${produto.margemLucro > 50 ? 'text-emerald-600' : produto.margemLucro > 20 ? 'text-amber-600' : 'text-red-600'}`}>
                                                {produto.margemLucro.toFixed(1)}%
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <span
                                                className={`text-sm font-semibold ${produto.estoque === 0 ? 'text-red-600' : produto.estoque <= produto.estoqueMinimo ? 'text-amber-600' : 'text-[var(--text-primary)]'
                                                    }`}
                                            >
                                                {produto.estoque}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-center hidden sm:table-cell">
                                            <Badge variante={produto.ativo ? 'success' : 'danger'}>
                                                {produto.ativo ? 'Ativo' : 'Inativo'}
                                            </Badge>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => abrirVisualizar(produto)} className="p-1.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors" title="Visualizar">
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button onClick={() => abrirEditar(produto)} className="p-1.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors" title="Editar">
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 text-[var(--text-tertiary)] hover:text-red-600 transition-colors" title="Excluir">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-between px-6 py-4 border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/30">
                        <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider">
                            Mostrando <span className="text-[var(--text-primary)] font-bold">{produtosFiltrados.length}</span> de <span className="text-[var(--text-primary)] font-bold">{produtosMock.length}</span>
                        </p>
                        <div className="flex items-center gap-2">
                            <button className="px-4 py-2 text-xs font-bold rounded-xl border border-[var(--border-color)] hover:bg-[var(--bg-hover)] transition-all text-[var(--text-secondary)] disabled:opacity-50 uppercase tracking-widest">
                                Anterior
                            </button>
                            <div className="flex items-center gap-1">
                                <button className="w-9 h-9 flex items-center justify-center text-xs font-bold rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20">1</button>
                                <button className="w-9 h-9 flex items-center justify-center text-xs font-bold rounded-xl border border-[var(--border-color)] hover:bg-[var(--bg-hover)] transition-all text-[var(--text-secondary)]">2</button>
                            </div>
                            <button className="px-4 py-2 text-xs font-bold rounded-xl border border-[var(--border-color)] hover:bg-[var(--bg-hover)] transition-all text-[var(--text-secondary)] uppercase tracking-widest">
                                Próximo
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Product Modal (Create / Edit / View) */}
            <Modal
                aberto={modalAberto}
                onFechar={() => setModalAberto(false)}
                titulo={
                    visualizando
                        ? `Detalhes: ${produtoSelecionado?.nome}`
                        : produtoSelecionado
                            ? 'Editar Produto'
                            : 'Novo Produto'
                }
                tamanho="lg"
            >
                {visualizando && produtoSelecionado ? (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div><p className="text-xs text-[var(--text-tertiary)]">Nome</p><p className="text-sm font-medium">{produtoSelecionado.nome}</p></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">SKU</p><p className="text-sm font-mono">{produtoSelecionado.sku}</p></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">Categoria</p><p className="text-sm">{produtoSelecionado.categoria}</p></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">Preço de Venda</p><p className="text-sm font-semibold">{formatarMoeda(produtoSelecionado.precoVenda)}</p></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">Custo</p><p className="text-sm">{formatarMoeda(produtoSelecionado.custoUnitario)}</p></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">Margem</p><p className="text-sm text-emerald-600 font-semibold">{produtoSelecionado.margemLucro.toFixed(1)}%</p></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">Estoque Atual</p><p className="text-sm font-bold">{produtoSelecionado.estoque}</p></div>
                            <div><p className="text-xs text-[var(--text-tertiary)]">Estoque Mínimo</p><p className="text-sm">{produtoSelecionado.estoqueMinimo}</p></div>
                        </div>
                        <div className="flex justify-end gap-2 pt-4 border-t border-[var(--border-color)]">
                            <Button variante="secondary" onClick={() => setModalAberto(false)}>Fechar</Button>
                            <Button onClick={() => { setVisualizando(false) }}>Editar</Button>
                        </div>
                    </div>
                ) : (
                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalAberto(false) }}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input label="Nome do Produto" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Ex: Notebook Dell" required />
                            <Input label="SKU" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} placeholder="Gerado automaticamente" />
                            <Input label="Categoria" value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })} placeholder="Ex: Eletrônicos" />
                            <Input label="Custo Unitário" type="number" value={form.custoUnitario} onChange={(e) => setForm({ ...form, custoUnitario: e.target.value })} placeholder="0,00" />
                            <Input label="Preço de Venda" type="number" value={form.precoVenda} onChange={(e) => setForm({ ...form, precoVenda: e.target.value })} placeholder="0,00" />
                            <Input label="Estoque Mínimo" type="number" value={form.estoqueMinimo} onChange={(e) => setForm({ ...form, estoqueMinimo: e.target.value })} placeholder="0" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">Descrição</label>
                            <textarea
                                value={form.descricao}
                                onChange={(e) => setForm({ ...form, descricao: e.target.value })}
                                className="w-full h-24 rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all resize-none"
                                placeholder="Descrição do produto..."
                            />
                        </div>
                        <div className="flex justify-end gap-2 pt-4 border-t border-[var(--border-color)]">
                            <Button variante="secondary" type="button" onClick={() => setModalAberto(false)}>Cancelar</Button>
                            <Button type="submit">{produtoSelecionado ? 'Salvar Alterações' : 'Criar Produto'}</Button>
                        </div>
                    </form>
                )}
            </Modal>
        </div>
    )
}
