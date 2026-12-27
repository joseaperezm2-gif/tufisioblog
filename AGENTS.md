- No crear componentes de más de 200 líneas.
- No duplicar lógica.
- Priorizar componentes reutilizables.
- Mantener cumplimiento WCAG 2.2 AA.
- Usar rem en lugar de px cuando sea apropiado.
- No introducir dependencias nuevas sin justificación.
- Mantener un diseño consistente basado en un único sistema de espaciado y tipografía.

## Decisiones del proyecto (v3 - blog puro)

### Identidad y enfoque
- **Tipo de sitio**: Blog educativo de fisioterapia (TuFisioBlog)
- **Propósito**: Divulgación de contenido sobre fisioterapia basada en evidencia
- **NO es**: Web de servicios, contacto o contratación
- **Autor**: José Antonio Pérez Marco (fisioterapeuta colegiado)

### Estructura de navegación
- **Menú principal**: Inicio, Blog, Sobre mí
- **Sin**: Servicios, Contacto, WhatsApp
- **Footer**: Logo + Menú + Legal/Contacto (email, ubicación, redes sociales)

### Páginas activas
- `HomePage` — Hub de blog con buscador, posts destacados, categorías, newsletter, posts recientes, autor teaser
- `BlogPage` — Listado de artículos con filtros por categoría y búsqueda
- `BlogPostPage` — Artículo individual con contenido relacionado
- `AboutPage` — Información del autor (historia, credenciales, valores, formación)
- `NotFoundPage` — Página 404

### Gestión de contenido
- Artículos en Markdown con frontmatter bajo `src/content/posts/`
- Categorías predefinidas: Dolor, Ejercicio terapéutico, Lesiones y recuperación, Post-operatorio, Fisioterapia deportiva, Salud y bienestar
- Buscador global filtra únicamente artículos del blog

### Elementos eliminados (no reintroducir)
- Páginas de servicios y detalle de servicio
- Página de contacto y formulario
- Botón flotante de WhatsApp
- CookieBanner
- Secciones: testimonios, estadísticas, proceso, por qué elegirnos, valores/servicios teaser
- Navegación de servicios en header/footer

### Diseño y UX (v3.2 — rediseño "Sanidad moderna")
- **Dirección estética**: comercial moderna de salud — vibrante, cercana y orientada a captar lectores
- **Tipografías**: Sora (titulares, geométrica audaz), Public Sans (cuerpo), JetBrains Mono (micro-etiquetas puntuales). Cargadas desde Google Fonts en `index.html`
- **Paleta activa "Turquesa + Navy + Coral"**: turquesa (#0D9488), navy profundo (#0B2330), coral (#FF6B4A), fondos helados (#F4F8FA). Tema oscuro carbón azulado con menta brillante (#2DD4BF)
- **Sistema de paletas intercambiables**: todos los colores son tokens semánticos CSS (`--color-*`) definidos en `src/styles/globals.css` (`:root` y `[data-theme='dark']`). Tailwind referencia esos tokens. **Para cambiar la paleta: editar solo los tokens en globals.css** (hay 2 paletas alternativas comentadas al final del archivo). Los componentes nunca deben usar colores literales
- **Tema claro/oscuro**: atributo `data-theme` en `<html>`, script anti-FOUC en `index.html`, `ThemeProvider`/`useTheme` (`src/hooks/useTheme.tsx`) y `ThemeToggle` en el header. Elección persistida en `localStorage` y respeta `prefers-color-scheme`
- **Plantilla de artículo (BlogPostPage)**: cabecera limpia sobre fondo sólido con chip de categoría, título Sora, meta del autor (avatar + nombre + fecha + lectura), botón compartir e imagen destacada en tarjeta redondeada; barra de progreso de lectura fija; tabla de contenidos (TOC) en sidebar con anclas a los `h2`; chips de tags al final; artículos relacionados como grid de tarjetas; CTA final sobre fondo de marca
- **Motivos visuales**: botones pill, tarjetas redondeadas (1rem) elevadas con sombras tintadas, chips/badges de confianza (hero), gradiente turquesa→coral en titulares clave, NewsletterBox con gradiente de marca
- **Hero comercial**: badge "Nuevo artículo cada semana", buscador-pill con CTA integrado, chips de confianza (colegiado + evidencia)
- Newsletter: placeholder "Próximamente" (sin integración real)
- Lead magnet / guía gratuita en PDF: aplazado
- Fotos del kit digital: el usuario las gestionará manualmente; no tocar `src/assets/images/` salvo reemplazos coordinados

### Ramas
- Rama activa de desarrollo: `v2-content-hub`
- Rama de respaldo de la versión original: `v1-legacy`

### Variables de entorno
- `VITE_SITE_NAME`: TuFisioBlog
- `VITE_SITE_DESCRIPTION`: Blog educativo de fisioterapia basada en evidencia
- Sin variables de WhatsApp ni teléfono
- Contacto: solo email y ubicación
