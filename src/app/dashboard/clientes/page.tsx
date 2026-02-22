'use client'

import { useState } from 'react'
import { Users, Plus, Search, Filter, Eye, Edit, Trash2, ShoppingCart, Star, Mail, Phone, MapPin } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import { formatarMoeda } from '@/lib/utils'

const clientesMock = [
    { id: '1', nome: 'João Silva', cpfCnpj: '123.456.789-00', email: 'joao@email.com', telefone: '(11) 99999-1234', cidade: 'São Paulo', totalCompras: 15420, pontos: 1542, limiteCredito: 5000, saldoDevedor: 350, ativo: true },
    { id: '2', nome: 'Maria Souza', cpfCnpj: '987.654.321-00', email: 'maria@email.com', telefone: '(11) 99888-5678', cidade: 'São Paulo', totalCompras: 28750, pontos: 2875, limiteCredito: 10000, saldoDevedor: 0, ativo: true },
    { id: '3', nome: 'Pedro Santos', cpfCnpj: '456.789.123-00', email: 'pedro@email.com', telefone: '(21) 99777-9012', cidade: 'Rio de Janeiro', totalCompras: 4200, pontos: 420, limiteCredito: 2000, saldoDevedor: 1800, ativo: true },
    { id: '4', nome: 'Ana Lima', cpfCnpj: '14.789.652/0001-82', email: 'ana@empresa.com', telefone: '(31) 99666-3456', cidade: 'Belo Horizonte', totalCompras: 89000, pontos: 8900, limiteCredito: 50000, saldoDevedor: 12400, ativo: true },
    { id: '5', nome: 'Carlos Ferreira', cpfCnpj: '321.654.987-00', email: 'carlos@email.com', telefone: '(41) 99555-7890', cidade: 'Curitiba', totalCompras: 1200, pontos: 120, limiteCredito: 1000, saldoDevedor: 0, ativo: false },
]

export default function ClientesPage() {
    const [busca, setBusca] = useState('')
    const [modalAberto, setModalAberto] = useState(false)
    const [clienteSelecionado, setClienteSelecionado] = useState<typeof clientesMock[0] | null>(null)

    const filtrados = clientesMock.filter(c => c.nome.toLowerCase().includes(busca.toLowerCase()) || c.cpfCnpj.includes(busca))

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--text-primary)]">Clientes</h1>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">Gerencie sua base de clientes</p>
                </div>
                <Button onClick={() => { setClienteSelecionado(null); setModalAberto(true) }} icone={<Plus className="w-4 h-4" />} tamanho="sm">Novo Cliente</Button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
                <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-4"><p className="text-sm text-[var(--text-secondary)]">Total Clientes</p><p className="text-xl font-bold">{clientesMock.length}</p></div>
                <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-4"><p className="text-sm text-[var(--text-secondary)]">Ativos</p><p className="text-xl font-bold text-emerald-600">{clientesMock.filter(c => c.ativo).length}</p></div>
                <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-4"><p className="text-sm text-[var(--text-secondary)]">Total Compras</p><p className="text-xl font-bold text-indigo-600">{formatarMoeda(clientesMock.reduce((a, c) => a + c.totalCompras, 0))}</p></div>
                <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] p-4"><p className="text-sm text-[var(--text-secondary)]">Saldo Devedor</p><p className="text-xl font-bold text-red-600">{formatarMoeda(clientesMock.reduce((a, c) => a + c.saldoDevedor, 0))}</p></div>
            </div>

            <div className="flex gap-3"><div className="flex-1"><Input placeholder="Buscar por nome ou CPF/CNPJ..." value={busca} onChange={(e) => setBusca(e.target.value)} icone={<Search className="w-4 h-4" />} /></div><Button variante="secondary" icone={<Filter className="w-4 h-4" />}>Filtros</Button></div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtrados.map((cliente) => (
                    <div key={cliente.id} className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-5 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 animate-fade-in-up group">
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">{cliente.nome.charAt(0)}</div>
                                <div><p className="font-semibold text-[var(--text-primary)]">{cliente.nome}</p><p className="text-xs text-[var(--text-tertiary)]">{cliente.cpfCnpj}</p></div>
                            </div>
                            <Badge variante={cliente.ativo ? 'success' : 'danger'}>{cliente.ativo ? 'Ativo' : 'Inativo'}</Badge>
                        </div>
                        <div className="space-y-1.5 mb-4">
                            <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"><Mail className="w-3 h-3" />{cliente.email}</div>
                            <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"><Phone className="w-3 h-3" />{cliente.telefone}</div>
                            <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"><MapPin className="w-3 h-3" />{cliente.cidade}</div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--border-color)]">
                            <div className="text-center"><p className="text-xs text-[var(--text-tertiary)]">Compras</p><p className="text-sm font-bold text-indigo-600">{formatarMoeda(cliente.totalCompras)}</p></div>
                            <div className="text-center"><p className="text-xs text-[var(--text-tertiary)]">Pontos</p><p className="text-sm font-bold text-amber-600 flex items-center justify-center gap-1"><Star className="w-3 h-3" />{cliente.pontos}</p></div>
                            <div className="text-center"><p className="text-xs text-[var(--text-tertiary)]">Devedor</p><p className={`text-sm font-bold ${cliente.saldoDevedor > 0 ? 'text-red-600' : 'text-emerald-600'}`}>{formatarMoeda(cliente.saldoDevedor)}</p></div>
                        </div>
                        <div className="flex gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="flex-1 py-1.5 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors flex items-center justify-center gap-1"><Eye className="w-3 h-3" />Ver</button>
                            <button className="flex-1 py-1.5 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors flex items-center justify-center gap-1"><Edit className="w-3 h-3" />Editar</button>
                            <button className="flex-1 py-1.5 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors flex items-center justify-center gap-1"><ShoppingCart className="w-3 h-3" />Compras</button>
                        </div>
                    </div>
                ))}
            </div>

            <Modal aberto={modalAberto} onFechar={() => setModalAberto(false)} titulo={clienteSelecionado ? 'Editar Cliente' : 'Novo Cliente'} tamanho="lg">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalAberto(false) }}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input label="Nome" placeholder="Nome completo" required /><Input label="CPF/CNPJ" placeholder="000.000.000-00" />
                        <Input label="E-mail" type="email" placeholder="email@exemplo.com" /><Input label="Telefone" placeholder="(00) 00000-0000" />
                        <Input label="Cidade" placeholder="Cidade" /><Input label="Estado" placeholder="UF" />
                        <Input label="Limite de Crédito" type="number" placeholder="0,00" /><Input label="CEP" placeholder="00000-000" />
                    </div>
                    <div className="flex justify-end gap-2 pt-4 border-t border-[var(--border-color)]"><Button variante="secondary" type="button" onClick={() => setModalAberto(false)}>Cancelar</Button><Button type="submit">Salvar</Button></div>
                </form>
            </Modal>
        </div>
    )
}
