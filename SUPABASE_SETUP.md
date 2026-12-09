# Configuración de Supabase Cloud

## Entorno y resultado

- Windows x64, Node.js 24.19.0 y npm 11.17.0.
- React 19, Vite 7 y npm. El proyecto ya incluía el SDK y la CLI como dependencia de desarrollo. El paquete local de CLI declara la versión 3.2.0.
- La copia original contiene `supabase/config.toml` y una referencia de vínculo que coincide con el host de su `.env`. El ZIP corregido contiene la configuración y las migraciones. El vínculo de la máquina se debe restaurar mediante la CLI.
- `npm.cmd run build` completado en la copia. El script `lint` apunta a ESLint y la dependencia no estaba instalada. El script `test` indica que no hay pruebas configuradas.
- La CLI falló al escribir su archivo de telemetría en el perfil del usuario. La consulta HTTPS falló en la resolución DNS del entorno. La sesión Cloud, las políticas aplicadas y la ejecución con cuentas reales quedan pendientes.

## Variables y ejecución local

Desde la raíz de la copia, ejecutar `npm.cmd ci`. Copiar `.env.example` como `.env` y completar `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` con los valores del proyecto existente. Si se trabaja en la carpeta original, conservar su `.env`. Iniciar con `npm.cmd run dev` y abrir la URL que muestra Vite, incluido el subdirectorio configurado.

En Supabase Cloud, verificar el proveedor Email y añadir la URL local exacta que usa el sitio a las redirecciones de Auth. Para GitHub Pages, añadir también la URL publicada y proporcionar las dos variables Vite durante la compilación. Los valores de entorno no viajan en este ZIP.

## Vínculo y migraciones

Usar la referencia de **Descubre Cochabamba**, visible en su panel. Si `projects list` solicita autenticación, ejecutar `npx.cmd supabase login` en la terminal. El siguiente bloque se ejecuta en PowerShell desde la raíz del proyecto.

```powershell
npx.cmd supabase --version
npx.cmd supabase projects list
$projectRef = Read-Host 'Referencia de Descubre Cochabamba'
npx.cmd supabase link --project-ref $projectRef
npx.cmd supabase migration list --help
npx.cmd supabase db push --help
```

Con CLI 3.x, usar la sintaxis remota que indique `--help`. Cuando admita `--remote`, ejecutar:

```powershell
npx.cmd supabase migration list --remote
npx.cmd supabase db push --dry-run --remote
npx.cmd supabase db push --remote
npx.cmd supabase migration list --remote
```

Si la instalación admite `--linked`, usarlo en lugar de `--remote`. Comprobar el destino y las versiones en el dry-run antes de aceptar. Si la inicial ya figura en remoto, la nueva migración de propiedad es la operación esperada. Si la inicial aparece pendiente, revisar el historial y el esquema antes de aceptar su ejecución.

## Verificación de Auth

Abrir **Mi cuenta**, registrarse con un correo propio de prueba, confirmar el correo si el proyecto lo requiere e iniciar sesión. Crear una solicitud y volver a Mi cuenta para comprobar el historial tras recargar. Repetir con otra cuenta para verificar el aislamiento. Revisar los eventos de Supabase Auth en el panel del proyecto. La integración usa la auditoría propia de Auth y carece de una tabla pública de credenciales o sesiones.

### Correo para evaluadores y visitantes

1. Obtén una dirección de remitente verificada y las credenciales SMTP de un proveedor de correo transaccional.
2. En el proyecto de Supabase, abre **Authentication → Emails → SMTP Settings**, activa el SMTP personalizado y completa el remitente, servidor, puerto, usuario y contraseña. Guarda las credenciales solo en el panel.
3. Comprueba en **URL Configuration** que está autorizada la [URL pública del proyecto](https://jazmin3006.github.io/descubre-cochabamba-react/) con su barra final. Mantén activa la confirmación de correo.
4. Prueba el registro y la recuperación con un correo externo al equipo del proyecto. Luego inicia sesión y verifica una reserva en **Mis reservas**.

Para una evaluación con fecha fija, prepara una cuenta de prueba dedicada, comprueba su acceso desde una ventana privada y entrega sus datos por un canal privado. Así el evaluador puede pulsar **Iniciar sesión** y probar las reservas sin solicitar un correo durante la evaluación. Consulta la [guía de correo de Supabase](https://supabase.com/docs/guides/auth/auth-smtp).

### Inicio de sesión con Google

1. En [Google Auth Platform](https://console.cloud.google.com/auth/overview), configura la marca y la audiencia. Para una evaluación con la aplicación en modo de prueba, agrega las cuentas de Google autorizadas en **Audience → Test users**.
2. Crea un cliente OAuth de tipo **Web application**. Usa `https://jazmin3006.github.io` como origen autorizado y `https://hpzyghhkipewskznkpil.supabase.co/auth/v1/callback` como URI de redirección autorizada.
3. En **Supabase → Authentication → Sign In / Providers → Google**, habilita el proveedor y guarda el identificador y el secreto del cliente. El secreto queda en Supabase.
4. En **Supabase → Authentication → URL Configuration**, autoriza `https://jazmin3006.github.io/descubre-cochabamba-react/?acceso=google` además de la URL base.
5. Cuando el proveedor esté habilitado, crea la variable de GitHub Actions `VITE_GOOGLE_SIGN_IN=true`, despliega el sitio y prueba que **Continuar con Google** abre Reservas al volver.

Consulta los requisitos de audiencia y permisos en la [guía de Google para Supabase](https://supabase.com/docs/guides/auth/social-sign-in/auth-google).

## Archivos modificados

- `src/App.jsx` y `src/components/AccountSection.jsx` integran navegación, sesión e historial.
- `src/components/BookingSection.jsx` solicita sesión y usa destinos con UUID remoto.
- `src/services/supabaseData.js` inserta por UUID y conserva la consulta del catálogo.
- `supabase/migrations/20261124215000_reservation_ownership.sql` añade propiedad, validaciones y permisos.
- `docs/analisis-entidad-crud-seguridad.md` y `.docs/supabase-integration/` contienen el informe y las comprobaciones.

Referencias. [CLI de Supabase](https://supabase.com/docs/reference/cli/introduction) y [auditoría de Auth](https://supabase.com/docs/guides/auth/audit-logs).

