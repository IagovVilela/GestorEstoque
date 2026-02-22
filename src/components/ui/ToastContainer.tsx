'use client'

import { useToast } from '@/hooks/useToast'
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react'

const iconMap = {
    sucesso: CheckCircle,
    erro: XCircle,
    aviso: AlertTriangle,
    info: Info,
}

const colorMap = {
    sucesso: 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950 dark:border-emerald-800 dark:text-emerald-200',
    erro: 'bg-red-50 border-red-200 text-red-800 dark:bg-red-950 dark:border-red-800 dark:text-red-200',
    aviso: 'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-950 dark:border-amber-800 dark:text-amber-200',
    info: 'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-950 dark:border-blue-800 dark:text-blue-200',
}

const iconColorMap = {
    sucesso: 'text-emerald-500',
    erro: 'text-red-500',
    aviso: 'text-amber-500',
    info: 'text-blue-500',
}

export default function ToastContainer() {
    const { toasts, removerToast } = useToast()

    if (toasts.length === 0) return null

    return (
        <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full">
            {toasts.map((toast) => {
                const Icon = iconMap[toast.tipo]
                return (
                    <div
                        key={toast.id}
                        className={`animate-slide-in-right flex items-start gap-3 p-4 rounded-xl border shadow-lg ${colorMap[toast.tipo]}`}
                    >
                        <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${iconColorMap[toast.tipo]}`} />
                        <div className="flex-1 min-w-0">
                            <p className="font-semibold text-sm">{toast.titulo}</p>
                            {toast.mensagem && (
                                <p className="text-sm opacity-80 mt-0.5">{toast.mensagem}</p>
                            )}
                        </div>
                        <button
                            onClick={() => removerToast(toast.id)}
                            className="flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                )
            })}
        </div>
    )
}
