# SEO RESTRUCTURE PLAN: TALLER MECÁNICO CVO

## 1. DIAGNÓSTICO SEO ACTUAL

**Estado:** 🔴 CRÍTICO / INCONSISTENTE

Detectamos una grave disonancia entre la identidad visual del sitio (CVO) y su estructura interna (metaetiquetas de Taller Roman).

*   **Problema Principal:** El código fuente (`index.html`) sigue optimizado para "Taller Roman Multimarca" y "San Sebastián de los Reyes".
*   **Contenidos Visibles:** Muestran "Taller Mecánico CVO" y "Alcobendas".
*   **Consecuencia:** Google percibe la web como "confusa" o "engañosa", lo que impide el posicionamiento tanto en San Sebastián (por contenido irrelevante) como en Alcobendas (por falta de metadatos).

---

## 2. ESTRATEGIA DE POSICIONAMIENTO LOCAL (ALCOBENDAS)

El objetivo es dominar las búsquedas transaccionales en **Alcobendas** y zonas limítrofes, aprovechando la autoridad de "Taller Mecánico CVO" (potencialmente verificada en Google Maps).

### 2.1 Keyword Research (Top 15 Oportunidades)

Estas palabras clave deben integrarse de forma natural en Títulos (H1-H6), párrafos y atributos ALT de imágenes.

1.  **Taller mecánico Alcobendas** (Principal)
2.  **Mecánico de confianza Alcobendas**
3.  **Taller multimarca Alcobendas**
4.  **Pasar ITV Alcobendas**
5.  **Revisión pre-ITV precio**
6.  **Taller chapa y pintura cerca de mí**
7.  **Cambio de aceite y filtros Alcobendas**
8.  **Reparación aire acondicionado coche Madrid Norte**
9.  **Cambio pastillas de freno precio**
10. **Taller mecánico barato Alcobendas**
11. **Mejor taller mecánico Alcobendas**
12. **Diagnosis coche multimarca**
13. **Cambiar batería coche a domicilio**
14. **Taller CVO opiniones** (Branding)
15. **Mecánica rápida Alcobendas**

---

## 3. OPTIMIZACIÓN ON-PAGE (CAMBIOS TÉCNICOS)

### 3.1 Estructura de Encabezados (Jerarquía H1-H3)

**H1 (Título Principal - Único por página):**
```html
<h1 class="...">
  Taller Mecánico CVO: <span class="text-brand-accent">Tu Taller de Confianza en Alcobendas</span>
</h1>
```

**H2 (Subtítulos Estratégicos):**
*   *Mecánica Integral y Mantenimiento Avanzado*
*   *¿Por qué elegir Taller CVO en Alcobendas?*
*   *Nuestros Servicios: De la Diagnosis a la ITV*
*   *Reserva tu Cita Previa*

### 3.2 Metadatos (Para Google Search)

**Nuevo Meta Title (Optimizado para CTR y Local SEO):**
> `Taller Mecánico CVO | Especialistas en Mecánica en Alcobendas`
*(Alternativa: `Taller Mecánico CVO Alcobendas | ★ 5.0 Reseñas Google`)*

**Nueva Meta Description:**
> `¿Buscas taller en Alcobendas? En Taller CVO ofrecemos mecánica general, diagnosis, neumáticos y Pre-ITV. Calidad garantizada y precios justos. ☎ ¡Llama o WhatsApp!`

---

## 4. SCHEMA MARKUP (DATOS ESTRUCTURADOS)

Implementar este JSON-LD en el `<head>` del `index.html` es vital para aparecer en el "Local Pack" (el mapa de Google).

*Nota: Reemplazar los corchetes `[]` con los datos exactos finales de la ficha de Google Maps.*

```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "name": "Taller Mecánico CVO",
  "image": "https://tucvo.es/logo.png",
  "@id": "https://tucvo.es",
  "url": "https://tucvo.es",
  "telephone": "+34 [TU TELÉFONO]",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[CALLE EXACTA DE GOOGLE MAPS]",
    "addressLocality": "Alcobendas",
    "addressRegion": "Madrid",
    "postalCode": "28100", 
    "addressCountry": "ES"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": [LATITUD],
    "longitude": [LONGITUD]
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "19:00"
    }
  ],
  "sameAs": [
    "https://maps.app.goo.gl/MxfKjppB9pDXcR1R9"
  ],
  "priceRange": "$$"
}
</script>
```

---

## 5. PLAN DE ACCIÓN LOCAL PACK (GOOGLE MAPS)

Para asegurar la posición en el "Top 3" del mapa:

1.  **Consistencia NAP:** El Nombre, Dirección y Teléfono deben ser *idénticos* en la Web, Google Business Profile e Instagram.
2.  **Incrustado de Mapa:** Añadir un `<iframe>` de Google Maps real en la sección de Contacto.
3.  **Reseñas:** Fomentar el uso de la palabra clave "Alcobendas" o el servicio realizado (ej. "el mejor cambio de aceite en Alcobendas") en las reseñas de los clientes.

---

## 6. PRÓXIMOS PASOS

1.  **[INMEDIATO]** Actualizar `index.html` con los nuevos Title, Description y Schema.
2.  **[CORTO PLAZO]** Modificar textos en `Hero.jsx`, `Services.jsx` y `Contact.jsx` para incluir las keywords.
3.  **[MEDIO PLAZO]** Crear páginas específicas de servicio (landing pages) para "ITV Alcobendas" o "Neumáticos Alcobendas".
