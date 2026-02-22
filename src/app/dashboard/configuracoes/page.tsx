'use client'

import { useState } from 'react'
import { Settings, Building2, MapPin, Puzzle, Globe, Palette, Save, Check } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Badge from '@/components/ui/Badge'

const modulosDisponiveis = [
    { id: 'produtos', nome: 'Produtos', descricao: 'Catálogo de produtos, variações, categorias', ativo: true },
    { id: 'estoque', nome: 'Estoque', descricao: 'Controle de entrada, saída, transferência, ledger', ativo: true },
    { id: 'vendas', nome: 'Vendas / PDV', descricao: 'Ponto de venda, carrinho, pagamentos', ativo: true },
    { id: 'financeiro', nome: 'Financeiro', descricao: 'Contas a pagar/receber, fluxo de caixa', ativo: true },
    { id: 'clientes', nome: 'Clientes', descricao: 'Cadastro, fidelidade, limite de crédito', ativo: true },
    { id: 'fornecedores', nome: 'Fornecedores', descricao: 'Cadastro, produtos vinculados', ativo: true },
    { id: 'relatorios', nome: 'Relatórios', descricao: 'KPIs, curva ABC, giro de estoque', ativo: true },
    { id: 'usuarios', nome: 'Usuários', descricao: 'Permissões, perfis de acesso', ativo: true },
    { id: 'auditoria', nome: 'Auditoria', descricao: 'Logs de alteração, rastreabilidade', ativo: true },
    { id: 'lotes', nome: 'Controle por Lote', descricao: 'Rastreabilidade por lote e validade', ativo: false },
    { id: 'multifilial', nome: 'Multi-filial', descricao: 'Gestão de múltiplas filiais', ativo: false },
    { id: 'integracao', nome: 'Integrações', descricao: 'API pública, webhooks, integrações', ativo: false },
]

export default function ConfiguracoesPage() {
    const [abaAtiva, setAbaAtiva] = useState<'empresa' | 'modulos' | 'sistema'>('empresa')
    const [modulos, setModulos] = useState(modulosDisponiveis)
    const [salvo, setSalvo] = useState(false)

    const toggleModulo = (id: string) => {
        setModulos((prev) => prev.map((m) => m.id === id ? { ...m, ativo: !m.ativo } : m))
    }

    const salvar = () => {
        setSalvo(true)
        setTimeout(() => setSalvo(false), 2000)
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
                <div><h1 className="text-2xl font-bold text-[var(--text-primary)]">Configurações</h1><p className="text-sm text-[var(--text-secondary)] mt-1">Configurações do sistema e da empresa</p></div>
                <Button onClick={salvar} icone={salvo ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />} variante={salvo ? 'success' : 'primary'} tamanho="sm">
                    {salvo ? 'Salvo!' : 'Salvar Alterações'}
                </Button>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 bg-[var(--bg-tertiary)] rounded-xl p-1 w-fit">
                {[
                    { id: 'empresa' as const, label: '🏢 Empresa', icone: Building2 },
                    { id: 'modulos' as const, label: '🧩 Módulos', icone: Puzzle },
                    { id: 'sistema' as const, label: '⚙️ Sistema', icone: Settings },
                ].map((aba) => (
                    <button key={aba.id} onClick={() => setAbaAtiva(aba.id)} className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${abaAtiva === aba.id ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>{aba.label}</button>
                ))}
            </div>

            {abaAtiva === 'empresa' && (
                <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 animate-fade-in-up space-y-6">
                    <h3 className="text-base font-semibold text-[var(--text-primary)] flex items-center gap-2"><Building2 className="w-5 h-5 text-indigo-500" /> Dados da Empresa</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input label="Nome Fantasia" defaultValue="Minha Empresa" /><Input label="Razão Social" defaultValue="Empresa LTDA" />
                        <Input label="CNPJ" defaultValue="12.345.678/0001-90" /><Input label="E-mail" defaultValue="contato@empresa.com" type="email" />
                        <Input label="Telefone" defaultValue="(11) 3333-1234" /><Input label="CEP" defaultValue="01000-000" />
                        <Input label="Cidade" defaultValue="São Paulo" /><Input label="Estado" defaultValue="SP" />
                    </div>
                    <div className="pt-4 border-t border-[var(--border-color)]">
                        <h4 className="text-sm font-medium text-[var(--text-secondary)] mb-3 flex items-center gap-2"><MapPin className="w-4 h-4" /> Filiais</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {[{ nome: 'Matriz — São Paulo', principal: true }, { nome: 'Filial 2 — Rio de Janeiro', principal: false }].map((f) => (
                                <div key={f.nome} className="flex items-center gap-3 p-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]">
                                    <MapPin className="w-4 h-4 text-indigo-500" />
                                    <span className="text-sm text-[var(--text-primary)]">{f.nome}</span>
                                    {f.principal && <Badge variante="default" tamanho="sm">Principal</Badge>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {abaAtiva === 'modulos' && (
                <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 animate-fade-in-up space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-base font-semibold text-[var(--text-primary)] flex items-center gap-2"><Puzzle className="w-5 h-5 text-indigo-500" /> Módulos do Sistema</h3>
                        <Badge variante="default">{modulos.filter(m => m.ativo).length} ativos</Badge>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)]">Ative ou desative módulos conforme as necessidades da sua empresa. Cada módulo é independente.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {modulos.map((modulo) => (
                            <div key={modulo.id} className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer hover:-translate-y-0.5 ${modulo.ativo ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30' : 'border-[var(--border-color)] opacity-60'}`} onClick={() => toggleModulo(modulo.id)}>
                                <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${modulo.ativo ? 'bg-indigo-600 border-indigo-600' : 'border-[var(--border-color)]'}`}>
                                    {modulo.ativo && <Check className="w-3 h-3 text-white" />}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-[var(--text-primary)]">{modulo.nome}</p>
                                    <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{modulo.descricao}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {abaAtiva === 'sistema' && (
                <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 animate-fade-in-up space-y-6">
                    <h3 className="text-base font-semibold text-[var(--text-primary)] flex items-center gap-2"><Settings className="w-5 h-5 text-indigo-500" /> Preferências do Sistema</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-xl border border-[var(--border-color)]">
                            <div className="flex items-center gap-3"><Globe className="w-5 h-5 text-[var(--text-tertiary)]" /><div><p className="text-sm font-medium text-[var(--text-primary)]">Idioma</p><p className="text-xs text-[var(--text-tertiary)]">Idioma da interface</p></div></div>
                            <Badge variante="default">Português (BR)</Badge>
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-xl border border-[var(--border-color)]">
                            <div className="flex items-center gap-3"><span className="text-lg">💰</span><div><p className="text-sm font-medium text-[var(--text-primary)]">Moeda</p><p className="text-xs text-[var(--text-tertiary)]">Moeda padrão do sistema</p></div></div>
                            <Badge variante="default">BRL (R$)</Badge>
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-xl border border-[var(--border-color)]">
                            <div className="flex items-center gap-3"><Palette className="w-5 h-5 text-[var(--text-tertiary)]" /><div><p className="text-sm font-medium text-[var(--text-primary)]">Tema</p><p className="text-xs text-[var(--text-tertiary)]">Aparência do sistema</p></div></div>
                            <Badge variante="default">Automático</Badge>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
