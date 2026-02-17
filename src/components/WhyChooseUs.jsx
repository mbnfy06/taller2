import { Cpu, Eye, ShieldCheck, Clock } from 'lucide-react'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

const REASONS = [
    {
        icon: Cpu,
        title: 'Expertos Multimarca',
        description:
            'No nos limitamos a una marca. Reparamos y mantenemos cualquier vehículo con la misma calidad y precisión, desde utilitarios hasta berlinas premium.',
    },
    {
        icon: Eye,
        title: 'Diagnóstico de Última Generación',
        description:
            'Nuestra maquinaria de diagnosis electrónica avanzada detecta problemas ocultos que otros talleres pasan por alto. Reparamos la causa, no solo el síntoma.',
    },
    {
        icon: ShieldCheck,
        title: 'Presupuesto Transparente',
        description:
            'Antes de tocar tu coche, te damos un presupuesto claro y cerrado. Sin sorpresas al recoger. Sin "extras" ocultos.',
    },
    {
        icon: Clock,
        title: 'Ubicación Céntrica, Horario Amplio',
        description:
            'En pleno centro de Alcobendas (C. del Cañón, 11), con horario ininterrumpido a mediodía para tu comodidad.',
    },
]

export default function WhyChooseUs() {
    const [headerRef, headerVisible] = useIntersectionObserver({ threshold: 0.2 })

    return (
        <section id="por-que-elegirnos" className="relative py-24 lg:py-32 bg-brand-black overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div
                    ref={headerRef}
                    className={`text-center mb-16 lg:mb-24 transition-all duration-700 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                        }`}
                >
                    <span className="text-brand-accent font-semibold text-sm uppercase tracking-widest mb-3 block">
                        Por Qué Elegirnos
                    </span>
                    <h2 className="font-heading font-bold text-3xl sm:text-5xl lg:text-6xl text-white mb-6">
                        El Estándar <span className="text-brand-muted">CVO</span>
                    </h2>
                    <p className="text-brand-muted text-lg max-w-xl mx-auto font-light">
                        No somos un taller más. Somos tu socio de confianza en la carretera.
                    </p>
                </div>

                {/* 2x2 Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {REASONS.map((reason, index) => (
                        <ReasonCard key={index} reason={reason} index={index} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function ReasonCard({ reason, index }) {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.15 })
    const Icon = reason.icon

    return (
        <div
            ref={ref}
            className={`group relative bg-brand-card/20 backdrop-blur-md border border-white/5 rounded-2xl p-8 transition-all duration-500 hover:bg-brand-card/40 hover:border-brand-accent/40 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
            style={{ transitionDelay: `${index * 120}ms` }}
        >
            {/* Number watermark */}
            <span className="absolute top-4 right-6 font-heading font-black text-6xl text-white/5 select-none transition-colors duration-500 group-hover:text-white/10">
                0{index + 1}
            </span>

            <div className="relative">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-elevated to-brand-card flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/10 group-hover:border-brand-accent/50 shadow-lg">
                    <Icon className="w-6 h-6 text-white group-hover:text-brand-accent transition-colors duration-300" />
                </div>
                <h3 className="font-heading font-bold text-xl text-white mb-3 group-hover:text-brand-accent transition-colors duration-300">
                    {reason.title}
                </h3>
                <p className="text-brand-muted leading-relaxed font-light">
                    {reason.description}
                </p>
            </div>
        </div>
    )
}
