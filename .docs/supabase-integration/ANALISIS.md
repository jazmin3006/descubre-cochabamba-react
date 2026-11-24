# Integración con Supabase · Descubre Cochabamba

## Fuente académica

Se revisó la copia legible del informe «Análisis de entidad, operaciones CRUD y seguridad» de 11 páginas. Describe la versión previa de la aplicación y presenta permisos de negocio propuestos. La copia del PDF incluida en el proyecto se conserva como fuente original. La copia legible se encuentra en el [informe académico](https://chatgpt.com/library?file_id=libfile_57aa7a6ca3688191a3c9cb861530b181&account_id=personal).

| Páginas | Dato u operación | Correspondencia | Verificación |
|---|---|---|---|
| 3–5 | Destino turístico y atributos | `public.destinations`, `listDestinations`, catálogo de React | Modelo y fuente revisados |
| 6–7 | Lectura pública del catálogo | SELECT con RLS para anónimo y autenticado | Política declarada en SQL |
| 6–7 | Recorrido personal | React y navegador, clave `cochaRoute` | Código revisado |
| 6–8 | Crear solicitud | `BookingSection` y `createReservation` | Compilación local |
| 8–10 | Privacidad y propiedad | Historial y política de propietario | Pendiente en nube |
| 6 y 10 | Administración, edición y cancelación | Propuestas académicas | Sin especificación operativa suficiente para implementar permisos |

## Modelo físico

- **destinations**. UUID primario generado, slug de texto único, nombre, categoría, ubicación, tiempo de visita, precio, URL de imagen y descripción obligatorios. Valoración numérica opcional. Fecha de creación automática.
- **reservations**. UUID primario generado, código de texto único, UUID de destino, fecha, hora, cantidad de personas, nombre, correo, teléfono y fecha de creación obligatorios. Cantidad entre 1 y 15. La nueva migración añade `user_id` UUID, nullable para conservar filas históricas. Las inserciones autenticadas reciben la identidad activa por defecto.
- **Relaciones**. Un destino puede tener cero o muchas reservas. Cada reserva referencia un destino y restringe su eliminación mientras exista una reserva asociada. Una cuenta puede tener cero o muchas reservas. La eliminación de la cuenta deja la referencia nula y mantiene la solicitud en la base para su tratamiento administrativo.
- **Permisos**. Catálogo público. Reservas nuevas de usuarios autenticados, con lectura propia limitada por columnas. El recorrido sigue local. El PDF no define un estado de cancelación, política de retención ni un rol administrativo operativo.

## Diferencias y decisiones

La migración inicial ya existía en el código. El PDF original describe una etapa anterior, en la que la reserva se guardaba localmente. La integración añade propiedad, validación de fecha en horario de Bolivia, horarios permitidos y un historial. Las reservas anteriores permanecen sin asociar y conservadas. La aplicación utiliza el registro de auditoría de Supabase Auth para los eventos de cuenta, según la configuración del proyecto.

