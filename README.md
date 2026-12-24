# phootflow-web

Landing de **PhootFlow Desktop**, publicada en <https://phootflow.com> con GitHub Pages.

El botón de descarga apunta siempre a la última versión publicada en
[phootflow-releases](https://github.com/davidcaptart-glitch/phootflow-releases/releases/latest),
así que no hay que tocar la web en cada release.

## Desarrollo

```
npm ci --legacy-peer-deps --registry=https://registry.npmjs.org/ --replace-registry-host=always
npm run dev
```

## Publicación

Cada push a `main` compila la web y la publica en GitHub Pages
(`.github/workflows/pages.yml`). El dominio está en `public/CNAME`.

Requisito (una vez): **Settings → Pages → Source: «GitHub Actions»** y
*Custom domain* `phootflow.com`.

DNS:

- `phootflow.com`: registros A a `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `www`: CNAME a `davidcaptart-glitch.github.io`

## La página (`src/`)

- **Oficios de la portada: `src/data/trades.ts`.** Para poner, quitar u ordenar uno solo se toca ese archivo
  (y sus imágenes: `public/assets/web/<id>.webp`, `<id>-m.webp` y `icons/<id>.svg`).
- Módulos: `src/data/modules.ts` · Textos ES/EN: `src/i18n/translations.ts` · Descargas: `src/config/download.ts`.
- Las secciones conservan los enlaces antiguos (`#download`, `#mobile`, `#escanear`, `#contact`…) junto a los nuevos.
