Este es un artículo de ejemplo. Existe para que veas cómo se escribe y cómo queda; bórralo cuando publiques el primero tuyo.

## Tres pasos

1. Crea una carpeta en `content/articles/` con el nombre corto del artículo, por ejemplo `suavizado-gaussiano`.
2. Dentro, escribe el texto en `es.md`. Si quieres traducirlo, añade `pt.md` y `en.md`.
3. Añade una entrada en `content/articles.js` con el mismo nombre de carpeta, la fecha, el título y un resumen.

Si un artículo solo existe en un idioma, el sitio lo muestra igualmente y avisa al lector de que no está traducido.

## Lo que puedes escribir

El texto es Markdown. Tienes **negrita**, *cursiva*, [enlaces](https://www.linkedin.com/in/joaogabrielgsl) y `código en línea`.

> Las citas se ven así. Úsalas para la idea que quieres que alguien recuerde.

Los bloques de código conservan los espacios:

```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
print(ventas.groupby("pais")["importe"].sum())
```

Las tablas también funcionan:

| Formato | Para qué sirve |
| --- | --- |
| `## Título` | Secciones del artículo |
| `![texto](foto.jpg)` | Imágenes guardadas en la misma carpeta |
| `---` | Una línea de separación |

### Imágenes

Guarda la imagen en la carpeta del artículo y escribe `![Descripción](nombre.jpg)`. La ruta es relativa a esa carpeta, así que no hace falta escribir nada más.

---

Eso es todo. Cuando tengas el primer artículo real, cambia `draft: true` por `draft: false` en su entrada del índice.
