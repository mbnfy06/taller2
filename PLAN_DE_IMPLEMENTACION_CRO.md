# PLAN DE IMPLEMENTACIÓN: OPTIMIZACIÓN DE CONVERSIÓN (CRO)
**Proyecto:** Taller Mecánico CVO
**Estado:** Pendiente de Aprobación

Este plan detalla las fases técnicas para mejorar la captación de leads sin inventar políticas comerciales. Nos centraremos en la usabilidad, la persuasión visual y la reducción de fricción tecnológica.

---

## 📅 FASE 1: LOGICA AVANZADA DE WHATSAPP (Prioridad Alta)
**Objetivo:** Que el usuario sienta que habla con un ingeniero, no con un bot genérico.

*   **Acción 1.1:** Crear un sistema de enrutado de mensajes (`whatsapp.js`).
    *   Clic en Hero -> *"Hola CVO, quiero iniciar un diagnóstico..."*
    *   Clic en Servicios -> *"Hola, tengo una duda técnica sobre..."*
    *   Clic en Urgencia -> *"Hola, necesito cita lo antes posible..."*
*   **Acción 1.2:** Actualizar todos los botones de la web (Hero, Navbar, Floating) para usar este sistema dinámico.

## 🎨 FASE 2: ACTIVACIÓN DE SERVICIOS (Bento Grid)
**Objetivo:** Convertir la galería de "mirar" en una galería de "tocar".

*   **Acción 2.1:** Añadir interacción *hover* a las tarjetas del Bento Grid.
*   **Acción 2.2:** Incluir un micro-CTA "Consultar" o una flecha discreta en cada tarjeta que lleve al WhatsApp específico de ese servicio.
*   **Resultado:** El usuario no tiene que buscar el teléfono; el servicio mismo le invita a preguntar.

## 🛡️ FASE 3: ESTRUCTURA DE CONFIANZA (Placeholders)
**Objetivo:** Preparar el terreno para las garantías (cuando el cliente las apruebe).

*   **Acción 3.1:** Crear un componente `TrustBar` secundario o integrar en el `Footer` iconos de calidad.
*   **Texto Genérico (Seguro):** Usaremos textos como "Calidad Profesional", "Atención Personalizada" y "Tecnología Avanzada".
*   **Diseño:** Dejar el hueco listo para cambiar el texto a "Garantía 12 Meses" en cuanto el cliente dé luz verde.

## 📱 FASE 4: REFINAMIENTO MÓVIL & URGENCIA
**Objetivo:** Captar al usuario que tiene prisa (la mayoría en móvil).

*   **Acción 4.1:** Añadir la animación de "latido" (pulse) al botón de WhatsApp flotante para captar atención periférica.
*   **Acción 4.2:** Implementar el indicador de estado en Navbar: *"Taller Operativo 🟢"*. (Da sensación de actividad inmediata).
*   **Acción 4.3:** Asegurar que los teléfonos sean clicables en todas las zonas (evitar frustración).

---

## ✅ SOLICITUD DE APROBACIÓN
¿Procedemos con la **FASE 1 (WhatsApp)** para empezar? Es el cambio de mayor impacto y menor riesgo.
