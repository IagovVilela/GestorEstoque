'use client'

import { cn } from '@/lib/utils'

interface SkeletonProps {
    className?: string
    linhas?: number
}

export function Skeleton({ className }: { className?: string }) {
    return (
        <div
            className={cn(
                'animate-shimmer rounded-lg',
                className
            )}
        />
    )
}

export function SkeletonCard({ className }: { className?: string }) {
    return (
        <div className={cn('p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]', className)}>
            <div className="flex items-center justify-between mb-4">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-8 w-8 rounded-lg" />
            </div>
            <Skeleton className="h-8 w-32 mb-2" />
            <Skeleton className="h-3 w-20" />
        </div>
    )
}

export function SkeletonTabela({ linhas = 5 }: SkeletonProps) {
    return (
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] overflow-hidden">
            <div className="p-4 border-b border-[var(--border-color)]">
                <div className="flex gap-4">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-16" />
                </div>
            </div>
            {Array.from({ length: linhas }).map((_, i) => (
                <div key={i} className="p-4 border-b border-[var(--border-color)] last:border-0">
                    <div className="flex gap-4 items-center">
                        <Skeleton className="h-4 w-40" />
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-16" />
                    </div>
                </div>
            ))}
        </div>
    )
}

export function SkeletonDashboard() {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <SkeletonCard key={i} />
                ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
                    <Skeleton className="h-5 w-40 mb-4" />
                    <Skeleton className="h-64 w-full rounded-xl" />
                </div>
                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
                    <Skeleton className="h-5 w-40 mb-4" />
                    <Skeleton className="h-64 w-full rounded-xl" />
                </div>
            </div>
        </div>
    )
}
