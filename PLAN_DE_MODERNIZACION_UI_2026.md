# UI MODERNIZATION PLAN: Taller Mecánico CVO (2026 Edition)

Este documento contiene el plan estratégico de diseño para la fase de modernización de la web, enfocado en elevar la percepción de marca y la experiencia de usuario (UX) para el año 2026.

---

## 1. Diagnóstico Visual & Inconsistencias

| Elemento | Estado Actual | Problema Detectado | Solución 2026 |
| :--- | :--- | :--- | :--- |
| **Fondo** | `#121212` Sólido | Se siente "plano" y mata la profundidad. | **Noise Texture + Gradient Meshes**. El negro nunca debe ser absoluto; debe tener "grano" y luz ambiental. |
| **Servicios** | Listado de Texto | Aburrido. El usuario no lee, escanea. | **Bento Grid Interactivo**. Cajas modulares que revelan info al hacer hover. |
| **Animaciones** | `fade-in`, `slide-in` | Genéricas y lineales. | **Physics-based Motion**. Elementos que reaccionan con inercia y magnetismo al cursor. |
| **Tipografía** | Outfit/Inter | Correcta, pero falta jerarquía. | **Technical Precision**. Añadir una fuente "Mono" para datos técnicos (precios, specs) para dar look de ingeniería. |

---

## 2. Reestructuración Visual & Componentes Premium

Implementaremos componentes inspirados en librerías modernas como **Aceternity UI** y **Magic UI** para transformar secciones clave.

### A. HERO SECTION (La Primera Impresión)
El "Hero" actual es funcional pero estático. Necesitamos que respire tecnología.
*   **Componente Sugerido**: `Background Beams` o `Aurora Background`.
    *   *Concepto*: Añade haces de luz sutiles que siguen el mouse o se mueven orgánicamente sobre el fondo oscuro, simulando escáneres láser de alta tecnología.
*   **Título**: `Typewriter Effect` o `Text Generate Effect` para el slogan "Donde la mecánica se encuentra con la perfección".

### B. TRUST & AUTHORITY (El Récord de Reseñas)
*   **Componente Sugerido**: `Number Ticker` para el "5.0".
    *   *Efecto*: El número asciende automáticamente de 0.0 a 5.0 con una animación fluida e independiente.
*   **Logos de Marcas**: `Infinite Moving Cards`. Un carrusel infinito suave con logos de BMW, Audi, Mercedes en escala de grises que se iluminan a color al pasar el mouse.

### C. SERVICIOS (El Core del Negocio)
Adiós a las listas. Hola a la arquitectura de información modular.
*   **Estructura**: **Bento Grid** (Aceternity/Shadcn).
    *   Una cuadrícula asimétrica donde servicios clave como "Diagnosis Avanzada" ocupan bloques grandes con videos de fondo sutiles, y servicios menores ocupan bloques cuadrados más pequeños.
    *   **Efecto Hover**: `Meteors Effect` o bordes que brillan al pasar el mouse (`Hover Border Gradient`).

### D. CALL TO ACTION (Conversión)
El botón de WhatsApp no puede ser estático.
*   **Componente**: `Shimmer Button`.
    *   Un botón con un brillo metálico o "resplandor" que recorre los bordes periódicamente, incitando al clic de forma elegante.

---

## 3. Paleta de Colores & Estética "Liquid Metal"

Evolucionamos del "Garage Industrial" al **"Precision Engineering"**.

*   **Carbon Fiber Black**: `#0A0A0A` (Fondo base, más profundo y texturizado).
*   **Tungsten Grey**: `#2A2A2A` (Tarjetas y superficies elevadas).
*   **CVO Red (Neon)**: `#FF3B30` (Acentuado con `box-shadow: 0 0 20px rgba(255, 59, 48, 0.4)` para efecto neón/láser).
*   **Chrome Silver**: Gradientes lineales metálicos para bordes y divisores.

**Tipografía Sugerida**:
*   **Titulares**: *Outfit* (Mantener, peso Black 900).
*   **Cuerpo**: *Inter* (Mantener, peso Regular 400).
*   **Datos Técnicos**: *JetBrains Mono* o *Space Mono* (NUEVO). Usar para números de teléfono, precios o specs técnicas.

---

## 4. Experiencia Móvil (Mobile First Premium)

El 90% del tráfico es móvil. La experiencia debe sentirse como una **App Nativa**.

1.  **Glassmorphism Bottom Bar**: La barra de navegación inferior debe tener un efecto de "cristal esmerilado" (backdrop-blur: 20px) real, flotando sobre el contenido.
2.  **Swipe Interactions**: Las galerías de trabajos realizados no deben tener flechas pequeñas, deben ser "swipeables" con inercia natural.
3.  **Haptic Feedback Visual**: Al tocar un botón en móvil, debe haber una micro-animación de escala (`scale: 0.95`) para confirmar la acción táctil.

---

## 5. Cómo Elevar la Percepción Premium

Para que el taller destaque como un centro de ingeniería avanzada:

1.  **Micro-Copy de Ingeniería**:
    *   Cambia "Contactar" por "Iniciar Diagnóstico".
    *   Cambia "Nuestros servicios" por "Capacidades Técnicas".
    *   El lenguaje crea realidad; usemos términos que denoten precisión.
    
2.  **Fotografía Dark Mode**: Todas las fotos del taller deben tener un tratamiento de color unificado: bajar saturación, subir contraste, y aplicar un sutil tinte azulado/metálico en las sombras para que combinen con la interfaz oscura.
    
3.  **Velocidad Percibida**: Usa `Skeleton Loaders` animados que imiten un escaneo de sistema al cargar la página, en lugar de un spinner girando.
