'use client'

import { PackageOpen } from 'lucide-react'
import { cn } from '@/lib/utils'
import Button from './Button'

interface EstadoVazioProps {
    icone?: React.ReactNode
    titulo: string
    descricao?: string
    acaoPrimaria?: {
        label: string
        onClick: () => void
    }
    className?: string
}

export default function EstadoVazio({
    icone,
    titulo,
    descricao,
    acaoPrimaria,
    className,
}: EstadoVazioProps) {
    return (
        <div
            className={cn(
                'flex flex-col items-center justify-center py-16 px-6 animate-fade-in-up',
                className
            )}
        >
            <div className="w-16 h-16 rounded-2xl bg-[var(--bg-tertiary)] flex items-center justify-center mb-4">
                {icone || (
                    <PackageOpen className="w-8 h-8 text-[var(--text-tertiary)]" />
                )}
            </div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">
                {titulo}
            </h3>
            {descricao && (
                <p className="text-sm text-[var(--text-secondary)] text-center max-w-sm mb-4">
                    {descricao}
                </p>
            )}
            {acaoPrimaria && (
                <Button onClick={acaoPrimaria.onClick} tamanho="sm">
                    {acaoPrimaria.label}
                </Button>
            )}
        </div>
    )
}
