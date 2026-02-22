import { type ClassValue, clsx } from 'clsx'

export function cn(...inputs: ClassValue[]) {
    return clsx(inputs)
}

export function formatarMoeda(valor: number): string {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(valor)
}

export function formatarData(data: Date | string): string {
    return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    }).format(new Date(data))
}

export function formatarDataHora(data: Date | string): string {
    return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(data))
}

export function formatarNumero(valor: number): string {
    return new Intl.NumberFormat('pt-BR').format(valor)
}

export function gerarSKU(prefixo: string, numero: number): string {
    return `${prefixo.toUpperCase()}-${String(numero).padStart(6, '0')}`
}

export function calcularMargem(custo: number, precoVenda: number): number {
    if (custo === 0) return 0
    return ((precoVenda - custo) / custo) * 100
}

export function calcularPrecoVenda(custo: number, margem: number): number {
    return custo * (1 + margem / 100)
}

export function slugify(text: string): string {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '')
}

export function truncar(texto: string, maxLength: number): string {
    if (texto.length <= maxLength) return texto
    return texto.slice(0, maxLength) + '...'
}

export function debounce<T extends (...args: unknown[]) => unknown>(
    fn: T,
    delay: number
): (...args: Parameters<T>) => void {
    let timeoutId: ReturnType<typeof setTimeout>
    return (...args: Parameters<T>) => {
        clearTimeout(timeoutId)
        timeoutId = setTimeout(() => fn(...args), delay)
    }
}
