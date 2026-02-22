'use client'

import { useState } from 'react'
import { Shield, Plus, Search, Edit, Trash2, User, Key, Eye, EyeOff, Check } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'

const usuariosMock = [
    { id: '1', nome: 'Administrador', email: 'admin@gestaopro.com', perfil: 'Administrador', ativo: true, ultimoAcesso: '2024-01-15T14:30:00' },
    { id: '2', nome: 'Operador PDV 1', email: 'operador1@gestaopro.com', perfil: 'Operador', ativo: true, ultimoAcesso: '2024-01-15T13:00:00' },
    { id: '3', nome: 'Gerente Financeiro', email: 'financeiro@gestaopro.com', perfil: 'Gerente', ativo: true, ultimoAcesso: '2024-01-14T18:00:00' },
    { id: '4', nome: 'Estoquista', email: 'estoque@gestaopro.com', perfil: 'Estoquista', ativo: false, ultimoAcesso: '2024-01-10T09:00:00' },
]

const perfisMock = [
    { nome: 'Administrador', permissoes: ['Todas'], nivel: 99 },
    { nome: 'Gerente', permissoes: ['Produtos', 'Estoque', 'Vendas', 'Financeiro', 'Relatórios', 'Clientes', 'Fornecedores'], nivel: 50 },
    { nome: 'Operador', permissoes: ['Vendas', 'Produtos (leitura)', 'Clientes'], nivel: 20 },
    { nome: 'Estoquista', permissoes: ['Estoque', 'Produtos (leitura)'], nivel: 10 },
]

export default function UsuariosPage() {
    const [modalUsuario, setModalUsuario] = useState(false)
    const [modalPerfil, setModalPerfil] = useState(false)
    const [abaAtiva, setAbaAtiva] = useState<'usuarios' | 'perfis'>('usuarios')
    const [busca, setBusca] = useState('')

    const filtrados = usuariosMock.filter(u => u.nome.toLowerCase().includes(busca.toLowerCase()) || u.email.includes(busca))

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
                <div><h1 className="text-2xl font-bold text-[var(--text-primary)]">Usuários e Permissões</h1><p className="text-sm text-[var(--text-secondary)] mt-1">Controle de acesso e perfis</p></div>
                <div className="flex gap-2">
                    <Button variante="secondary" tamanho="sm" onClick={() => setModalPerfil(true)} icone={<Key className="w-4 h-4" />}>Novo Perfil</Button>
                    <Button tamanho="sm" onClick={() => setModalUsuario(true)} icone={<Plus className="w-4 h-4" />}>Novo Usuário</Button>
                </div>
            </div>

            <div className="flex items-center gap-1 bg-[var(--bg-tertiary)] rounded-xl p-1 w-fit">
                <button onClick={() => setAbaAtiva('usuarios')} className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${abaAtiva === 'usuarios' ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-secondary)]'}`}>👤 Usuários</button>
                <button onClick={() => setAbaAtiva('perfis')} className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${abaAtiva === 'perfis' ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-secondary)]'}`}>🔑 Perfis de Acesso</button>
            </div>

            {abaAtiva === 'usuarios' ? (
                <>
                    <Input placeholder="Buscar usuários..." value={busca} onChange={(e) => setBusca(e.target.value)} icone={<Search className="w-4 h-4" />} />
                    <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] overflow-hidden animate-fade-in-up">
                        <table className="w-full">
                            <thead><tr className="border-b border-[var(--border-color)]">
                                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase">Usuário</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase hidden md:table-cell">Perfil</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase hidden lg:table-cell">Último Acesso</th>
                                <th className="text-center px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase">Status</th>
                                <th className="text-right px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] uppercase">Ações</th>
                            </tr></thead>
                            <tbody>
                                {filtrados.map((u) => (
                                    <tr key={u.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-hover)] transition-colors group">
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">{u.nome.charAt(0)}</div>
                                                <div><p className="text-sm font-medium text-[var(--text-primary)]">{u.nome}</p><p className="text-xs text-[var(--text-tertiary)]">{u.email}</p></div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 hidden md:table-cell"><Badge variante="default">{u.perfil}</Badge></td>
                                        <td className="px-4 py-3 hidden lg:table-cell text-sm text-[var(--text-secondary)]">{new Date(u.ultimoAcesso).toLocaleString('pt-BR')}</td>
                                        <td className="px-4 py-3 text-center"><Badge variante={u.ativo ? 'success' : 'danger'}>{u.ativo ? 'Ativo' : 'Inativo'}</Badge></td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-1.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"><Edit className="w-4 h-4" /></button>
                                                <button className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 text-[var(--text-tertiary)] hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 stagger-children">
                    {perfisMock.map((p) => (
                        <div key={p.nome} className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-5 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center"><Shield className="w-5 h-5 text-indigo-600" /></div>
                                <div><p className="font-semibold text-[var(--text-primary)]">{p.nome}</p><p className="text-xs text-[var(--text-tertiary)]">Nível {p.nivel}</p></div>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {p.permissoes.map((perm) => (<Badge key={perm} variante="neutral" tamanho="sm">{perm}</Badge>))}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <Modal aberto={modalUsuario} onFechar={() => setModalUsuario(false)} titulo="Novo Usuário">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalUsuario(false) }}>
                    <Input label="Nome" placeholder="Nome completo" required />
                    <Input label="E-mail" type="email" placeholder="email@empresa.com" required />
                    <Input label="Senha" type="password" placeholder="••••••••" required />
                    <div className="flex justify-end gap-2 pt-4 border-t border-[var(--border-color)]"><Button variante="secondary" type="button" onClick={() => setModalUsuario(false)}>Cancelar</Button><Button type="submit">Criar</Button></div>
                </form>
            </Modal>

            <Modal aberto={modalPerfil} onFechar={() => setModalPerfil(false)} titulo="Novo Perfil de Acesso">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalPerfil(false) }}>
                    <Input label="Nome do Perfil" placeholder="Ex: Supervisor" required />
                    <Input label="Nível de Acesso" type="number" placeholder="0-99" required />
                    <div className="flex justify-end gap-2 pt-4 border-t border-[var(--border-color)]"><Button variante="secondary" type="button" onClick={() => setModalPerfil(false)}>Cancelar</Button><Button type="submit">Criar</Button></div>
                </form>
            </Modal>
        </div>
    )
}
