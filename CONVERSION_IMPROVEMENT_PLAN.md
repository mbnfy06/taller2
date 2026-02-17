# PLAN DE MEJORA DE CONVERSIÓN (ACTUALIZADO)
**Fecha:** 17 de Febrero de 2026
**Estado:** Segunda Iteración (Post-Rediseño Visual)

He re-evaluado la web tras la implementación del diseño "Premium Industrial". El salto cualitativo es innegable: la estética ahora transmite autoridad técnica de alto nivel.

Sin embargo, para convertir ese tráfico en clientes (leads), debemos afinar la **psicología de venta**.

---

## 1. EVALUACIÓN TÉCNICA (POST-REDISEÑO)

### 🟢 Aciertos Implementados
*   **Hero Potente**: El cambio a *"Iniciar Diagnóstico"* (Botón Magnético) eleva la percepción del servicio. Ya no es "charlar", es un proceso técnico.
*   **Sticky Mobile Moderno**: La barra flotante tipo "Isla" (`MobileBottomBar`) es mucho más elegante que la barra fija anterior. El efecto *Glassmorphism* es excelente.
*   **Prueba Social**: El distintivo "Valoración Perfecta 5.0" con las estrellas `lucide-react` es el elemento de mayor confianza visual.
*   **Efecto "Alive"**: El punto rojo de notificación (`animate-bounce`) en el WhatsApp flotante es un truco de atención magistral. Atrae la mirada instintivamente.

### 🔴 Fricciones Persistentes (Áreas de Mejora)
1.  **Mensaje de WhatsApp Genérico**: El enlace sigue abriendo un *"Hola, quisiera reservar una cita..."*. Tras hacer clic en "Iniciar Diagnóstico", el usuario espera algo más técnico o directo.
2.  **Bento Grid "Pasivo"**: La cuadrícula de servicios es visualmente impresionante, pero los bloques son estáticos. El usuario ve la oferta pero no tiene un disparador de acción inmediato hasta el final de la sección.
3.  **Falta de Cierre de Ventas (Garantías)**: La web promete "Alta Precisión", pero no ofrece una red de seguridad (Risk Reversal) explícita (ej. garantía de piezas, presupuesto cerrado).

---

## 2. ESTRATEGIA DE OPTIMIZACIÓN PROPUESTA

### A. WhatsApp: Segmentación Contextual
Debemos cambiar el mensaje predeterminado para que coincida con la expectativa creada por el botón "Iniciar Diagnóstico".

*   **Para el Hero ("Iniciar Diagnóstico")**:
    *   *Mensaje*: "Hola CVO, quiero iniciar un diagnóstico para mi vehículo. Es un [Modelo] y le sucede..."
    *   *Psicología*: Da continuidad a la promesa del botón.
*   **Para la Barra Móvil / Flotante**:
    *   *Mensaje*: "Hola, necesito consultar disponibilidad para el taller."

### B. Micro-CTAs en Bento Grid
Transformar la galería de servicios de "informativa" a "accional".
*   **Sugerencia**: Añadir un icono de flecha (`ArrowUpRight`) o un texto sutil "Reservar" que aparezca al pasar el ratón (hover) sobre cada tarjeta del Bento Grid.

### C. Bloque de "Risk Reversal" (Ingeniería de Confianza)
Justo antes del Footer o tras los testimonios, necesitamos un bloque que elimine el miedo.
*   **Título**: "Garantía de Precisión CVO"
*   **Iconos**:
    1.  🛡️ **12 Meses de Garantía** en mano de obra.
    2.  ⚙️ **Recambios Originales** (OEM) Certificados.
    3.  🔒 **Presupuesto Cerrado**: Sin sorpresas finales.

### D. Urgencia "Elegante"
En lugar de una barra roja agresiva, usar la sutileza en el Hero o Navbar.
*   **Widget de Estado**: Un pequeño punto verde/amarillo en la Navbar que diga "Taller Operativo | Agenda Semanal: Últimos Huecos".

### E. Optimización del Formulario Mental
El usuario que hace clic en "Llamada Directa" suele tener una urgencia real.
*   **Ajuste**: Añadir debajo del botón de llamada en el Hero un micro-texto: *"Soporte inmediato 9:30 - 19:00"*.

---

## 3. ENTREGABLES DE CÓDIGO SUGERIDOS

Para ejecutar este plan, sugiero crear/modificar los siguientes archivos:

1.  **`src/data/whatsapp.js`**: Crear un helper para gestionar múltiples mensajes de entrada según el origen.
2.  **`src/components/TrustBadge.jsx`**: Un componente compacto con las 3 garantías (Precio, Piezas, Garantía).
3.  **Actualizar `src/data/business.js`**: Refinar los mensajes base.

¿Deseas que proceda con la implementación de la **Segmentación de WhatsApp** o prefieres integrar primero el **Bloque de Garantías**?
