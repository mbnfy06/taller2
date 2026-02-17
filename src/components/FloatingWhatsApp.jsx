import { MessageCircle } from 'lucide-react'
import { BUSINESS } from '@/data/business'
import { getWhatsAppLink } from '@/lib/whatsapp'


export default function FloatingWhatsApp() {
    return (
        <a
            href={getWhatsAppLink('general')}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-40 hidden md:flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full 
            shadow-[0_0_20px_rgba(37,211,102,0.4)]
            hover:shadow-[0_0_30px_rgba(37,211,102,0.6)] 
            transition-all duration-300 hover:scale-110 group border border-white/20"
            aria-label="Contactar por WhatsApp"
        >
            <MessageCircle className="w-7 h-7 fill-white/20" />

            {/* Notification Dot */}
            <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-red-500 border-2 border-[#121212] rounded-full animate-bounce"></span>

            {/* Tooltip */}
            <span className="absolute right-full mr-4 bg-white/10 backdrop-blur-md border border-white/10 text-white text-sm font-medium px-4 py-2 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 pointer-events-none shadow-xl">
                Respuesta en &lt; 5 min
            </span>
        </a>
    )
}
