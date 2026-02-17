# BUSINESS CORRECTION REPORT: TALLER MECÁNICO CVO

## 1. RESUMEN EJECUTIVO
Se ha realizado una auditoría completa del código fuente actual contrastándolo con la identidad del nuevo **Taller Mecánico CVO**. Se han detectado múltiples residuos de la identidad anterior ("Taller Roman") dispersos en componentes críticos, textos legales y contenido de marketing.

## 2. ANÁLISIS DETALLADO DE DATOS INCORRECTOS

### A. Ubicación y Geografía
**Dato Incorrecto:** "San Sebastián de los Reyes"
**Dato Correcto:** "Alcobendas" / "C. del Cañón, 11"

*Ubicaciones en código:*
- `src/components/Footer.jsx`: Mencionado en la descripción del negocio y textos.
- `src/components/Contact.jsx`: Texto introductorio ("Estamos en el centro de San Sebastián de los Reyes").
- `src/components/WhyChooseUs.jsx`: Razón #4 ("En pleno San Sebastián de los Reyes...").
- `src/data/testimonials.js`: Reseña ID 3 ("Buscaba un taller de confianza en San Sebastián...").

### B. Identidad de Marca y Naming
**Dato Incorrecto:** "Taller Roman", "Roman", "El Estándar Roman"
**Dato Correcto:** "Taller Mecánico CVO", "CVO", "El Estándar CVO"

*Ubicaciones en código:*
- `src/components/Footer.jsx`: Alt del logo (`alt="Taller Roman Multimarca"`) y email de fallback (`info@tallerroman.es`).
- `src/components/Contact.jsx`: Título del iframe del mapa.
- `src/components/WhyChooseUs.jsx`: Título de sección (**"El Estándar Roman"** -> ERROR CRÍTICO DE BRANDING).
- `src/data/testimonials.js`: Múltiples menciones en reseñas (ID 1, 2, 3, 6, 8) referenciando a "Román" como persona o marca.
- `src/App.jsx`: Clave de localStorage `taller_roman_auth` (Debe cambiarse a `taller_cvo_auth`).

### C. Sistema de Mapas
**Estado Actual:**
- El mapa apunta a una búsqueda de "Taller Roman" que probablemente no existe o lleva al sitio antiguo.
- Enlace de Google Maps en `business.js` es un placeholder.

**Corrección:**
- Actualizar coordenadas del iframe para apuntar a: `C. del Cañón, 11, 28100 Alcobendas`.
- Actualizar enlace externo a: `https://maps.app.goo.gl/MxfKjppB9pDXcR1R9`.

## 3. ESPECIFICACIÓN DE DATOS CORRECTOS (CVO)

| Campo | Valor Aprobado |
|-------|----------------|
| **Nombre** | Taller Mecánico CVO |
| **Dirección** | C. del Cañón, 11, 28100 Alcobendas, Madrid |
| **Teléfono** | 603 23 79 85 |
| **Horario** | L-V: 09:30–19:00, Sáb: 09:30–14:00 (A verificar con ficha) |
| **Zona de Influencia** | Alcobendas, La Moraleja, Zona Norte Madrid |
| **Propuesta de Valor** | Excelencia, Precisión, 5.0 Estrellas |

## 4. ESTRATEGIA DE SERVICIOS
El archivo `services.js` define la oferta técnica. Se recomienda mantener la estructura actual pero revisar el "tono" para que coincida con la nueva imagen de "Alta Ingeniería" en lugar de "Taller de Barrio".

**Lista Aprobada:**
1. Cambio de Aceite y Filtros.
2. Revisión Pre-ITV.
3. Neumáticos.
4. Dirección y Suspensión.
5. Diagnosis Avanzada.
6. Kit de Distribución y Embrague.
7. Reparación de Carrocería.
8. Modificaciones y Frenos.

## 5. AJUSTE DE POSICIONAMIENTO Y BUYER PERSONA

### Nueva Narrativa
Pasar de "Cercanía/Barrio" a **"Autoridad/Excelencia"**.
El cliente viene a CVO no porque está cerca, sino porque **no confía en nadie más**. Las 134 reseñas de 5.0 son el pilar central de la conversión.

### Cliente Ideal
Propietario de vehículo que valora la transparencia por encima del precio bajo. Está dispuesto a desplazarse a Alcobendas desde zonas aledañas si se le garantiza un diagnóstico honesto.

## 6. PLAN DE ACCIÓN INMEDIATO (TÉCNICO)

1. **Refactorizar `business.js`**: Centralizar TODA la información allí para evitar hardcoding disperso.
2. **Componente `Contact.jsx`**: Reemplazar textos estáticos por variables de `BUSINESS`. Actualizar Iframe.
3. **Componente `Footer.jsx`**: Limpiar referencias a Roman.
4. **Componente `WhyChooseUs.jsx`**: Corregir título y ubicación.
5. **Componente `Navbar.jsx`**: Revisar Alt tags.
6. **Limpieza `testimonials.js`**: Reescribir o filtrar reseñas que mencionen explícitamente a "Román" hasta tener reseñas reales de CVO.
7. **Migración localStorage**: Cambiar key de autenticación en `App.jsx`.

---
**ESTADO**: Pendiente de Aprobación para Implementación.
**NOTA**: No se han realizado cambios en el código.
