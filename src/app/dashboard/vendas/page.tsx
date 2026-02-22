'use client'

import { useState } from 'react'
import {
    ShoppingCart,
    Search,
    Plus,
    Minus,
    Trash2,
    CreditCard,
    Banknote,
    Smartphone,
    Receipt,
    User,
    Barcode,
    X,
    Check,
    ArrowLeft,
} from 'lucide-react'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import { formatarMoeda } from '@/lib/utils'

interface ProdutoPDV {
    id: string
    nome: string
    sku: string
    preco: number
    estoque: number
}

interface ItemCarrinho {
    produto: ProdutoPDV
    quantidade: number
    desconto: number
}

const catalogoMock: ProdutoPDV[] = [
    { id: '1', nome: 'Notebook Dell Inspiron 15', sku: 'ELET-000001', preco: 4599, estoque: 12 },
    { id: '2', nome: 'Mouse Logitech MX Master 3', sku: 'ELET-000002', preco: 549, estoque: 34 },
    { id: '3', nome: 'Teclado Mecânico Redragon', sku: 'ELET-000003', preco: 299, estoque: 28 },
    { id: '4', nome: 'Headset Gamer HyperX', sku: 'ELET-000004', preco: 399, estoque: 15 },
    { id: '5', nome: 'Monitor LG 27" 4K', sku: 'ELET-000005', preco: 2799, estoque: 5 },
    { id: '6', nome: 'Cadeira Escritório Ergonômica', sku: 'MOVE-000001', preco: 1499, estoque: 7 },
    { id: '7', nome: 'Camiseta Polo Básica', sku: 'VEST-000001', preco: 79.9, estoque: 3 },
    { id: '8', nome: 'Webcam Logitech C920', sku: 'ELET-000006', preco: 449, estoque: 18 },
]

