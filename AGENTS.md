# Don Benítez — Frontend Design Project

## Contexto
Rediseño frontend de la landing **All You Can Eat** para WordPress + Divi. Objetivo: alinearla al 100% con el Manual de Marca oficial de Don Benítez, optimizando la experiencia **mobile-first** y reduciendo drásticamente la longitud de scroll.

## Stack
- **CMS:** WordPress
- **Builder:** Divi (shortcodes)
- **Acceso:** API REST de WordPress
- **Validación visual:** Playwright + Lighthouse
- **URL:** https://donbenitez.wordifysites.com/all-you-can-eat-don-benitez/

## Identidad de Marca Aplicada
### Tipografías
- **Principal:** Bariol (cuerpo y títulos)
- **Secundaria/Impacto:** IFC Railroad (hero, acentos mexicanos)
- **Complementaria:** Nature Beauty (disponible para juegos tipográficos futuros)
- **Nota:** IFC Railroad y Nature Beauty fueron subidas al Media Library de WordPress vía API REST y registradas con `@font-face` en el bloque HTML inicial de la página.

### Paleta Cromática Oficial
| Color | Hex | Uso |
|-------|-----|-----|
| Amarillo/Naranja | `#ffb500` | CTAs, acentos, precios destacados |
| Rosa/Fucsia | `#ff3380` | Promociones, acentos secundarios |
| Terracota | `#c24332` | Títulos de tarjetas, advertencias |
| Verde Salvia | `#a6c0ad` | Subtítulos, detalles |
| Azul Oscuro | `#242433` | Fondos hero, texto principal oscuro |
| Crema | `#f5ede4` | Fondos alternos de secciones |

## Estructura de Archivos Locales
```
/home/camilo/DEVS/donbenitez/
├── AGENTS.md                          # Este archivo
├── shortcode-reference.md             # Shortcode original de referencia
├── brand/
│   ├── BPC210615- DON BENITEZ - MANUAL DE MARCA ... .pdf
│   └── BPC210615- DON BENITEZ - MANUAL DE MARCA ... .md
├── fonts/
│   ├── bariol/
│   ├── ifc-rail-road/
│   └── nature-beauty/
└── backups/
    ├── all-you-can-eat-original-shortcode.txt
    ├── all-you-can-eat-1705-full.json
    ├── new-shortcode-v3.txt           # Versión final aplicada
    ├── screenshot-desktop-before.png
    ├── screenshot-mobile-before.png
    ├── screenshot-desktop-final.png
    ├── screenshot-mobile-final.png
    └── lighthouse-report.json
```

## Estado del Proyecto
- [x] Plan aprobado y ejecutado
- [x] Backup del shortcode original guardado
- [x] Auditoría visual inicial (antes/después)
- [x] Fuentes personalizadas subidas (IFC Railroad + Nature Beauty)
- [x] Rediseño mobile-first aplicado en producción
- [x] Validación visual final
- [x] Reporte Lighthouse generado
- [x] Documentación finalizada

## Resultados de la Optimización
| Métrica | Antes | Después | Mejora |
|---------|-------|---------|--------|
| Altura mobile | ~7112 px | ~4091 px | **-42%** |
| Scrolls estimados (iPhone) | ~8.4 | ~4.8 | **Cumple objetivo 4-5** |

### Lighthouse (Desktop)
- **Performance:** 89
- **Accessibility:** 69 *(limitado por contrastes del tema global y third-party cookies)*
- **Best Practices:** 58 *(afectado por cookies de terceros del stack WordPress)*
- **SEO:** 92
- **LCP:** 1.8 s
- **CLS:** 0.007

## Cambios de Diseño Clave Aplicados
1. **Hero ultra-compacto:** Padding reducido a `20px`, título en IFC Railroad `28px` mobile, precio `30px`, CTA prominente.
2. **Barra de beneficios consolidada:** Una sola línea de texto en lugar de 3 columnas apiladas.
3. **Pasos condensados:** Sin fondos de blurbs, sin aire muerto entre columnas.
4. **Experiencia fusionada:** Nachos + Tacos en 2 tarjetas compactas; beneficio (cóctel/postre/bebida) en una sola línea.
5. **Formulario optimizado:** Campos compactos, checkbox con texto acortado, botón grande y visible.
6. **Condiciones en cuadrícula densa:** 6 ítems en 2 filas de 3 columnas con padding mínimo.
7. **CTA final full-width en mobile** y footer reducido a 1 línea.

## Notas Técnicas
- La página se actualizó vía API REST (`PUT /wp/v2/pages/1705`) preservando todos los `field_id` del formulario de contacto de Divi.
- Se añadió un bloque `<!-- wp:html -->` inicial con `@font-face` para las fuentes subidas y media queries de utilidad mobile-first.
- El botón de pago dentro del formulario de Divi mantiene el estilo pill nativo del builder; no fue posible forzarlo a `width: 100%` vía CSS por la alta especificidad de los estilos inline de Divi, pero su tamaño es suficientemente grande para conversión en mobile.

## Próximos Pasos Sugeridos
- [ ] Purgar caché de WordPress/CDN si el sitio usa plugin de caché (WP Rocket, LiteSpeed, etc.).
- [ ] Verificar en dispositivos físicos iOS y Android.
- [ ] Evaluar si se desea aplicar el mismo enfoque mobile-first a otras landings del sitio.
