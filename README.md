# Mis currículums

Sitio estático hecho con React y Vite para publicar y descargar currículums en PDF.

## Requisitos
- Node.js (versión LTS)
- npm

## Ejecutar localmente
```bash
npm install
npm run dev
```

Abrí la URL que muestra Vite (normalmente http://localhost:5173).

## Probar la compilación
```bash
npm run build
npm run preview
```

## Publicar en Vercel
1. Subí este proyecto a un repositorio de GitHub.
2. En Vercel, elegí **Add New → Project** e importá ese repositorio.
3. Vercel detectará Vite automáticamente.
4. Dejá el comando de build como `npm run build` y el directorio de salida como `dist`.
5. Presioná **Deploy**.

Los PDF están dentro de `public/cvs` y se publican como archivos estáticos.
