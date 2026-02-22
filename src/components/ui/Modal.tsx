'use client'

import { useEffect, useRef, ReactNode } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ModalProps {
    aberto: boolean
    onFechar: () => void
    titulo?: string
    children: ReactNode
    tamanho?: 'sm' | 'md' | 'lg' | 'xl'
    className?: string
}

const sizeStyles = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
}

export default function Modal({
    aberto,
    onFechar,
    titulo,
    children,
    tamanho = 'md',
    className,
}: ModalProps) {
    const overlayRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onFechar()
        }

        if (aberto) {
            document.addEventListener('keydown', handleEsc)
            document.body.style.overflow = 'hidden'
        }

        return () => {
            document.removeEventListener('keydown', handleEsc)
            document.body.style.overflow = ''
        }
    }, [aberto, onFechar])

    if (!aberto) return null

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={(e) => {
                if (e.target === overlayRef.current) onFechar()
            }}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

            {/* Modal Content */}
            <div
                className={cn(
                    'relative w-full bg-[var(--bg-card)] rounded-2xl shadow-xl animate-scale-in',
                    'border border-[var(--border-color)]',
                    'max-h-[90vh] flex flex-col',
                    sizeStyles[tamanho],
                    className
                )}
            >
                {/* Header */}
                {titulo && (
                    <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-color)]">
                        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                            {titulo}
                        </h2>
                        <button
                            onClick={onFechar}
                            className="p-1.5 rounded-lg text-[var(--text-tertiary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-all duration-200"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                )}

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-6">{children}</div>
            </div>
        </div>
    )
}
