# Backlog de Descubre Cochabamba

La prioridad considera el impacto sobre el recorrido de usuario, el riesgo si falla y el esfuerzo de comprobación o implementación. Primero van las tareas que pueden bloquear una reserva o afectar la privacidad. Después, las mejoras de flujos alternativos y de mantenimiento.

| Prioridad | Pendiente | Motivo y criterio de cierre |
| --- | --- | --- |
| Alta | Verificar reserva e historial con cuentas de prueba | Es la última parte del flujo principal y comprueba la privacidad. Crear una solicitud con la cuenta A, comprobar su código e historial tras recargar y confirmar con la cuenta B que la reserva de A no aparece. |
| Alta | Probar la recuperación por correo con una cuenta de prueba | Una persona que pierde su contraseña puede quedar sin acceso a sus reservas. La prueba termina al recibir el correo, abrir el formulario de restablecimiento y comprobar el acceso con la nueva contraseña. |
| Media | Automatizar una prueba del recorrido de visitante | Reduce regresiones en búsqueda, filtros y navegación con un esfuerzo moderado. La prueba debe agregar un destino, recargar, comprobar que sigue guardado, quitarlo y verificar que Reservas lleva al inicio de sesión. |
| Media | Optimizar las fotos del catálogo para móvil | Reduce el peso de la página en conexiones lentas. Usar imágenes adaptadas al tamaño de la tarjeta y medir el resultado con el mismo perfil de Lighthouse. |
