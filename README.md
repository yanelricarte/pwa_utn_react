# PWA UTN React

Proyecto base con **React + Vite** orientado a prácticas de **SPA** (Single Page Application) y, opcionalmente, **PWA**. Incluye guía paso a paso para publicar en **GitHub Pages** usando la dependencia **`gh-pages`** (sin GitHub Actions).

---

## Tabla de contenidos

* [Stack y propósito](#stack-y-propósito)
* [Conceptos clave](#conceptos-clave)
* [Estructura del proyecto](#estructura-del-proyecto)
* [Instalación y desarrollo](#instalación-y-desarrollo)
* [Ruteo en SPA y GitHub Pages](#ruteo-en-spa-y-github-pages)
* [Despliegue con gh-pages](#despliegue-con-gh-pages)

  * [Primera publicación](#primera-publicación)
  * [Publicaciones posteriores (cambios)](#publicaciones-posteriores-cambios)
* [Checklist rápido](#checklist-rápido)
* [Solución de problemas](#solución-de-problemas)
* [PWA (opcional)](#pwa-opcional)
* [Licencia](#licencia)

---

## Stack y propósito

* **React**: UI basada en componentes.
* **Vite**: entorno de desarrollo rápido (HMR) y build optimizado.
* **gh-pages (npm)**: publica el contenido estático en la rama `gh-pages` para que GitHub Pages lo sirva.

**Propósito didáctico:** construir una SPA, entender ruteo en el cliente y desplegar estático sin backend.

---

## Conceptos clave

1. **SPA**: una sola página HTML; el router cliente cambia vistas sin pedir páginas nuevas al servidor.
2. **Ruteo cliente**:

   * **`BrowserRouter`** (URLs limpias) necesita *fallback* en servidores estáticos.
   * **`HashRouter`** (`/#/ruta`) evita 404 sin configurar nada extra.
3. **Build estático**: Vite genera `dist/` con assets *hashados*.
4. **Base path (Vite)**: si se publica en `https://usuario.github.io/REPO/`, hay que fijar:

```js
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/pwa_utn_react/', // nombre exacto del repo
})
```

---

## Estructura del proyecto

```
pwa_utn_react/
├─ public/           # estáticos tal cual
├─ src/              # componentes y lógica React
│  ├─ main.jsx
│  └─ ...
├─ index.html
├─ vite.config.js
├─ package.json
└─ README.md
```

---

## Instalación y desarrollo

```bash
git clone https://github.com/yanelricarte/pwa_utn_react.git
cd pwa_utn_react
npm install
npm run dev
```

Abrí la URL que indique Vite (p. ej. `http://localhost:5173`).

---

## Ruteo en SPA y GitHub Pages

* Con **`BrowserRouter`**:

  * Al refrescar `/ruta`, GitHub Pages intenta `/ruta/index.html` → **404**.
  * Solución: crear fallback copiando `index.html` → `404.html` en el build.
  * Si la app vive en subpath, usar `basename="/pwa_utn_react"` en `BrowserRouter`.

* Con **`HashRouter`**:

  * No requiere fallback (el servidor siempre sirve `/index.html`).

> Recomendación inicial: usar **`HashRouter`**; luego practicar `BrowserRouter` + fallback.

---

## Despliegue con gh-pages

> Este proyecto usa **solo** la dependencia `gh-pages`. No se requiere GitHub Actions.

### Scripts y configuración (una vez)

1. **Dependencia**

```bash
npm i -D gh-pages
```

2. **Vite base path** (nombre exacto del repo)

```js
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/pwa_utn_react/',
})
```

3. **Scripts en `package.json`**

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist",
    "postbuild": "cp dist/index.html dist/404.html"
  }
}
```

* `predeploy`: asegura que exista `dist/` antes de publicar.
* `postbuild`: crea `404.html` para evitar 404 al refrescar rutas (SPA).

---

### Primera publicación

1. (Opcional, recomendado) versionar:

```bash
git add .
git commit -m "chore: primera publicación"
git push origin main
```

2. **Publicar**:

```bash
npm run deploy
```

3. **Habilitar GitHub Pages**:

* Repo → **Settings → Pages**

  * **Source**: `Branch = gh-pages`
  * **Folder**: `/ (root)`
* URL de producción:
  `https://yanelricarte.github.io/pwa_utn_react/`

> La publicación puede demorar ~1 minuto. Forzá recarga (Ctrl/Cmd+Shift+R) o probá incógnito.

---

### Publicaciones posteriores (cambios)

Cada vez que edites el código y quieras publicar:

```bash
# (opcional pero recomendado)
git add .
git commit -m "feat: descripción del cambio"
git push origin main

# publicar
npm run deploy
```

Esto ejecuta `predeploy` → `build` (genera `dist/`) y luego `gh-pages` sube `dist/` a la rama `gh-pages`.
**No edites `gh-pages` manualmente**; la maneja la librería.

---

## Checklist rápido

* [ ] `vite.config.js` → `base: '/pwa_utn_react/'`.
* [ ] `npm i -D gh-pages`.
* [ ] Scripts `predeploy` / `deploy` / `postbuild` en `package.json`.
* [ ] `npm run deploy` crea/actualiza rama `gh-pages`.
* [ ] **Settings → Pages** apunta a `gh-pages` (root).
* [ ] Si usás `BrowserRouter`: existe `dist/404.html`.

---

## Solución de problemas

* **Pantalla en blanco / 404 de JS/CSS**
  Falta `base` en Vite. Los assets se piden en `/assets/...` en vez de `/pwa_utn_react/assets/...`.

* **404 al refrescar una ruta**
  Agregar fallback: `"postbuild": "cp dist/index.html dist/404.html"` o usar `HashRouter`.

* **`ENOENT: .../dist` al publicar**
  No existe `dist/`. Ejecutar `npm run build` o verificar que `predeploy` esté definido.

* **No aparece el sitio**

  * Confirmar que exista la rama `gh-pages` (se crea con `npm run deploy`).
  * Settings → Pages apunta a `gh-pages` (root).
  * Probar en incógnito (caché).

---

## PWA (opcional)

Para añadir capacidades PWA (manifest, service worker, offline):

1. `npm i -D vite-plugin-pwa`
2. Configurar `VitePWA` en `vite.config.js`, con `start_url` y `scope` en `/pwa_utn_react/`.
3. `npm run deploy` y auditar con **Lighthouse** (Chrome DevTools).

> Nota: en GitHub Pages, `start_url` y `scope` deben incluir el subpath del repo.

---

## Licencia

MIT 
