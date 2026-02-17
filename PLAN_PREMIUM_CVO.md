# PLAN DE TRANSFORMACIÓN PREMIUM: TALLER MECÁNICO CVO (EDICIÓN 5.000€)
**Fecha:** 17 Febrero 2026
**Objetivo:** Elevar la percepción de marca de "Taller de Barrio" a "Boutique de Ingeniería Automotriz".

---

## 1. DIAGNÓSTICO DE MARCA (La "Brutal Honestidad")

### ¿Por qué la versión actual no vale 5.000€?
1. **Iconografía Genérica:** El uso estándar de `lucide-react` sin personalización grita "plantilla".
2. **Layout Predecible:** La estructura de "Navbar -> Hero Centrado -> Grid de 3" es demasiado segura.
3. **Falta de Profundidad:** Los gradientes lineales simples no tienen la riqueza visual de un acabado premium (metal, carbono, aceite).
4. **Tipografía Tímida:** `Outfit` es correcta, pero usada de forma estándar no tiene carácter "editorial".

---

## 2. NUEVA IDENTIDAD VISUAL: "MECHANICAL LUXURY"

### 🎨 Paleta de Colores Refinada
No solo "Rojo y Negro". Usaremos texturas y matices.
- **Negro Absoluto (Void Black):** `#050505` (Fondo infinito).
- **Carbono Mate:** `#121212` (Superficies de tarjetas).
- **Rojo CVO (Hyper-Crimson):** `#D32F2F` -> `#FF1744` (Solo para acentos láser, efecto neón).
- **Acero Cepillado:** Gradientes metálicos sutiles para bordes y divisores.

### ✒️ Tipografía & Carácter
- **Titulares (Display):** Mantener `Outfit` pero en pesos `Black` (900) y `tracking-tighter` (letras muy juntas, estilo moderno/deportivo).
- **Cuerpo (Editorial):** `Space Grotesk` o `Manrope` para dar un toque técnico/ingeniería, reemplazando a la genérica `Inter`.

---

## 3. PLAN DE IMPLEMENTACIÓN TÉCNICA

### FASE 1: ELIMINACIÓN (Decontrucción)
- [ ] **Eliminar:** Bordes grises sólidos (`border-brand-border`) de todas las tarjetas.
- [ ] **Eliminar:** Efectos `shadow-glow` estáticos y artificiales.
- [ ] **Eliminar:** Fondo de ruido genérico del Hero.
- [ ] **Eliminar:** Animaciones `fade-in-up` genéricas en favor de movimientos más orgánicos.

### FASE 2: EL EFECTO "WOW" (Core Changes)

#### A. Hero Section Interactivo ("El Motor")
*   **Concepto:** Un fondo oscuro que respira.
*   **Implementación:**
    - Fondo con efecto **"Spotlight"**: Un haz de luz que sigue el cursor del usuario sutilmente por la pantalla oscura.
    - Titular H1 Gigante (`text-7xl` a `text-9xl`): **"MECÁNICA DE PRECISIÓN."**
    - Subtítulo técnico minimalista, tipo especificación de ingeniería.

#### B. Servicios: El "Bento Grid"
*   **Adiós a la lista.** Hola al Grid Asimétrico.
*   **Efecto:** Cubos de diferentes tamaños que encajan perfectamente.
*   **Interacción:** Al pasar el ratón, el borde del cubo brilla (efecto que recorre el borde) y el fondo revela una textura de fibra de carbono suave.

#### C. Confianza: Marquee Infinito Premium
*   **Mejora:** Los logos de las marcas (BMW, Audi, etc.) deben ser **monocromáticos metálicos** (plata oscuro) y encenderse con su color original + un brillo sutil al pasar el mouse.
*   **Velocidad:** Más lento, más solemne.

#### D. Footer "Monumental"
*   **Diseño:** Un footer que ocupa el 80% de la altura de la pantalla al final.
*   **Elemento:** Las siglas **"CVO"** gigantescas (300px+) recortadas o con contorno muy fino en el fondo, apenas visibles (`opacity-5`).
*   **CTA Final:** "¿Tu coche merece menos?" -> Botón magnético de WhatsApp.

---

## 4. COMPONENTES CLAVE A DESARROLLAR (Librería UI)

### 1. `SpotlightCard.jsx`
Una tarjeta que detecta la posición del mouse y crea un brilo radial localizado en el borde y superficie.
*Tecnología:* `framer-motion`, `radial-gradient` dinámico.

### 2. `MagneticButton.jsx`
Botones que "imantan" el cursor. Cuando acercas el mouse, el botón se mueve físicamente hacia él antes de hacer click.
*Sensación:* Táctil, premium, responsive.

### 3. `VelocityScroll.jsx`
Texto que se mueve horizontalmente basado en la velocidad del scroll del usuario.
*Uso:* Para textos como "EXCELENCIA • PRECISIÓN • GARANTÍA" pasando de fondo.

---

## 5. RESUMEN DE ACCIÓN INMEDIATA

1.  **Instalar dependencias:** `framer-motion` (ya está), `clsx`, `tailwind-merge` (para utilidades finas).
2.  **Actualizar `tailwind.config.js`:** Añadir colores "Dark Metal" y animaciones de spotlight.
3.  **Refactorizar `Hero.jsx`:** Implementar tipografía agresiva y spotlight.
4.  **Refactorizar `Services.jsx`:** Convertir a Bento Grid.

---
**Firma:**
*Tu Director de Marca Digital*
*Agencia MBN!FY STUDIO*
