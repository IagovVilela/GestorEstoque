import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'
import bcrypt from 'bcryptjs'

async function main() {
    const connectionString = process.env.DATABASE_URL
    if (!connectionString) {
        throw new Error('DATABASE_URL is not set')
    }

    const pool = new Pool({ connectionString })
    const adapter = new PrismaPg(pool)
    const prisma = new PrismaClient({ adapter })

    console.log('Iniciando seed...')

    // 1. Criar Empresa
    const empresa = await prisma.empresa.upsert({
        where: { id: 'default-empresa' },
        update: {},
        create: {
            id: 'default-empresa',
            nome: 'GestãoPro Demo',
            razaoSocial: 'GestãoPro Sistemas Ltda',
            cnpj: '12345678000199',
            plano: 'premium',
        },
    })

    // 2. Criar Filial
    const filial = await prisma.filial.upsert({
        where: { empresaId_codigo: { empresaId: empresa.id, codigo: '001' } },
        update: {},
        create: {
            empresaId: empresa.id,
            nome: 'Matriz',
            codigo: '001',
            principal: true,
        },
    })

    // 3. Criar Permissões Base
    const modulos = ['produtos', 'estoque', 'vendas', 'financeiro', 'clientes', 'fornecedores', 'relatorios', 'usuarios', 'auditoria', 'configuracoes']
    const acoes = ['visualizar', 'criar', 'editar', 'deletar', 'exportar']

    const permissoesData = []
    for (const modulo of modulos) {
        for (const acao of acoes) {
            permissoesData.push({ modulo, acao, descricao: `${acao} em ${modulo}` })
        }
    }

    for (const p of permissoesData) {
        await prisma.permissao.upsert({
            where: { modulo_acao: { modulo: p.modulo, acao: p.acao } },
            update: {},
            create: p,
        })
    }

    const todasPermissoes = await prisma.permissao.findMany()

    // 4. Criar Perfil Administrador
    const perfilAdmin = await prisma.perfil.upsert({
        where: { empresaId_nome: { empresaId: empresa.id, nome: 'Administrador' } },
        update: {},
        create: {
            empresaId: empresa.id,
            nome: 'Administrador',
            descricao: 'Acesso total ao sistema',
            nivel: 100,
        },
    })

    // 5. Vincular todas as permissões ao perfil Admin
    for (const p of todasPermissoes) {
        await prisma.perfilPermissao.upsert({
            where: { perfilId_permissaoId: { perfilId: perfilAdmin.id, permissaoId: p.id } },
            update: {},
            create: {
                perfilId: perfilAdmin.id,
                permissaoId: p.id,
            },
        })
    }

    // 6. Criar Usuário Admin
    const senhaHash = await bcrypt.hash('admin123', 12)
    await prisma.usuario.upsert({
        where: { email: 'admin@gestaopro.com' },
        update: {
            senhaHash,
            perfilId: perfilAdmin.id,
        },
        create: {
            empresaId: empresa.id,
            perfilId: perfilAdmin.id,
            nome: 'Administrador Master',
            email: 'admin@gestaopro.com',
            senhaHash,
            ativo: true,
        },
    })

    console.log('Seed finalizado com sucesso!')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
