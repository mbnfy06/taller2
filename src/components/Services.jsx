import { useRef } from 'react'
import { MessageCircle, ArrowRight, Activity, CheckCircle2, Cog, Disc, Gauge, Wrench, Zap, Layers } from 'lucide-react'
import { motion } from 'framer-motion'
import { SERVICE_CATEGORIES } from '@/data/services'
import { getWhatsAppLink } from '@/lib/whatsapp'
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

// --- Visual Components for Bento Grid Headers ---

const HeaderDiagnosis = () => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-brand-black relative overflow-hidden group/header">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:1rem_1rem] opacity-30" />
        <motion.div
            initial={{ opacity: 0.5, y: -20 }}
            animate={{ opacity: [0.5, 1, 0.5], y: ['0%', '100%', '0%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-x-0 h-[2px] bg-brand-accent shadow-[0_0_20px_rgba(255,59,48,0.5)] z-10"
        />
        <div className="absolute inset-0 flex items-center justify-center">
            <Activity className="w-16 h-16 text-brand-accent/20" />
        </div>
        <div className="absolute bottom-2 right-2 font-technical text-[10px] text-brand-accent animate-pulse">
            SYSTEM_CHECK: ACTIVE
        </div>
    </div>
)

const HeaderOil = () => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-[#1a1500] to-brand-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
            {[...Array(3)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-12 h-12 rounded-full bg-yellow-600/30 blur-xl"
                    initial={{ y: -20, x: Math.random() * 100 }}
                    animate={{ y: 200 }}
                    transition={{
                        duration: 2 + Math.random(),
                        repeat: Infinity,
                        delay: Math.random() * 2,
                        ease: "easeIn"
                    }}
                />
            ))}
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(234,179,8,0.15),transparent_70%)]" />
    </div>
)

const HeaderTires = () => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-brand-black relative overflow-hidden flex items-center justify-center">
        <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 opacity-10"
            style={{
                backgroundImage: 'repeating-conic-gradient(#333 0deg 10deg, transparent 10deg 20deg)'
            }}
        />
        <Disc className="w-16 h-16 text-brand-muted/20 relative z-10" />
    </div>
)

const HeaderITV = () => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-brand-card relative overflow-hidden p-4 flex flex-col gap-2">
        {[1, 2, 3].map((i) => (
            <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                className="flex items-center gap-2"
            >
                <CheckCircle2 className="w-4 h-4 text-green-500/80" />
                <div className="h-2 w-24 bg-brand-border rounded-full" />
            </motion.div>
        ))}
    </div>
)

const HeaderMechanics = () => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-brand-black relative overflow-hidden group/gear">
        <motion.div
            className="absolute -right-4 -top-4 w-24 h-24 text-brand-border/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
            <Cog className="w-full h-full" />
        </motion.div>
        <motion.div
            className="absolute -left-4 -bottom-4 w-20 h-20 text-brand-border/30"
            animate={{ rotate: -360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
            <Cog className="w-full h-full" />
        </motion.div>
    </div>
)

const HeaderBody = () => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-tr from-brand-black via-brand-card to-brand-black relative overflow-hidden">
        <motion.div
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
        />
    </div>
)

const HeaderGeneric = ({ icon: Icon }) => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-brand-card/50 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-brand-black/40" />
        <Icon className="w-12 h-12 text-brand-border/40" />
    </div>
)

const getServiceHeader = (id, icon) => {
    switch (id) {
        case 'diagnosis': return <HeaderDiagnosis />
        case 'aceite': return <HeaderOil />
        case 'neumaticos': return <HeaderTires />
        case 'itv': return <HeaderITV />
        case 'distribucion':
        case 'direccion': return <HeaderMechanics />
        case 'carroceria': return <HeaderBody />
        default: return <HeaderGeneric icon={icon} />
    }
}

export default function Services() {
    const [headerRef, headerVisible] = useIntersectionObserver({ threshold: 0.2 })

    return (
        <section id="servicios" className="relative py-24 lg:py-32 bg-brand-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div
                    ref={headerRef}
                    className={`text-center mb-16 lg:mb-24 transition-all duration-700 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                >
                    <span className="font-technical text-brand-accent text-xs uppercase tracking-[0.2em] mb-3 block">
                        // CAPABILITIES_V.2.0
                    </span>
                    <h2 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl text-white mb-6 uppercase tracking-tight">
                        Ingeniería <span className="text-brand-muted">Aplicada</span>
                    </h2>
                    <p className="text-brand-muted text-lg max-w-2xl mx-auto font-light leading-relaxed">
                        Más allá de la mecánica tradicional. Diagnóstico computarizado y soluciones de precisión milimétrica.
                    </p>
                </div>

                {/* Bento Grid */}
                <BentoGrid className="max-w-7xl mx-auto">
                    {SERVICE_CATEGORIES.map((item, i) => (
                        <BentoGridItem
                            key={i}
                            title={item.title}
                            description={item.description}
                            header={getServiceHeader(item.id, item.icon)}
                            icon={<item.icon className="h-4 w-4 text-brand-muted" />}
                            className={item.id === 'diagnosis' || item.id === 'distribucion' ? "md:col-span-2" : ""}
                            href={getWhatsAppLink('service', item.title)}
                        />
                    ))}
                </BentoGrid>

                {/* CTA */}
                <div className="text-center mt-20">
                    <a
                        href={getWhatsAppLink('booking')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-white text-brand-black px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-accent hover:text-white transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(211,47,47,0.4)] group"
                    >
                        <MessageCircle className="w-5 h-5" />
                        <span>Consultar Disponibilidad</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>
        </section>
    )
}
