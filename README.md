# Más que Patas · landing (propuesta FoxCode)

Astro 7 + React + Tailwind CSS 4.

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # genera dist/
```

## Dónde se cambia cada cosa
- **Textos, horarios, precios, mascotas, preguntas:** `src/data/site.ts`
- **Colores y tipografías:** `src/styles/global.css` (bloque `@theme`)
- **Secciones:** `src/components/` y el orden en `src/pages/index.astro`
- **Imágenes:** `public/images/`. Los prompts están en `IMAGENES.md`.
- **"¿Está abierto ahora?":** `src/components/ScheduleTimeline.tsx` (isla React con la línea del día, usa la hora de Lima y los turnos de `hours.shifts`)
- **Dibujos del mural (perro, gato, huellas):** `src/components/Doodles.astro` y `Paw.astro`

## Datos reales y datos de ejemplo
Todo lo marcado `// EJEMPLO` en `src/data/site.ts` es inventado para presentar la idea y hay que confirmarlo con la veterinaria:
- Horario exacto de cada turno (en Google Maps solo se ve que el turno tarde abre a las 4:30 p. m.).
- Precios de grooming canino y de clínica.
- Los pasos del grooming canino.
- Las 3 opiniones (textos de muestra, no son reseñas reales).
- Enlaces de Facebook e Instagram.
- Los nombres de "Los consentidos del barrio" salen de publicaciones públicas del negocio; las fotos son generadas y se cambian por las reales, con permiso.

Reales (Google Maps, 17/12/2026): nombre, dirección Los Cerezos 110, teléfono 993 553 969, 4.7 estrellas con 70 reseñas, la puerta roja y el mural de la pared.

**WhatsApp:** se usa el 993 553 969 porque es el número publicado y es un celular, pero no está confirmado que sea su WhatsApp. Confírmalo antes de enviar la propuesta.

La franja superior "Propuesta de diseño de FoxCode" y la etiqueta `noindex` se quitan cuando el cliente acepte.
