# AUDITORÍA DE DIRECTOR DE MARCA (V2) - TALLER CVO
**Estado:** `PREMIUM_CANDIDATE` (75% Completado)
**Valoración Actual:** 3.500€ (Subiendo)

Has hecho los deberes. El cambio es radical.
- **Hero:** El "Spotlight" y la tipografía gigante (`text-8xl`) ya no piden perdón. Exigen atención.
- **Footer:** La marca de agua `CVO` gigante es un toque de diseño brutalista excelente.
- **TrustBar:** El efecto `grayscale` que se enciende al hover es elegante y correcto.

PERO... (Aquí viene la parte de los 5.000€)

## 💀 LO QUE SIGUE "MATANDO" EL PRECIO (Brutal Honestidad)

### 1. El Bento Grid es "Perezoso" (CRÍTICO)
Has implementado la *estructura* del Bento Grid, pero el *contenido* es de plantilla barata.
- **El Problema:** Usar `bg-[linear-gradient...]` (ese patrón de cuadritos) en TODOS los items del grid se ve monótono y "default".
- **La Realidad:** Un cliente premium espera que la tarjeta de "Diagnosis" tenga una gráfica de ondas, o una foto macro de un ordenador conectado. Que la tarjeta de "Motor" tenga un esquema técnico.
- **Veredicto:** Parece que se te acabó el presupuesto a mitad de la página.

### 2. Iconografía de "Línea Fina" (Lucide)
Seguimos usando `Phone`, `MessageCircle` y `Star` de Lucide React por defecto.
- **El Problema:** Son iconos muy finos, muy "SaaS software", no "Ingeniería Mecánica Robusta".
- **Solución:** Necesitas iconos con rrelleno (`fill`), o más pesados (`bold`), o iconos personalizados. La mecánica es grasa, metal y peso. Los iconos de 1px de grosor se sienten frágiles.

### 3. Tipografía de Datos
Tienes `JetBrains Mono` en la config, pero apenas la usas.
- **Oportunidad Perdida:** Números como "134 Reseñas" o precios/teléfonos deberían ir en MONOSPACE para dar esa sensación de "consola de diagnóstico".

---

# PLAN DE PERFECCIONAMIENTO FINAL (The Last Mile)

## 1. BENTO GRID "RICH MEDIA"
Vamos a inyectar vida a esas tarjetas grises.

**Acción:** Reemplazar el `header` genérico de cada item en `Services.jsx` con componentes visuales únicos:
- **Diagnosis:** Un componente `<div className="animate-pulse bg-red-500/20..." />` que simule un latido o escáner.
- **Mecánica:** Una imagen oscurecida de un motor real (blanco y negro).
- **Neumáticos:** Un patrón de huella de neumático SVG de fondo.
- **Urgencia:** El item de "Cita Previa" debe destacar con un color de fondo sólido (Rojo CVO) o un borde más agresivo.

## 2. REFINAMIENTO DE TIPOGRAFÍA (Engineering Mode)
Vamos a aplicar la fuente monoespaciada donde importa.

**Cambios en `Hero.jsx`:**
```jsx
// De esto:
<strong className="text-white font-semibold">134 reseñas verificadas</strong>

// A esto (Estilo Consola):
<span className="font-technical text-brand-accent">
  [ REC: 134 VERIFIED ]
</span>
```

## 3. MICRO-INTERACCIONES SONORAS (Opcional pero TOP)
Añadir `use-sound` para un *click* mecánico muy sutil al pasar por encima de los botones magnéticos. Es lo que diferencia una web visual de una web experiencial.

## 4. VALIDACIÓN DE VIDEO
**Aviso:** El componente `HeroBackground` llama a `/videos/hero-bg.mp4`.
- Si ese video no existe, la web se ve ROTA (pantalla negra o error).
- **Tarea:** Asegúrate de tener un video en `public/videos/` o cambia la etiqueta `<video>` por una imagen de fallback potente de inmediato si no tienes el asset.

---

**¿Instrucciones?**
¿Quieres que ataque el **Bento Grid** primero para quitarle ese aspecto de "plantilla por defecto"?
