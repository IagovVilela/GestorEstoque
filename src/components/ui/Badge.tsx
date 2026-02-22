'use client'

import { cn } from '@/lib/utils'

interface BadgeProps {
    children: React.ReactNode
    variante?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'
    tamanho?: 'sm' | 'md'
    className?: string
}

const variantStyles = {
    default: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300',
    success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
    warning: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
    danger: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
    info: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
    neutral: 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]',
}

const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
}

export default function Badge({
    children,
    variante = 'default',
    tamanho = 'sm',
    className,
}: BadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex items-center font-medium rounded-full whitespace-nowrap',
                variantStyles[variante],
                sizeStyles[tamanho],
                className
            )}
        >
            {children}
        </span>
    )
}
