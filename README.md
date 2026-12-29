# Portafolio de Michael Valdiviezo

Sitio personal: apps propias, paquetes open source y trayectoria.
Publicado en [dev-portfolio-two-gamma.vercel.app](https://dev-portfolio-two-gamma.vercel.app).

React 19, TypeScript, Tailwind CSS 4, Vite 8 y Vitest.

## Actualizar el contenido

Todo el texto sale de [`src/data/portfolio.data.ts`](src/data/portfolio.data.ts):

| Qué cambia | Dónde |
|---|---|
| Una app nueva | `apps`, con sus capturas en `public/apps/` (WebP, 520 px de ancho) |
| Un paquete o sus descargas | `packages` y la fecha en `packagesMeasuredOn` |
| Un trabajo | `experience`; `parallelTo` lo dibuja como ramal |
| El CV | Reemplazar `public/cv/Michael-Valdiviezo-CV.pdf` |

`featured: true` da a una app el panel ancho con tres capturas; las demás usan una.
Las pruebas fallan si un dato apunta a una imagen que no existe.

## Diseño

- **Colores y tipografía:** tokens al inicio de `src/index.css`, con tema claro y oscuro. La base es neutra porque cada panel toma la paleta de su app.
- **Isla de navegación:** arriba en escritorio; en el teléfono, abajo y expandible.
- **Trayectoria:** una línea con estaciones; los trabajos simultáneos salen como ramal.
- **Accesibilidad:** contraste AA, foco visible, navegación por teclado y `prefers-reduced-motion`.

## Desarrollo

```bash
npm install
npm run dev
```

```bash
npm test
npm run lint
npm run build
```
