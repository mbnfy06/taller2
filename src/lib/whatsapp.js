import { BUSINESS } from '@/data/business'

/**
 * Generates a WhatsApp URL with a pre-filled message.
 * 
 * @param {string} type - The type of message intent ('general', 'diagnosis', 'urgent', 'service').
 * @param {string} [serviceName] - Optional specific service name if type is 'service'.
 * @returns {string} The full WhatsApp URL.
 */
export const getWhatsAppLink = (type = 'general', serviceName = '') => {
    const phone = BUSINESS.phoneClean
    const baseUrl = `https://wa.me/34${phone}?text=`

    const messages = {
        general: "Hola Taller CVO, tengo una consulta sobre mi vehículo.",
        diagnosis: "Hola CVO, me gustaría iniciar un diagnóstico para mi coche. Es un [MODELO] y le sucede...",
        urgent: "Hola, necesito cita urgente para el taller. ¿Tenéis disponibilidad esta semana?",
        service: `Hola, estoy interesado en el servicio de ${serviceName}. ¿Podrían darme más información?`,
        booking: "Hola, quisiera reservar una cita para traer mi coche.",
        call_request: "Hola, prefiero que me llaméis para explicarme el presupuesto. Gracias."
    }

    const message = messages[type] || messages.general
    return `${baseUrl}${encodeURIComponent(message)}`
}
