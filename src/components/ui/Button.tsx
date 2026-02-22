'use client'

import { Loader2 } from 'lucide-react'
import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variante?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success'
    tamanho?: 'sm' | 'md' | 'lg'
    carregando?: boolean
    icone?: React.ReactNode
}

const variantStyles = {
    primary:
        'bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800 shadow-sm hover:shadow-md',
    secondary:
        'bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-color)] hover:bg-[var(--bg-hover)] shadow-sm',
    ghost:
        'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]',
    danger:
        'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-sm',
    success:
        'bg-emerald-600 text-white hover:bg-emerald-700 active:bg-emerald-800 shadow-sm',
}

const sizeStyles = {
    sm: 'h-8 px-3 text-xs gap-1.5 rounded-lg',
    md: 'h-10 px-4 text-sm gap-2 rounded-xl',
    lg: 'h-12 px-6 text-base gap-2 rounded-xl',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            className,
            variante = 'primary',
            tamanho = 'md',
            carregando = false,
            icone,
            children,
            disabled,
            ...props
        },
        ref
    ) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center font-medium transition-all duration-200 focus-ring select-none',
                    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
                    'transform active:scale-[0.98]',
                    variantStyles[variante],
                    sizeStyles[tamanho],
                    className
                )}
                disabled={disabled || carregando}
                {...props}
            >
                {carregando ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                    icone
                )}
                {children}
            </button>
        )
    }
)

Button.displayName = 'Button'
export default Button
