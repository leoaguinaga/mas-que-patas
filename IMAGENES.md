# Imágenes de Más que Patas · prompts para Antigravity

Cada imagen va en `public/images/` con el nombre exacto de la tabla. Mientras una imagen no exista, la página muestra un recuadro celeste con su nombre, así que puedes ir agregándolas de a una.

Reglas para todas:
- Formato **.webp**, calidad 80, ancho máximo 1400 px.
- Estilo: fotografía realista, luz natural de día, ambiente de casa y de barrio. Nada de texto ni logos dentro de la imagen.
- Colores que combinan con la marca: pared blanca cálida `#FDFBF7`, azul cobalto `#1F4FD8`, amarillo `#F4C20D`, rojo `#E23B2E`, celeste `#BFE3F5`.
- El dibujo del perro y el gato del inicio y las huellas ya están hechos en código (SVG). No hace falta generarlos.
- Son imágenes para la **propuesta**. No muestran la fachada ni a las mascotas reales del negocio. Cuando el cliente acepte, se cambian por sus fotos reales (las mascotas, con permiso de los dueños).

| Archivo | Dónde aparece | Proporción |
|---|---|---|
| `consentido-toto.webp` | Los consentidos del barrio | 1:1 |
| `consentido-dulce.webp` | Los consentidos del barrio | 1:1 |
| `consentido-peter.webp` | Los consentidos del barrio | 1:1 |
| `consentido-berlyn.webp` | Los consentidos del barrio | 1:1 |
| `consentido-punki.webp` | Los consentidos del barrio | 1:1 |
| `grooming-bano.webp` | Así es un día de grooming canino | 4:5 vertical |
| `antes.webp` | Antes y después | 1:1 |
| `despues.webp` | Antes y después | 1:1 |
| `fachada-puerta-roja.webp` | Cómo llegar | 16:10 |
| `og.webp` (opcional) | Vista previa al compartir el enlace | 1200 × 630 |

---

## 1 a 5. Los consentidos del barrio · 1:1

Prompt base (igual para las cinco, para que parezcan una serie de fotos de polaroid):
```
Photorealistic square photo of [MASCOTA], sitting happily on a grooming table in a small, friendly neighborhood vet shop with a sky-blue wall behind. Freshly bathed and fluffy, wearing a small [COLOR] bandana. Bright natural daylight, warm and cheerful mood, slight film look like an instant camera photo. Centered, eye-level, no text, no logos, no people. 1:1.
```

| Archivo | [MASCOTA] | [COLOR] |
|---|---|---|
| `consentido-toto.webp` | a small white Maltese-poodle mix dog | cobalt blue |
| `consentido-dulce.webp` | a light brown Shih Tzu with a little top knot | yellow |
| `consentido-peter.webp` | a medium-sized black-and-white mixed-breed dog with a big smile | red |
| `consentido-berlyn.webp` | a young golden Labrador | cobalt blue |
| `consentido-punki.webp` | an orange tabby cat sitting calmly (no bandana, a small red collar instead) | red |

Nota: los nombres vienen de publicaciones públicas del negocio y están como ejemplo. Las razas son inventadas. Con el cliente se usan las fotos reales.

## 6. `grooming-bano.webp` · 4:5

```
Photorealistic vertical photo of a happy medium-sized dog getting a bath in a grooming tub, covered in white foam, a groomer's gloved hands gently massaging its back, only hands and forearms visible. Sky-blue tiled wall, a yellow towel and a cobalt-blue bottle on the shelf. Bright daylight, playful and clean mood, shallow depth of field, no text, no logos. 4:5.
```

## 7 y 8. Antes y después · 1:1

Usa el mismo perro, la misma pose y el mismo fondo en las dos, para que la comparación se vea real.

`antes.webp`
```
Photorealistic square photo of a Shih Tzu dog with long, messy, tangled grey-and-white fur covering its eyes, sitting on a grooming table against a plain warm white wall. Soft daylight, front view, centered. No text, no logos, no people. 1:1.
```

`despues.webp`
```
Photorealistic square photo of the same Shih Tzu dog after professional grooming: short, clean, fluffy grey-and-white fur, face trimmed so the eyes are visible, a small yellow bandana, sitting on the same grooming table against the same plain warm white wall. Same soft daylight, same front view and framing. No text, no logos, no people. 1:1.
```
Nota: si Antigravity permite usar la primera imagen como referencia, úsala para la segunda.

## 9. `fachada-puerta-roja.webp` · 16:10

```
Photorealistic daytime photo of a modest two-story house on a quiet residential street in a sunny Peruvian coastal city, painted warm white, with a bright red front door, potted green plants beside the entrance and a small paw-print shaped sign without any text. Clear sky, soft afternoon light, eye-level, no people, no readable text, no logos. 16:10 horizontal.
```
Nota: es una imagen de referencia de "la casa de la puerta roja", no la fachada real. Con el cliente se cambia por una foto de su local.

## 10. `og.webp` (opcional) · 1200 × 630

```
Wide photorealistic image of a happy small dog and an orange cat sitting together in front of a warm white wall with colorful painted paw prints in cobalt blue, yellow and red. Bright daylight, plenty of empty space on the right for a title. No text, no logos. 1200x630.
```
Si la agregas, añade en `src/layouts/Layout.astro`: `<meta property="og:image" content="/images/og.webp" />`.
