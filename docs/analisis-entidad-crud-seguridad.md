# Descubre Cochabamba · Entidad, CRUD y seguridad

## Descripción del sistema

Descubre Cochabamba es una aplicación React y Vite para explorar destinos turísticos mediante búsqueda, filtros y fichas de detalle.
El catálogo consulta Supabase y conserva un conjunto estático de respaldo para la exploración.
El recorrido personal persiste en el navegador. Las solicitudes de reserva se envían a Supabase.
La copia actual incorpora Supabase Auth y una consulta de reservas propias cuyo funcionamiento en la nube queda por verificar.

## Entidad principal · Destino turístico

El destino es el objeto central de la exploración. La aplicación lo presenta en el catálogo y lo utiliza al planificar recorridos y al reservar. Los atributos de PostgreSQL corresponden a la migración existente. La obligatoriedad describe la nulabilidad de sus columnas.

| Campo | Tipo de dato | Descripción | Obligatorio | Sensible |
|---|---|---|---|---|
| id | uuid | Identificador primario generado | Sí | No |
| slug | text | Identificador de texto único | Sí | No |
| name | text | Nombre comercial o turístico | Sí | No |
| category | text | Categoría del destino | Sí | No |
| location | text | Ubicación descriptiva | Sí | No |
| visit_time | text | Duración o tiempo de visita, `time` en React | Sí | No |
| price | text | Costo descriptivo, admite textos como «Gratis» | Sí | No |
| rating | numeric(2,1) | Valoración, convertida a texto para mostrarla | No | No |
| image_url | text | Dirección de imagen, `image` en React | Sí | No |
| description | text | Descripción turística | Sí | No |
| created_at | timestamptz | Fecha de alta generada | Sí | No |

```mermaid
erDiagram
    DESTINATIONS ||--o{ RESERVATIONS : recibe
    DESTINATIONS {
        uuid id PK
        text slug UK
        text name
        text category
        text location
        text visit_time
        text price
        numeric rating
        text image_url
        text description
        timestamptz created_at
    }
    RESERVATIONS {
        uuid id PK
        uuid destination_id FK
        uuid user_id FK
        text code UK
    }
```

`user_id` corresponde a la migración nueva. Las reservas históricas pueden tener propietario nulo.

## Matriz CRUD

La tabla describe los flujos del código y los permisos definidos en la copia entregada. Los roles de acceso de Supabase son anónimo y autenticado. La propiedad se valida por fila. El administrador del catálogo y el operador de reservas son roles de negocio propuestos en el informe previo y carecen de interfaz o autorización específica en la aplicación.

| Entidad o dato | Crear | Leer | Actualizar | Eliminar |
|---|---|---|---|---|
| Catálogo de destinos | Administración propuesta | Público, con respaldo estático en React | Administración propuesta | Administración propuesta |
| Solicitud de reserva | Usuario autenticado, para su cuenta | Propietario, campos del historial | Pendiente | Pendiente |
| Nombre, correo y teléfono de reserva | Usuario autenticado, durante el alta | Sin lectura desde la API del navegador | Sin permiso en la aplicación | Sin permiso en la aplicación |
| Recorrido | Usuario del navegador | Usuario del navegador | Usuario del navegador, añade o quita destinos | Usuario del navegador, puede vaciar la lista |
| Cuenta y sesión | Registro personal vía Auth | Sesión propia | Sin pantalla de gestión | Cierre de sesión vía Auth |

El catálogo tiene una consulta remota programada y un respaldo simulado para la exploración. El recorrido funciona localmente y carece de aislamiento por cuenta. Las reservas se integran como inserción remota y consulta de historial. El registro y el inicio de sesión usan el SDK. Las operaciones de nube y las políticas requieren una prueba con el proyecto vinculado.

## Regla de seguridad indispensable

**Cada cuenta solo puede consultar sus propias reservas.** Una solicitud contiene datos de contacto. El formulario, la pantalla de cuenta y el código de confirmación son mecanismos de interacción. La decisión de acceso corresponde a PostgreSQL.

La primera migración permitía crear solicitudes anónimas y no concedía lectura pública. La nueva política utiliza `auth.uid()` para asignar automáticamente la propiedad al insertar y seleccionar exclusivamente las filas propias. Se conceden permisos por columna para que el historial exponga destino, fecha, hora, personas y código. La API del navegador carece de autorización para leer datos de contacto.

**Estado.** Las reglas constan en el SQL local. Su aplicación y eficacia remotas siguen pendientes de verificación.

## Duda técnica y respuesta

**¿Puede una cuenta elegir el propietario de una solicitud o consultar una creada por otra cuenta?**

El esquema inicial carecía de un campo de propietario, por lo que resultaba insuficiente para ofrecer un historial privado. En la versión preparada, el cliente envía los datos operativos y el servidor toma la identidad de la sesión. El permiso de inserción excluye `user_id` y RLS exige que el propietario coincida con la sesión. Para validar esta protección, crear una solicitud ficticia con A y confirmar que solo A la ve, que B obtiene cero filas y que una sesión anónima carece de acceso. Sin esa prueba, el aislamiento remoto es una propiedad prevista por el esquema.

## Referencias del proyecto

- [src/services/supabaseData.js, líneas 3–40](../src/services/supabaseData.js) contiene lectura del catálogo y alta mediante UUID del destino.
- [src/App.jsx, líneas 44–92](../src/App.jsx) contiene la suscripción de sesión, carga del catálogo y persistencia del recorrido.
- [src/components/BookingSection.jsx, líneas 31–75](../src/components/BookingSection.jsx) valida y envía la reserva.
- [src/components/AccountSection.jsx, líneas 12–65](../src/components/AccountSection.jsx) contiene historial y operaciones de Auth.
- [Migración inicial](../supabase/migrations/20261118190000_initial_crud.sql) define tablas, catálogo y permisos iniciales.
- [Migración de propiedad](../supabase/migrations/20261124215000_reservation_ownership.sql) añade la referencia de usuario y las políticas de acceso.

## Conclusión

La prioridad es verificar el vínculo, aplicar la migración al proyecto correcto y probar registro, acceso y aislamiento con dos cuentas de prueba. El catálogo puede permanecer público. El recorrido local y la futura edición o cancelación de reservas requieren decisiones independientes de persistencia y autorización.

