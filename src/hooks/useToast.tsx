'use client'

import { createContext, useContext, useState, ReactNode, useCallback } from 'react'

export interface Toast {
    id: string
    tipo: 'sucesso' | 'erro' | 'aviso' | 'info'
    titulo: string
    mensagem?: string
    duracao?: number
}

interface ToastContextType {
    toasts: Toast[]
    adicionarToast: (toast: Omit<Toast, 'id'>) => void
    removerToast: (id: string) => void
}

const ToastContext = createContext<ToastContextType>({
    toasts: [],
    adicionarToast: () => { },
    removerToast: () => { },
})

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([])

    const removerToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
    }, [])

    const adicionarToast = useCallback(
        (toast: Omit<Toast, 'id'>) => {
            const id = Math.random().toString(36).substring(7)
            setToasts((prev) => [...prev, { ...toast, id }])
            setTimeout(() => {
                removerToast(id)
            }, toast.duracao || 4000)
        },
        [removerToast]
    )

    return (
        <ToastContext.Provider value={{ toasts, adicionarToast, removerToast }}>
            {children}
        </ToastContext.Provider>
    )
}

export const useToast = () => useContext(ToastContext)
