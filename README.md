# Portafolio personal

Portafolio y blog personal bilingüe (ES/EN), construido con Next.js, React, TypeScript, Tailwind CSS y shadcn/ui. Desplegado en Vercel.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) y [Magic UI](https://magicui.design/)
- [Motion](https://motion.dev/)
- [Content Collections](https://www.content-collections.dev/) + MDX para el blog
- [pnpm](https://pnpm.io/) como gestor de paquetes

## Features

- Contenido editable desde un único archivo de configuración: [`src/data/resume.tsx`](./src/data/resume.tsx)
- Soporte de idioma español/inglés
- Tema claro/oscuro
- Blog con MDX, resaltado de código y paginación
- Diseño responsive
- Cabeceras de seguridad configuradas en `next.config.mjs`

## Desarrollo local

Requisitos: Node.js 20.9+ y pnpm.

1. Instala dependencias:

   ```bash
   pnpm install
   ```

2. Inicia el servidor de desarrollo:

   ```bash
   pnpm dev
   ```

3. Abre [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando | Descripción |
| --- | --- |
| `pnpm dev` | Inicia el servidor de desarrollo |
| `pnpm build` | Genera el build de producción |
| `pnpm start` | Inicia el servidor de producción |
| `pnpm lint` | Ejecuta ESLint |
| `pnpm lint:fix` | Ejecuta ESLint y corrige errores automáticamente |

## Estructura del proyecto

```text
content/                 Artículos del blog en MDX
src/
  app/                   Rutas y layouts de Next.js (App Router)
  components/            Componentes de UI y secciones del portafolio
  data/resume.tsx        Configuración principal del portafolio
  lib/                   Utilidades
public/                  Recursos estáticos
content-collections.ts   Configuración de la colección de posts
pnpm-workspace.yaml      Configuración de pnpm (allowBuilds)
```

## Contenido

- **Portafolio:** edita [`src/data/resume.tsx`](./src/data/resume.tsx).
- **Blog:** agrega archivos `.mdx` dentro de `content/` con el frontmatter requerido (`title`, `publishedAt`, `summary`, `content`).

## Deploy en Vercel

1. Importa el repositorio en [Vercel](https://vercel.com/new).
2. Vercel detecta pnpm por `pnpm-lock.yaml` y ejecuta `pnpm install` y `pnpm build`.
3. No requiere variables de entorno.

### Nota sobre `pnpm-workspace.yaml`

La sección `allowBuilds` debe contener valores booleanos (`true`/`false`), no placeholders. Un valor como `set this to true or false` hace fallar `pnpm install` en Vercel con `[BUILD_UTILS_SPAWN_1]`.

La versión de pnpm está fijada en `package.json` mediante `"packageManager": "pnpm@12.3.4"`, para que Vercel no use pnpm 9 (que falla con `packages field missing or empty` al leer este workspace).

## Licencia

Licenciado bajo la [licencia MIT](./LICENSE).
