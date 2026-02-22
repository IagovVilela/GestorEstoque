import prisma from './prisma'
import { TipoMovimentacao } from '@prisma/client'

interface MovimentacaoParams {
    produtoId: string
    filialId: string
    loteId?: string
    usuarioId: string
    tipo: TipoMovimentacao
    quantidade: number
    custoUnitario?: number
    documentoTipo?: string
    documentoId?: string
    origemTipo?: string
    origemId?: string
    motivo?: string
    observacao?: string
    estornoDeId?: string
    ip?: string
}

/**
 * Registra uma movimentação de estoque de forma atômica.
 * Funciona como um "extrato bancário do estoque" — registros são IMUTÁVEIS.
 * Nunca deletar ou atualizar registros de movimentação.
 */
export async function registrarMovimentacao(params: MovimentacaoParams) {
    return prisma.$transaction(async (tx) => {
        // buscar ou criar registros de estoque
        let estoque = await tx.estoque.findFirst({
            where: {
                produtoId: params.produtoId,
                filialId: params.filialId,
                localizacaoId: null,
            },
        })

        if (!estoque) {
            estoque = await tx.estoque.create({
                data: {
                    produtoId: params.produtoId,
                    filialId: params.filialId,
                    quantidade: 0,
                },
            })
        }

        const saldoAnterior = estoque.quantidade
        let novoSaldo = saldoAnterior

        // calcular novo saldo com base no tipo de movimentação
        const tiposEntrada: TipoMovimentacao[] = [
            'ENTRADA',
            'TRANSFERENCIA_ENTRADA',
            'AJUSTE_POSITIVO',
            'DEVOLUCAO',
            'ESTORNO',
        ]

        const tiposSaida: TipoMovimentacao[] = [
            'SAIDA',
            'TRANSFERENCIA_SAIDA',
            'AJUSTE_NEGATIVO',
            'CANCELAMENTO',
            'VENDA',
        ]

        if (tiposEntrada.includes(params.tipo)) {
            novoSaldo = saldoAnterior + params.quantidade
        } else if (tiposSaida.includes(params.tipo)) {
            if (saldoAnterior < params.quantidade && params.tipo === 'VENDA') {
                throw new Error(
                    `Estoque insuficiente. Disponível: ${saldoAnterior}, Solicitado: ${params.quantidade}`
                )
            }
            novoSaldo = saldoAnterior - params.quantidade
        }

        // atualizar saldo do estoque
        await tx.estoque.update({
            where: { id: estoque.id },
            data: { quantidade: novoSaldo },
        })

        // criar registro imutável de movimentação (ledger)
        const movimentacao = await tx.estoqueMovimentacao.create({
            data: {
                produtoId: params.produtoId,
                filialId: params.filialId,
                loteId: params.loteId,
                usuarioId: params.usuarioId,
                tipo: params.tipo,
                quantidade: params.quantidade,
                saldoAnterior,
                saldoPosterior: novoSaldo,
                custoUnitario: params.custoUnitario,
                documentoTipo: params.documentoTipo,
                documentoId: params.documentoId,
                origemTipo: params.origemTipo,
                origemId: params.origemId,
                motivo: params.motivo,
                observacao: params.observacao,
                estornoDeId: params.estornoDeId,
                ip: params.ip,
            },
        })

        // atualizar lote se aplicável
        if (params.loteId) {
            if (tiposEntrada.includes(params.tipo)) {
                await tx.estoqueLote.update({
                    where: { id: params.loteId },
                    data: {
                        quantidadeAtual: { increment: params.quantidade },
                    },
                })
            } else if (tiposSaida.includes(params.tipo)) {
                await tx.estoqueLote.update({
                    where: { id: params.loteId },
                    data: {
                        quantidadeAtual: { decrement: params.quantidade },
                    },
                })
            }
        }

        return movimentacao
    })
}

/**
 * Estorna uma movimentação existente.
 * Cria uma movimentação inversa — nunca exclui a original.
 */
export async function estornarMovimentacao(
    movimentacaoId: string,
    usuarioId: string,
    motivo: string,
    ip?: string
) {
    const original = await prisma.estoqueMovimentacao.findUnique({
        where: { id: movimentacaoId },
    })

    if (!original) {
        throw new Error('Movimentação não encontrada')
    }

    // verificar se já foi estornada
    const estornoExistente = await prisma.estoqueMovimentacao.findFirst({
        where: { estornoDeId: movimentacaoId },
    })

    if (estornoExistente) {
        throw new Error('Esta movimentação já foi estornada')
    }

    return registrarMovimentacao({
        produtoId: original.produtoId,
        filialId: original.filialId,
        loteId: original.loteId || undefined,
        usuarioId,
        tipo: 'ESTORNO',
        quantidade: original.quantidade,
        custoUnitario: original.custoUnitario || undefined,
        documentoTipo: 'ESTORNO',
        documentoId: original.id,
        motivo,
        estornoDeId: original.id,
        ip,
    })
}