export default function VendasPage() {
    const [busca, setBusca] = useState('')
    const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([])
    const [modalPagamento, setModalPagamento] = useState(false)
    const [modalRecibo, setModalRecibo] = useState(false)
    const [descontoGeral, setDescontoGeral] = useState(0)
    const [formaPagamento, setFormaPagamento] = useState<string>('')

    const produtosFiltrados = catalogoMock.filter(
        (p) =>
            p.nome.toLowerCase().includes(busca.toLowerCase()) ||
            p.sku.toLowerCase().includes(busca.toLowerCase())
    )

    const adicionarAoCarrinho = (produto: ProdutoPDV) => {
        setCarrinho((prev) => {
            const existe = prev.find((i) => i.produto.id === produto.id)
            if (existe) {
                if (existe.quantidade >= produto.estoque) return prev
                return prev.map((i) =>
                    i.produto.id === produto.id
                        ? { ...i, quantidade: i.quantidade + 1 }
                        : i
                )
            }
            return [...prev, { produto, quantidade: 1, desconto: 0 }]
        })
    }

    const alterarQuantidade = (produtoId: string, delta: number) => {
        setCarrinho((prev) =>
            prev
                .map((i) => {
                    if (i.produto.id !== produtoId) return i
                    const novaQtd = i.quantidade + delta
                    if (novaQtd <= 0) return i
                    if (novaQtd > i.produto.estoque) return i
                    return { ...i, quantidade: novaQtd }
                })
        )
    }

    const removerDoCarrinho = (produtoId: string) => {
        setCarrinho((prev) => prev.filter((i) => i.produto.id !== produtoId))
    }

    const subtotal = carrinho.reduce(
        (acc, item) => acc + item.produto.preco * item.quantidade - item.desconto,
        0
    )
    const total = subtotal - descontoGeral
    const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0)

    const finalizarVenda = () => {
        setModalPagamento(false)
        setModalRecibo(true)
    }

    const novaVenda = () => {
        setCarrinho([])
        setDescontoGeral(0)
        setFormaPagamento('')
        setModalRecibo(false)
    }

    return (
        <div className="flex flex-col lg:flex-row gap-4 h-[calc(100vh-7rem)] animate-fade-in">
            {/* Left: Product Catalog */}
            <div className="flex-1 flex flex-col min-h-0">
                <div className="flex items-center gap-3 mb-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
                        <input
                            type="text"
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                            placeholder="Buscar produto ou escanear código de barras..."
                            className="w-full h-11 pl-10 pr-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
                            autoFocus
                        />
                        <Barcode className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
                        {produtosFiltrados.map((produto) => {
                            const noCarrinho = carrinho.find((i) => i.produto.id === produto.id)
                            return (
                                <button
                                    key={produto.id}
                                    onClick={() => adicionarAoCarrinho(produto)}
                                    className={`relative bg-[var(--bg-card)] rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] ${noCarrinho
                                            ? 'border-indigo-500 ring-1 ring-indigo-500/20'
                                            : 'border-[var(--border-color)]'
                                        } ${produto.estoque === 0 ? 'opacity-50 pointer-events-none' : ''}`}
                                >
                                    {noCarrinho && (
                                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-indigo-600 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg animate-scale-in">
                                            {noCarrinho.quantidade}
                                        </div>
                                    )}
                                    <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center mb-3">
                                        <ShoppingCart className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    <p className="text-sm font-medium text-[var(--text-primary)] truncate mb-1">
                                        {produto.nome}
                                    </p>
                                    <p className="text-xs text-[var(--text-tertiary)] font-mono mb-2">
                                        {produto.sku}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <p className="text-base font-bold text-indigo-600">
                                            {formatarMoeda(produto.preco)}
                                        </p>
                                        <Badge
                                            variante={
                                                produto.estoque === 0
                                                    ? 'danger'
                                                    : produto.estoque <= 5
                                                        ? 'warning'
                                                        : 'success'
                                            }
                                        >
                                            {produto.estoque} un
                                        </Badge>
                                    </div>
                                </button>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Right: Cart */}
            <div className="w-full lg:w-96 bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] flex flex-col shadow-lg">
                {/* Cart Header */}
                <div className="px-5 py-4 border-b border-[var(--border-color)]">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-[var(--text-primary)] flex items-center gap-2">
                            <ShoppingCart className="w-5 h-5 text-indigo-500" />
                            Carrinho
                        </h2>
                        <Badge variante="default">{totalItens} itens</Badge>
                    </div>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                    {carrinho.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <ShoppingCart className="w-12 h-12 text-[var(--text-tertiary)] mb-3 opacity-30" />
                            <p className="text-sm text-[var(--text-tertiary)]">
                                Carrinho vazio
                            </p>
                            <p className="text-xs text-[var(--text-tertiary)] mt-1">
                                Clique nos produtos para adicionar
                            </p>
                        </div>
                    ) : (
                        carrinho.map((item) => (
                            <div
                                key={item.produto.id}
                                className="flex items-center gap-3 bg-[var(--bg-secondary)] rounded-xl p-3 animate-scale-in"
                            >
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                                        {item.produto.nome}
                                    </p>
                                    <p className="text-xs text-[var(--text-tertiary)]">
                                        {formatarMoeda(item.produto.preco)} un
                                    </p>
                                </div>
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={() => alterarQuantidade(item.produto.id, -1)}
                                        className="w-7 h-7 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-center hover:bg-[var(--bg-hover)] transition-colors"
                                    >
                                        <Minus className="w-3 h-3" />
                                    </button>
                                    <span className="w-8 text-center text-sm font-bold text-[var(--text-primary)]">
                                        {item.quantidade}
                                    </span>
                                    <button
                                        onClick={() => alterarQuantidade(item.produto.id, 1)}
                                        className="w-7 h-7 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-center hover:bg-[var(--bg-hover)] transition-colors"
                                    >
                                        <Plus className="w-3 h-3" />
                                    </button>
                                </div>
                                <p className="text-sm font-bold text-[var(--text-primary)] w-20 text-right">
                                    {formatarMoeda(item.produto.preco * item.quantidade)}
                                </p>
                                <button
                                    onClick={() => removerDoCarrinho(item.produto.id)}
                                    className="p-1 rounded-lg text-[var(--text-tertiary)] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {/* Cart Footer */}
                {carrinho.length > 0 && (
                    <div className="border-t border-[var(--border-color)] p-5 space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-[var(--text-secondary)]">Subtotal</span>
                            <span className="font-medium text-[var(--text-primary)]">{formatarMoeda(subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-[var(--text-secondary)]">Desconto</span>
                            <span className="text-red-600">-{formatarMoeda(descontoGeral)}</span>
                        </div>
                        <div className="flex justify-between pt-3 border-t border-[var(--border-color)]">
                            <span className="text-lg font-bold text-[var(--text-primary)]">Total</span>
                            <span className="text-lg font-bold text-indigo-600">{formatarMoeda(total)}</span>
                        </div>
                        <Button
                            onClick={() => setModalPagamento(true)}
                            className="w-full"
                            tamanho="lg"
                            icone={<CreditCard className="w-5 h-5" />}
                        >
                            Finalizar Venda
                        </Button>
                    </div>
                )}
            </div>

            {/* Payment Modal */}
            <Modal
                aberto={modalPagamento}
                onFechar={() => setModalPagamento(false)}
                titulo="Forma de Pagamento"
            >
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { id: 'DINHEIRO', label: 'Dinheiro', icone: Banknote },
                            { id: 'CARTAO_CREDITO', label: 'Crédito', icone: CreditCard },
                            { id: 'CARTAO_DEBITO', label: 'Débito', icone: CreditCard },
                            { id: 'PIX', label: 'PIX', icone: Smartphone },
                        ].map((forma) => (
                            <button
                                key={forma.id}
                                onClick={() => setFormaPagamento(forma.id)}
                                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 ${formaPagamento === forma.id
                                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950'
                                        : 'border-[var(--border-color)] hover:border-indigo-300'
                                    }`}
                            >
                                <forma.icone className={`w-5 h-5 ${formaPagamento === forma.id ? 'text-indigo-600' : 'text-[var(--text-tertiary)]'}`} />
                                <span className={`text-sm font-medium ${formaPagamento === forma.id ? 'text-indigo-700 dark:text-indigo-300' : 'text-[var(--text-secondary)]'}`}>
                                    {forma.label}
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="bg-[var(--bg-tertiary)] rounded-xl p-4">
                        <div className="flex justify-between text-lg font-bold">
                            <span>Total a Pagar</span>
                            <span className="text-indigo-600">{formatarMoeda(total)}</span>
                        </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                        <Button variante="secondary" onClick={() => setModalPagamento(false)} className="flex-1">
                            Cancelar
                        </Button>
                        <Button
                            onClick={finalizarVenda}
                            disabled={!formaPagamento}
                            className="flex-1"
                            variante="success"
                            icone={<Check className="w-4 h-4" />}
                        >
                            Confirmar
                        </Button>
                    </div>
                </div>
            </Modal>

            {/* Receipt Modal */}
            <Modal aberto={modalRecibo} onFechar={novaVenda} titulo="Venda Concluída!">
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center mx-auto animate-scale-in">
                        <Check className="w-8 h-8 text-emerald-600" />
                    </div>
                    <h3 className="text-xl font-bold text-[var(--text-primary)]">
                        Venda #1006 realizada com sucesso!
                    </h3>
                    <p className="text-3xl font-bold text-indigo-600">
                        {formatarMoeda(total)}
                    </p>
                    <div className="flex gap-2 pt-4">
                        <Button variante="secondary" className="flex-1" icone={<Receipt className="w-4 h-4" />}>
                            Imprimir Recibo
                        </Button>
                        <Button onClick={novaVenda} className="flex-1" icone={<ShoppingCart className="w-4 h-4" />}>
                            Nova Venda
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    )
}
