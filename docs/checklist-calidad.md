# Checklist de calidad de la versión candidata

- **Versión candidata** `v1.0.0-rc.1`
- **Fecha de revisión** 9 de diciembre de 2026 (Bolivia)
- **Entorno** [Descubre Cochabamba en GitHub Pages](https://jazmin3006.github.io/descubre-cochabamba-react/)

| Comprobación | Estado | Resultado |
| --- | --- | --- |
| Compilación y despliegue | Verificado | GitHub Actions ejecuta `npm ci` y `npm run build`. La página pública devolvió HTTP 200. |
| Catálogo de Supabase | Verificado | La consulta pública devolvió HTTP 200 y los seis destinos. |
| Búsqueda, categorías y ficha | Verificado | Naturaleza y la búsqueda «Laguna» muestran Laguna Angostura. Su ficha abre y permite agregarla al recorrido. Se probaron también Cultura, Historia, Aventura y Todos. |
| Persistencia del recorrido | Verificado | Laguna Angostura sigue en Mi recorrido al recargar y puede retirarse. |
| Reservas como visitante | Verificado | El formulario completo es visible. Pulsar un campo lleva a Iniciar sesión. La API rechazó una consulta anónima de reservas con HTTP 401. |
| Reserva con cuenta de prueba | Pendiente | Falta verificar inicio de sesión, guardado, código de confirmación, historial tras recargar y separación entre cuentas. |
| Contraseña y correo | Parcial | Se comprobaron Mostrar/Ocultar y la apertura del formulario de recuperación. Falta comprobar la entrega del correo y el cambio de contraseña de principio a fin. |
| Accesibilidad | Verificado en la página inicial | Lighthouse obtuvo 100/100 en móvil y escritorio después de corregir los contrastes detectados. |
| Rendimiento | Medido en la página inicial | Lighthouse obtuvo 99/100 en móvil y 98/100 en escritorio. |
| SEO básico | Verificado en la página inicial | Lighthouse obtuvo 100/100 en móvil y escritorio. El HTML publica título, descripción e idioma español. |
| Revisión de secretos | Verificado por patrones | Gitleaks 8.30.1 revisó el historial con cero hallazgos. La revisión de nombres solo encontró `.env.example`, con valores de ejemplo. |

## Resultados de Lighthouse

Medición de laboratorio con Lighthouse 13.7.0 y Chrome sobre el despliegue del commit `cd57d14`, que contiene los ajustes de contraste.

| Perfil | Accesibilidad | Rendimiento | SEO básico | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Móvil | 100 | 99 | 100 | 1,2 s | 10 ms | 0 |
| Escritorio | 100 | 98 | 100 | 0,4 s | 0 ms | 0 |

LCP mide cuándo se muestra el elemento visible más grande. TBT mide el tiempo de bloqueo del hilo principal y CLS mide los cambios inesperados de posición. Las cifras de laboratorio pueden variar entre ejecuciones. La comprobación automática de accesibilidad cubre la página inicial.

Las tareas pendientes se ordenan por impacto y riesgo en el [backlog](backlog.md).
