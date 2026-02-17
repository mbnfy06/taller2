import {
    Droplets,
    ClipboardCheck,
    Disc,
    Move3d,
    Cpu,
    Settings,
    Car,
    Wrench,
} from 'lucide-react'

export const SERVICE_CATEGORIES = [
    {
        id: 'aceite',
        title: 'Cambio de Aceite y Filtros',
        description: 'Mantenimiento esencial para la vida de tu motor. Utilizamos aceites de primera calidad y filtros originales.',
        icon: Droplets,
        services: ['Sintético', 'Semi-sintético', 'Filtros de aire', 'Filtros de aceite'],
    },
    {
        id: 'itv',
        title: 'Revisión Pre-ITV',
        description: 'Inspección completa de todos los puntos clave para asegurar que tu vehículo pase la ITV a la primera.',
        icon: ClipboardCheck,
        services: ['Emisiones', 'Luces', 'Frenos', 'Neumáticos'],
    },
    {
        id: 'neumaticos',
        title: 'Neumáticos',
        description: 'Venta, montaje y equilibrado de neumáticos de todas las marcas. Tu seguridad empieza en las ruedas.',
        icon: Disc,
        services: ['Cambio', 'Equilibrado', 'Pinchazos', 'Alineación'],
    },
    {
        id: 'direccion',
        title: 'Dirección y Suspensión',
        description: 'Diagnóstico y reparación de ruidos, holguras y problemas de estabilidad para una conducción suave.',
        icon: Move3d,
        services: ['Amortiguadores', 'Rótulas', 'Silentblocks', 'Dirección asistida'],
    },
    {
        id: 'diagnosis',
        title: 'Diagnosis Avanzada',
        description: 'Tecnología de última generación para detectar y solucionar cualquier fallo electrónico o mecánico.',
        icon: Cpu,
        services: ['Lectura de códigos', 'Reset de servicios', 'Codificación', 'Sensores'],
    },
    {
        id: 'distribucion',
        title: 'Distribución y Embrague',
        description: 'Operaciones complejas realizadas con precisión milimétrica. Kits de distribución y sustitución de embragues.',
        icon: Settings,
        services: ['Correa de distribución', 'Bomba de agua', 'Kit de embrague', 'Volante bimasa'],
    },
    {
        id: 'carroceria',
        title: 'Reparación de Carrocería',
        description: 'Devolvemos a tu coche su aspecto original. Reparación de golpes, arañazos y pintura.',
        icon: Car,
        services: ['Chapa', 'Pintura', 'Pulido de faros', 'Paragolpes'],
    },
    {
        id: 'modificaciones',
        title: 'Modificaciones y Frenos',
        description: 'Mejoras de rendimiento y mantenimiento del sistema de frenado para una respuesta óptima.',
        icon: Wrench,
        services: ['Pastillas y discos', 'Líquido de frenos', 'Latiguillos', 'Mejoras estéticas'],
    },
]
