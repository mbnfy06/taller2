
import { cn } from "@/lib/utils";

const Skeleton = ({ className, ...props }) => {
    return (
        <div
            className={cn("animate-pulse rounded-md bg-neutral-800/50", className)}
            {...props}
        />
    )
}

export default function ServicesSkeleton() {
    return (
        <section className="relative py-24 lg:py-32 bg-brand-black/95">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Skeleton */}
                <div className="text-center mb-16 lg:mb-24 space-y-4">
                    <Skeleton className="h-4 w-32 mx-auto bg-brand-accent/20" />
                    <Skeleton className="h-12 w-3/4 md:w-1/2 mx-auto bg-neutral-700/50" />
                    <Skeleton className="h-6 w-full max-w-2xl mx-auto bg-neutral-800/30" />
                </div>

                {/* Grid Skeleton - Matches Bento Layout */}
                <div className="grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto">
                    {/* Items 0-3 (Normal) */}
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="row-span-1 rounded-xl group/bento p-4 bg-brand-card border border-brand-border/30 flex flex-col space-y-4">
                            <Skeleton className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-neutral-800/40" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-6 w-3/4" />
                                <Skeleton className="h-4 w-full" />
                            </div>
                        </div>
                    ))}

                    {/* Item 4 (Wide - md:col-span-2) */}
                    <div className="row-span-1 md:col-span-2 rounded-xl group/bento p-4 bg-brand-card border border-brand-border/30 flex flex-col space-y-4">
                        <Skeleton className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-neutral-800/40" />
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-1/6" />
                            <Skeleton className="h-6 w-1/2" />
                            <Skeleton className="h-4 w-3/4" />
                        </div>
                    </div>

                    {/* Items 5-7 (Normal) */}
                    {[...Array(3)].map((_, i) => (
                        <div key={i + 5} className="row-span-1 rounded-xl group/bento p-4 bg-brand-card border border-brand-border/30 flex flex-col space-y-4">
                            <Skeleton className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-neutral-800/40" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-6 w-3/4" />
                                <Skeleton className="h-4 w-full" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Skeleton */}
                <div className="text-center mt-20 flex justify-center">
                    <Skeleton className="h-14 w-64 rounded-xl bg-brand-elevated/50" />
                </div>
            </div>
        </section>
    )
}
