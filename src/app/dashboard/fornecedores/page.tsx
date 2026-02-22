'use client'

import { useState } from 'react'
import { Truck, Plus, Search, Filter, Eye, Edit, Package, Mail, Phone, MapPin } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import { formatarMoeda } from '@/lib/utils'

const fornecedoresMock = [
    { id: '1', nome: 'Distribuidora TechWorld', cnpj: '12.345.678/0001-90', email: 'contato@techworld.com', telefone: '(11) 3333-1234', cidade: 'São Paulo', contato: 'Roberto Dias', produtos: 15, totalCompras: 245000, ativo: true },
    { id: '2', nome: 'ABC Materiais', cnpj: '98.765.432/0001-10', email: 'vendas@abcmateriais.com', telefone: '(21) 3333-5678', cidade: 'Rio de Janeiro', contato: 'Carla Mendes', produtos: 8, totalCompras: 89000, ativo: true },
    { id: '3', nome: 'Mega Importação', cnpj: '45.678.901/0001-23', email: 'compras@megaimport.com', telefone: '(11) 3333-9012', cidade: 'São Paulo', contato: 'Fábio Santos', produtos: 23, totalCompras: 567000, ativo: true },
    { id: '4', nome: 'Nacional Distribuições', cnpj: '11.222.333/0001-44', email: 'sac@nacional.com', telefone: '(31) 3333-3456', cidade: 'Belo Horizonte', contato: 'Luana Ferreira', produtos: 5, totalCompras: 34000, ativo: false },
]

export default function FornecedoresPage() {
    const [busca, setBusca] = useState('')
    const [modalAberto, setModalAberto] = useState(false)

    const filtrados = fornecedoresMock.filter(f => f.nome.toLowerCase().includes(busca.toLowerCase()) || f.cnpj.includes(busca))

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
                <div><h1 className="text-2xl font-bold text-[var(--text-primary)]">Fornecedores</h1><p className="text-sm text-[var(--text-secondary)] mt-1">Gerencie seus fornecedores</p></div>
                <Button onClick={() => setModalAberto(true)} icone={<Plus className="w-4 h-4" />} tamanho="sm">Novo Fornecedor</Button>
            </div>

            <div className="flex gap-3"><div className="flex-1"><Input placeholder="Buscar por nome ou CNPJ..." value={busca} onChange={(e) => setBusca(e.target.value)} icone={<Search className="w-4 h-4" />} /></div><Button variante="secondary" icone={<Filter className="w-4 h-4" />}>Filtros</Button></div>

            <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] overflow-hidden animate-fade-in-up">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead><tr className="border-b border-[var(--border-color)]">
                            <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase">Fornecedor</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase hidden md:table-cell">Contato</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase hidden sm:table-cell">Cidade</th>
                            <th className="text-center px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase hidden lg:table-cell">Produtos</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase">Total Compras</th>
                            <th className="text-center px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase">Status</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase">Ações</th>
                        </tr></thead>
                        <tbody>
                            {filtrados.map((f) => (
                                <tr key={f.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-hover)] transition-colors group">
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-purple-50 dark:bg-purple-950 flex items-center justify-center"><Truck className="w-4 h-4 text-purple-600" /></div>
                                            <div><p className="text-sm font-medium text-[var(--text-primary)]">{f.nome}</p><p className="text-xs text-[var(--text-tertiary)]">{f.cnpj}</p></div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 hidden md:table-cell"><p className="text-sm text-[var(--text-secondary)]">{f.contato}</p><p className="text-xs text-[var(--text-tertiary)]">{f.email}</p></td>
                                    <td className="px-4 py-3 hidden sm:table-cell text-sm text-[var(--text-secondary)]">{f.cidade}</td>
                                    <td className="px-4 py-3 text-center hidden lg:table-cell"><Badge variante="default">{f.produtos}</Badge></td>
                                    <td className="px-4 py-3 text-right text-sm font-semibold text-[var(--text-primary)]">{formatarMoeda(f.totalCompras)}</td>
                                    <td className="px-4 py-3 text-center"><Badge variante={f.ativo ? 'success' : 'danger'}>{f.ativo ? 'Ativo' : 'Inativo'}</Badge></td>
                                    <td className="px-4 py-3 text-right">
                                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-1.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"><Eye className="w-4 h-4" /></button>
                                            <button className="p-1.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"><Edit className="w-4 h-4" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal aberto={modalAberto} onFechar={() => setModalAberto(false)} titulo="Novo Fornecedor" tamanho="lg">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalAberto(false) }}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input label="Razão Social" placeholder="Nome da empresa" required /><Input label="CNPJ" placeholder="00.000.000/0001-00" />
                        <Input label="E-mail" type="email" placeholder="contato@empresa.com" /><Input label="Telefone" placeholder="(00) 0000-0000" />
                        <Input label="Contato" placeholder="Nome do contato" /><Input label="Cidade" placeholder="Cidade" />
                    </div>
                    <div className="flex justify-end gap-2 pt-4 border-t border-[var(--border-color)]"><Button variante="secondary" type="button" onClick={() => setModalAberto(false)}>Cancelar</Button><Button type="submit">Salvar</Button></div>
                </form>
            </Modal>
        </div>
    )
}
