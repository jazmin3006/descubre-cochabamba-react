# Descubre Cochabamba

Aplicación turística con React, Vite y Supabase. Permite explorar destinos, armar un recorrido y solicitar reservas. El recorrido se conserva en el navegador. El catálogo, las cuentas y las reservas se gestionan en Supabase.

- [Sitio público](https://jazmin3006.github.io/descubre-cochabamba-react/)
- [Versiones de GitHub](https://github.com/jazmin3006/descubre-cochabamba-react/releases)
- [Checklist de calidad](docs/checklist-calidad.md)
- [Backlog priorizado](docs/backlog.md)

## Ejecutar y compilar

Usa Node.js 20.19 o posterior dentro de la rama 20, o Node.js 22.12 o posterior. En la raíz del repositorio, copia `.env.example` a `.env` y configura `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` con la URL del proyecto y su clave publicable. Estas dos variables se incluyen en el cliente. Mantén las claves administrativas y demás secretos fuera de las variables `VITE_*`.

```bash
npm ci
npm run dev
```

Abre [el sitio local](http://localhost:5173/descubre-cochabamba-react/). Para generar y revisar el sitio de producción, ejecuta:

```bash
npm run build
npm run preview
```

Vite genera `dist/` con la base `/descubre-cochabamba-react/`. También genera `dist/404.html` para que GitHub Pages cargue la aplicación al abrir una ruta interna directamente.

## Flujo de uso

1. En **Lugares**, busca un destino o filtra por categoría, abre su ficha y agrégalo a **Mi recorrido**.
2. En **Reservas** se muestran todos los campos. Si visitas el sitio sin sesión, pulsar el formulario abre **Iniciar sesión**.
3. Tras iniciar sesión, elige un destino y completa la solicitud. La confirmación muestra el código y la sección **Mi cuenta** muestra el historial.
4. En **Iniciar sesión** puedes mostrar u ocultar la contraseña y solicitar un enlace de recuperación por correo.

## Despliegue

En **Settings → Pages**, selecciona **GitHub Actions** como fuente. En las variables de Actions configura `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`. El flujo [Deploy to GitHub Pages](.github/workflows/deploy.yml) ejecuta `npm ci`, compila y publica `dist/` con cada cambio en `main`. También se puede ejecutar manualmente.

En Supabase Auth habilita el proveedor de correo y autoriza la URL base del sitio, con la barra final, para los enlaces de confirmación y recuperación. Autoriza también la URL local si vas a probar el correo desde desarrollo. Las migraciones están en [`supabase/migrations/`](supabase/migrations/) y la configuración se amplía en [SUPABASE_SETUP.md](SUPABASE_SETUP.md).
