import prisma from './prisma'
import { AcaoAuditoria } from '@prisma/client'

interface AuditoriaParams {
    usuarioId?: string
    empresaId?: string
    entidade: string
    entidadeId: string
    acao: AcaoAuditoria
    campo?: string
    valorAnterior?: unknown
    valorNovo?: unknown
    metadados?: Record<string, unknown>
    ip?: string
}

export async function registrarAuditoria(params: AuditoriaParams) {
    return prisma.auditoriaLog.create({
        data: {
            usuarioId: params.usuarioId,
            empresaId: params.empresaId,
            entidade: params.entidade,
            entidadeId: params.entidadeId,
            acao: params.acao,
            campo: params.campo,
            valorAnterior: params.valorAnterior ? JSON.stringify(params.valorAnterior) : null,
            valorNovo: params.valorNovo ? JSON.stringify(params.valorNovo) : null,
            metadados: params.metadados ? JSON.parse(JSON.stringify(params.metadados)) : undefined,
            ip: params.ip,
        },
    })
}

export async function registrarAlteracoes(
    usuarioId: string,
    empresaId: string,
    entidade: string,
    entidadeId: string,
    anterior: Record<string, unknown>,
    novo: Record<string, unknown>,
    ip?: string
) {
    const alteracoes: Promise<unknown>[] = []

    for (const campo of Object.keys(novo)) {
        if (JSON.stringify(anterior[campo]) !== JSON.stringify(novo[campo])) {
            alteracoes.push(
                registrarAuditoria({
                    usuarioId,
                    empresaId,
                    entidade,
                    entidadeId,
                    acao: 'ATUALIZAR',
                    campo,
                    valorAnterior: anterior[campo],
                    valorNovo: novo[campo],
                    ip,
                })
            )
        }
    }

    await Promise.all(alteracoes)
}
