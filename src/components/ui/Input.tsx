'use client'

import { forwardRef, InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string
    erro?: string
    icone?: ReactNode
    iconeDireita?: ReactNode
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, erro, icone, iconeDireita, id, ...props }, ref) => {
        const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

        return (
            <div className="flex flex-col gap-1.5">
                {label && (
                    <label
                        htmlFor={inputId}
                        className="text-sm font-medium text-[var(--text-secondary)]"
                    >
                        {label}
                    </label>
                )}
                <div className="relative">
                    {icone && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]">
                            {icone}
                        </div>
                    )}
                    <input
                        ref={ref}
                        id={inputId}
                        className={cn(
                            'w-full h-10 rounded-xl border bg-[var(--bg-input)] text-[var(--text-primary)] text-sm',
                            'border-[var(--border-color)] placeholder:text-[var(--text-tertiary)]',
                            'focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500',
                            'transition-all duration-200',
                            'disabled:opacity-50 disabled:cursor-not-allowed',
                            icone ? 'pl-10' : 'pl-4',
                            iconeDireita ? 'pr-10' : 'pr-4',
                            erro && 'border-red-500 focus:ring-red-500/30 focus:border-red-500',
                            className
                        )}
                        {...props}
                    />
                    {iconeDireita && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]">
                            {iconeDireita}
                        </div>
                    )}
                </div>
                {erro && (
                    <p className="text-xs text-red-500 animate-fade-in">{erro}</p>
                )}
            </div>
        )
    }
)

Input.displayName = 'Input'
export default Input
