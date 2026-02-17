import { Phone, MessageCircle } from 'lucide-react'
import { BUSINESS } from '@/data/business'
import { getWhatsAppLink } from '@/lib/whatsapp'


export default function MobileBottomBar() {
    return (
        <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
            <div className="bg-brand-black/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] rounded-2xl p-2 flex gap-3 ring-1 ring-white/5">
                <a
                    href={BUSINESS.tel}
                    className="flex-1 inline-flex flex-col items-center justify-center gap-1 bg-brand-elevated/50 hover:bg-brand-accent text-white font-medium py-3 rounded-xl transition-all duration-300 active:scale-95 group"
                >
                    <Phone className="w-5 h-5 text-brand-accent group-hover:text-white transition-colors" />
                    <span className="text-xs">Llamar</span>
                </a>
                <a
                    href={getWhatsAppLink('urgent')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex flex-col items-center justify-center gap-1 bg-brand-elevated/50 hover:bg-[#25D366] text-white font-medium py-3 rounded-xl transition-all duration-300 active:scale-95 group"
                >
                    <MessageCircle className="w-5 h-5 text-[#25D366] group-hover:text-white transition-colors" />
                    <span className="text-xs">WhatsApp</span>
                </a>
            </div>
        </div>
    )
}
