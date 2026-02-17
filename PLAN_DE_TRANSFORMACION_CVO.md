# PLAN DE TRANSFORMACIÓN DIGITAL: TALLER MECÁNICO CVO

Este documento detalla los pasos y cambios estratégicos para la implementación de la nueva web premium de **Taller Mecánico CVO**.

## 1. Configuración de Marca y Estética Visual

### Paleta de Colores (Garage Industrial Moderno)
Se actualizará la configuración de Tailwind (`tailwind.config.js`) con los colores corporativos extraídos:
- **Fondo Principal**: Negro Carbón (`#121212`) - Para dar profundidad y elegancia.
- **Primario**: Rojo Intenso (`#D32F2F` o similar ajustado al logo) - Para llamadas a la acción y destacados.
- **Texto Principal**: Blanco Nieve (`#FFFFFF`) - Legibilidad máxima.
- **Detalles Técnicos**: Gris Plata (`#E0E0E0`) - Para especificaciones y textos secundarios.

### Diseño de Interfaz (UI)
- **Estilo**: "Garage Industrial Moderno".
- **Elementos Gráficos**: Implementación de líneas diagonales (inspiradas en el logo) para transiciones de sección.
- **Tipografía**: Fuentes modernas y robustas (ej. 'Inter' o 'Roboto') para transmitir solidez mecánica.

## 2. Estructura de Contenidos y Servicios

### Hito Principal (Hero Section)
### Hito Principal (Hero Section)
- **Concepto**: "Sello de Excelencia y Confianza".
- **Copy Propuesto**: En lugar de usar la palabra "Récord", utilizaremos un distintivo visual elegante (tipo insignia o texto minimalista refinado) que diga: **"Valoración Perfecta 5.0 en Google | +130 Reseñas Verificadas"**.
- **Objetivo**: Transmitir autoridad, garantía y satisfacción absoluta del cliente con una estética sobria y premium.

### Actualización de Servicios
Se reemplazará la lista actual de servicios por los siguientes (estrictamente):
1. Cambio de aceite y filtros.
2. Revisión Pre-ITV.
3. Neumáticos.
4. Dirección y Suspensión.
5. Diagnosis Avanzada.
6. Cambio de Kit de Distribución y Embrague.
7. Reparación de Carrocería.
8. Modificaciones y Frenos.

### Copywriting Estratégico
- **Headline**: "Taller Mecánico CVO: Excelencia y Precisión en Alcobendas".
- **Subheadline**: "Donde la mecánica se encuentra con la perfección. Avalados por una puntuación impecable de 5.0 en Google".
- **Call to Action (CTA)**: Botón flotante de WhatsApp conectando al `603 23 79 85`.

## 3. Funcionalidades Específicas

### Pantalla de Seguridad (Acceso Restringido)
- Implementación de una pantalla de bloqueo inicial (`LoginScreen`).
- **Logo**: Taller Mecánico CVO.
- **Contraseña**: `cvodemo123`.
- **Comportamiento**: La web solo será accesible tras introducir la contraseña correcta.

### Marca de Agua (Footer)
- Inclusión discreta de "Powered by MBN!FY STUDIO" en el pie de página.

## 4. Requerimientos Técnicos

### Configuración Vercel
- Creación/Actualización del archivo `vercel.json` con la regla de reescritura para SPAs:
  ```json
  {
    "rewrites": [
      { "source": "/(.*)", "destination": "/" }
    ]
  }
  ```

### Responsive Design (Mobile First)
- Optimización total para dispositivos móviles (donde provendrá el 90% del tráfico).
- Aseguramiento de legibilidad y usabilidad táctil del botón de WhatsApp.

---

**ESTADO ACTUAL**: Pendiente de validación.
**ACCIÓN REQUERIDA**: Por favor, revise este plan y confirme par proceder con la ejecución.
