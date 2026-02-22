import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { gerarToken, verificarSenha, setAuthCookie } from '@/lib/auth'

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { email, senha } = body

        if (!email || !senha) {
            return NextResponse.json(
                { erro: 'Email e senha são obrigatórios' },
                { status: 400 }
            )
        }

        // Find user by email with profile and permissions
        const usuario = await prisma.usuario.findUnique({
            where: { email },
            include: {
                perfil: {
                    include: {
                        permissoes: {
                            include: {
                                permissao: true,
                            },
                        },
                    },
                },
                empresa: true,
            },
        })

        if (!usuario) {
            return NextResponse.json(
                { erro: 'Credenciais inválidas' },
                { status: 401 }
            )
        }

        if (!usuario.ativo) {
            return NextResponse.json(
                { erro: 'Usuário desativado. Contate o administrador.' },
                { status: 403 }
            )
        }

        // Verify password
        const senhaValida = await verificarSenha(senha, usuario.senhaHash)
        if (!senhaValida) {
            return NextResponse.json(
                { erro: 'Credenciais inválidas' },
                { status: 401 }
            )
        }

        // Generate JWT
        const token = await gerarToken({
            usuarioId: usuario.id,
            email: usuario.email,
            empresaId: usuario.empresaId,
            nome: usuario.nome,
        })

        // Build permissions list from profile
        const permissoes = usuario.perfil
            ? usuario.perfil.permissoes.map((pp) => `${pp.permissao.modulo}.${pp.permissao.acao}`)
            : []

        // Set auth cookie
        await setAuthCookie(token)

        return NextResponse.json({
            sucesso: true,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                empresa: usuario.empresa.nome,
                permissoes: [...new Set(permissoes)],
            },
        })
    } catch (error) {
        console.error('Erro no login:', error)
        return NextResponse.json(
            { erro: 'Erro interno do servidor' },
            { status: 500 }
        )
    }
}
