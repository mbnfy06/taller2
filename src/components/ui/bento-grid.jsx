import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";


export const BentoGrid = ({
    className,
    children,
}) => {
    return (
        <div
            className={cn(
                "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto ",
                className
            )}
        >
            {children}
        </div>
    );
};

export const BentoGridItem = ({
    className,
    title,
    description,
    header,
    icon,
    href,
    cta = "Consultar",
}) => {
    const Component = href ? "a" : "div";

    return (
        <Component
            href={href}
            target={href ? "_blank" : undefined}
            rel={href ? "noopener noreferrer" : undefined}
            className={cn(
                "row-span-1 rounded-xl group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none p-4 dark:bg-black dark:border-white/[0.2] bg-brand-card border border-brand-border/30 justify-between flex flex-col space-y-4",
                "relative overflow-hidden group hover:border-brand-accent/50 cursor-pointer",
                className
            )}
        >
            {/* Hover Effect Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/0 to-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {header && <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 border border-brand-border/20 overflow-hidden relative">
                {header}
                {/* Overlay CTA on Image */}
                <div className="absolute inset-0 bg-brand-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="inline-flex items-center gap-2 text-white font-medium border border-white/30 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm">
                        {cta} <ArrowUpRight className="w-4 h-4" />
                    </span>
                </div>
            </div>}

            <div className="group-hover/bento:translate-x-2 transition duration-200 relative z-10">
                {icon && <div className="mb-2 text-brand-accent">{icon}</div>}
                <div className="font-heading font-bold text-brand-text mb-2 mt-2 text-lg">
                    {title}
                </div>
                <div className="font-sans font-normal text-brand-muted text-sm leading-relaxed">
                    {description}
                </div>
            </div>
        </Component>
    );
};

