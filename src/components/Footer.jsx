import { BUSINESS } from '@/data/business'
import { getWhatsAppLink } from '@/lib/whatsapp'

import MagneticButton from '@/components/ui/magnetic-button'
import { ArrowUpRight } from 'lucide-react'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="relative bg-brand-black pt-24 pb-12 overflow-hidden">
            {/* Monumental Watermark */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[20%] pointer-events-none select-none z-0">
                <h1 className="text-[25vw] font-black text-white/[0.03] leading-none tracking-tighter">
                    CVO
                </h1>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* CTA Monumental */}
                <div className="flex flex-col items-center justify-center text-center mb-24 lg:mb-32">
                    <h2 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl text-white mb-8 tracking-tight">
                        ¿TU COCHE MERECE <br className="hidden sm:block" />
                        <span className="text-brand-muted">MENOS?</span>
                    </h2>

                    <MagneticButton className="inline-block" strength={50}>
                        <a
                            href={getWhatsAppLink('diagnosis')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-white text-brand-black px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-accent hover:text-white transition-colors duration-300"
                        >
                            <span>Iniciar Diagnóstico</span>
                            <ArrowUpRight className="w-5 h-5" />
                        </a>
                    </MagneticButton>
                </div>

                {/* Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-white/10 pt-16">

                    {/* Brand Column */}
                    <div className="md:col-span-4 space-y-6">
                        <img
                            src="/mbnify.png"
                            alt={BUSINESS.name}
                            className="h-8 w-auto object-contain opacity-80 invert"
                        />
                        <p className="text-brand-muted text-sm leading-relaxed max-w-xs font-light">
                            Ingeniería aplicada al mantenimiento automotriz.
                            Centro técnico especializado en Alcobendas.
                        </p>
                        <div className="flex gap-4">
                            {/* Social Icons could go here */}
                        </div>
                    </div>

                    {/* Links Column */}
                    <div className="md:col-span-2 md:col-start-7">
                        <h4 className="text-white font-bold mb-6">Explorar</h4>
                        <ul className="space-y-4 text-sm text-brand-muted font-medium">
                            <li><a href="#servicios" className="hover:text-white transition-colors">Servicios</a></li>
                            <li><a href="#proceso" className="hover:text-white transition-colors">Proceso</a></li>
                            <li><a href="#opiniones" className="hover:text-white transition-colors">Opiniones</a></li>
                            <li><a href="#contacto" className="hover:text-white transition-colors">Contacto</a></li>
                        </ul>
                    </div>

                    {/* Legal Column */}
                    <div className="md:col-span-2">
                        <h4 className="text-white font-bold mb-6">Legal</h4>
                        <ul className="space-y-4 text-sm text-brand-muted font-medium">
                            <li><a href="#" className="hover:text-white transition-colors">Aviso Legal</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Privacidad</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
                        </ul>
                    </div>

                    {/* Location Column */}
                    <div className="md:col-span-2">
                        <h4 className="text-white font-bold mb-6">Visítanos</h4>
                        <address className="text-sm text-brand-muted not-italic font-light space-y-2">
                            <p>{BUSINESS.address.street}</p>
                            <p>{BUSINESS.address.postalCode} Alcobendas</p>
                            <p className="pt-2 text-white font-medium">{BUSINESS.phone}</p>
                        </address>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-16 pt-8 border-t border-white/5 text-xs text-brand-muted/40 font-medium tracking-widest uppercase">
                    <p>© {currentYear} Centro Técnico CVO.</p>
                    <p>Designed by MBN!FY STUDIO</p>
                </div>
            </div>
        </footer>
    )
}
