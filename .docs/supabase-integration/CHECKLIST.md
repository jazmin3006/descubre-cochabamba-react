# Checklist de integración

- [x] Revisar el proyecto y validar el PDF. Se contrastaron archivos del ZIP con su copia local y se revisó el informe de 11 páginas.
- [x] Documentar el modelo y su correspondencia. Ver [ANALISIS.md](ANALISIS.md) y el [análisis académico](../../docs/analisis-entidad-crud-seguridad.md).
- [ ] Autenticar y verificar el proyecto remoto mediante CLI. Existe una referencia local que coincide con el host configurado. La CLI encontró un error de escritura de perfil y el entorno no resolvió el host remoto.
- [ ] Aplicar y verificar migraciones. Se preparó la migración de propietario y sus políticas. Falta confirmar qué versiones están aplicadas y ejecutar la migración en el destino correcto.
- [x] Preparar SDK y variables. SDK existente, módulo centralizado, ejemplo de entorno y exclusiones verificados en los archivos.
- [ ] Probar el CRUD de nube. Catálogo SELECT, reserva INSERT e historial SELECT integrados y compilados. Probar las tres operaciones con el proyecto vinculado.
- [ ] Verificar persistencia y permisos. Con usuarios de prueba A y B, crear una reserva con A, recargar y comprobar que aparece en su historial. Confirmar que B carece de acceso y que una visita anónima solo ve el catálogo. Comprobar fecha y horario inválidos y revisar los eventos de autenticación.
- [x] Documentar la ejecución y los bloqueos. Ver [SUPABASE_SETUP.md](../../SUPABASE_SETUP.md).

| Operación | Código | Prueba real |
|---|---|---|
| Registro, inicio y cierre de sesión | Disponible en Mi cuenta | Pendiente |
| Destinos, lectura | Catálogo público con respaldo local | Pendiente |
| Reservas, crear y consultar | Alta e historial de la cuenta | Pendiente |
| Reservas, editar y eliminar | Sin flujo definido en el PDF | Pendiente de definición |
| Recorrido, añadir, consultar, quitar y vaciar | Persistencia local existente | Sin verificación de interfaz en esta revisión |
| Catálogo, alta, edición y eliminación | Administración propuesta | Pendiente de definición |

Siguiente acción. Abrir la copia desde una terminal con sesión de Supabase, confirmar la referencia de Descubre Cochabamba, listar migraciones, revisar el dry-run y aplicar el SQL pendiente. Activar el proveedor de correo y comprobar las URL de redirección.

