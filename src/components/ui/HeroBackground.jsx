import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const HeroBackground = ({ children, className }) => {
    return (
        <div
            className={cn(
                "relative flex flex-col items-center justify-center w-full min-h-[60vh] overflow-hidden bg-brand-black",
                className
            )}
        >
            {/* Background Video with Filters */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale contrast-125 brightness-50"
                >
                    <source src="/videos/hero-bg.mp4" type="video/mp4" />
                </video>

                {/* Overlay Gradient (Vignette & Theme Adaption) */}
                <div className="absolute inset-0 bg-gradient-to-b from-brand-black/90 via-brand-black/40 to-brand-black mix-blend-multiply" />
                <div className="absolute inset-0 bg-brand-black/30" />
            </div>

            {/* Grid Pattern with Vignette */}
            <div className="absolute inset-0 z-[1] opacity-[0.20] pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            {/* Subtle red tint overlay for brand consistency */}
            <div className="absolute inset-0 z-[2] bg-brand-accent/10 mix-blend-overlay pointer-events-none" />

            {/* Spotlight Effect (Subtle overlay on video) */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-[3]">
                <svg
                    className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[200%] h-[150%] md:w-[120%] md:h-[100%] opacity-30 animate-spotlight"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 3787 2842"
                    fill="none"
                >
                    <g filter="url(#filter0_f_spotlight)">
                        <ellipse
                            cx="1924.71"
                            cy="273.501"
                            rx="1924.71"
                            ry="273.501"
                            transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
                            fill="white"
                            fillOpacity="0.21"
                        />
                    </g>
                    <defs>
                        <filter
                            id="filter0_f_spotlight"
                            x="0.860352"
                            y="0.838989"
                            width="3785.16"
                            height="2840.26"
                            filterUnits="userSpaceOnUse"
                            colorInterpolationFilters="sRGB"
                        >
                            <feFlood floodOpacity="0" result="BackgroundImageFix" />
                            <feBlend
                                mode="normal"
                                in="SourceGraphic"
                                in2="BackgroundImageFix"
                                result="shape"
                            />
                            <feGaussianBlur
                                stdDeviation="151"
                                result="effect1_foregroundBlur_unknown"
                            />
                        </filter>
                    </defs>
                </svg>
            </div>

            <div className="relative z-10 w-full">
                {children}
            </div>

            {/* Noise Overlay */}
            <div className="absolute inset-0 z-[5] opacity-[0.05] bg-noise pointer-events-none mix-blend-overlay"></div>
        </div>
    );
};
