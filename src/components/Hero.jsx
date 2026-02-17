import { Phone, MessageCircle, Star, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { HeroBackground } from '@/components/ui/HeroBackground'
import { BUSINESS } from '@/data/business'
import { getWhatsAppLink } from '@/lib/whatsapp'

import MagneticButton from '@/components/ui/magnetic-button'

const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.1,
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1]
        }
    })
}

export default function Hero() {
    return (
        <section className="relative min-h-[95vh] flex flex-col justify-center">
            <HeroBackground className="absolute inset-0 z-0" />

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 text-center">

                {/* Badge: Sello de Excelencia */}
                <motion.div
                    custom={0}
                    initial="hidden"
                    animate="visible"
                    variants={fadeUpVariants}
                    className="inline-flex items-center justify-center mb-8"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-accent/20 bg-brand-card/50 backdrop-blur-md shadow-[0_0_15px_rgba(255,59,48,0.1)] group hover:border-brand-accent/50 transition-colors duration-300">
                        <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} className="w-3.5 h-3.5 fill-brand-accent text-brand-accent" />
                            ))}
                        </div>
                        <span className="text-sm font-medium text-brand-muted pl-2 border-l border-brand-border ml-2">
                            Valoración Perfecta <span className="text-white font-bold">5.0</span>
                        </span>
                    </div>
                </motion.div>

                {/* Main Headline */}
                <motion.h1
                    custom={1}
                    initial="hidden"
                    animate="visible"
                    variants={fadeUpVariants}
                    className="font-heading font-black text-5xl sm:text-6xl lg:text-8xl text-white tracking-tight leading-[1.05] mb-8"
                >
                    MECÁNICA DE <br className="hidden sm:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-text via-brand-text to-brand-muted">
                        ALTA PRECISIÓN
                    </span>
                </motion.h1>

                {/* Subheadline using Engineering Copy */}
                <motion.p
                    custom={2}
                    initial="hidden"
                    animate="visible"
                    variants={fadeUpVariants}
                    className="max-w-2xl mx-auto text-lg sm:text-xl text-brand-muted leading-relaxed mb-12 font-light"
                >
                    Donde la ingeniería se encuentra con la perfección. <br className="hidden sm:block" />
                    Únete a los <span className="text-white font-medium">más de 130 clientes</span> que nos han dado la máxima puntuación.
                </motion.p>



                {/* CTAs with Premium Styling */}
                <motion.div
                    custom={3}
                    initial="hidden"
                    animate="visible"
                    variants={fadeUpVariants}
                    className="flex flex-col sm:flex-row items-center justify-center gap-5"
                >
                    {/* Primary CTA: Shimmer Button Effect */}
                    <MagneticButton strength={40}>
                        <a
                            href={getWhatsAppLink('diagnosis')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-brand-accent rounded-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent focus:ring-offset-brand-black overflow-hidden"
                        >
                            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[100%] group-hover:animate-[shimmer_1.5s_infinite]" />
                            <MessageCircle className="w-5 h-5 mr-3" />
                            <span>Iniciar Diagnóstico</span>
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </MagneticButton>

                    {/* Secondary CTA */}
                    <MagneticButton>
                        <a
                            href={BUSINESS.tel}
                            className="inline-flex items-center justify-center px-8 py-4 font-medium text-brand-muted transition-colors duration-200 bg-transparent border border-brand-border rounded-xl hover:bg-brand-elevated hover:text-white"
                        >
                            <Phone className="w-5 h-5 mr-3" />
                            Llamada Directa
                        </a>
                    </MagneticButton>
                </motion.div>


            </div>
        </section>
    )
}
