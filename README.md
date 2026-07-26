# Yemaya Club de Mar

## Regla de marca

La marca se escribe siempre `YEMAYA` o `Yemaya Club de Mar`, sin acento. Esta regla aplica a textos visibles, nombres descriptivos, contenido accesible, metadata, SEO, mensajes y futuros cambios del proyecto. Nunca debe agregarse un acento al nombre.

Toda imagen generada, renderizada o fuertemente editada que represente una instalación futura debe implementarse mediante `ProjectedImage` y mostrar el caption: “Visualización de la renovación proyectada”. Las fotografías actuales no llevan esa leyenda.

Sitio desarrollado con Next.js App Router y exportación estática para GitHub Pages.

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilación estática

```bash
npm run build
```

El resultado se genera en `out/`. El workflow de GitHub Actions compila y publica esa carpeta automáticamente al hacer push a `main`.
