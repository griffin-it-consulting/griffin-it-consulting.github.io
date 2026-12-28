# Griffin IT Consulting | Revisión de un cambio de infraestructura
## Aumentar la capacidad de una API durante el horario punta

**Informe ilustrativo.** La carga, la tarifa y el umbral de aceptación son supuestos del modelo. Este ejemplo se elaboró sin datos de clientes ni acceso a una cuenta AWS.

### Decisión para el responsable de ingeniería

Probar una tercera tarea de ECS durante la franja de mayor demanda antes de aprobar un aumento permanente. El responsable de plataforma ejecuta la prueba. El responsable del servicio decide si los resultados justifican el gasto adicional.

### Supuestos de costo

Actualmente funcionan dos tareas de forma continua. Se compara una tercera tarea activa cuatro horas diarias con una tercera activa todo el mes. Se supone un mes de 30 días y una tarifa ilustrativa de USD 0,05 por hora de tarea. Para una estimación real deben usarse los precios correspondientes a la región, el sistema operativo, la CPU y la memoria de la aplicación.

| Capacidad | Horas de tarea al mes | Cómputo mensual | Variación frente a la base |
| --- | ---: | ---: | ---: |
| Dos tareas continuas | 1.440 | USD 72 | Base |
| Tercera tarea cuatro horas al día | 1.560 | USD 78 | +USD 6 |
| Tres tareas continuas | 2.160 | USD 108 | +USD 36 |

La estimación cubre solo el cómputo. Quedan fuera el tráfico de red, los registros, el balanceo de carga, los impuestos y los descuentos. Programar la capacidad tiene sentido si el horario punta es predecible.

### Qué comprobar

1. Reproducir la misma carga punta en pruebas con dos tareas y después con tres. Mantener la imagen, los datos y la tasa de solicitudes.
2. Registrar el percentil 95 de latencia, la tasa de errores y el tiempo que tarda la nueva tarea en estar disponible. Verificar que no hayan cambiado los permisos del servicio ni sus grupos de seguridad.
3. En este ejemplo, aceptar la tarea adicional si la latencia p95 permanece por debajo de 300 ms durante el pico, la tasa de errores no supera la de referencia y la nueva tarea está disponible antes de que suba la demanda.

### Aprobación y reversión

El responsable del servicio revisa ambos registros de prueba y la comparación de costos. Si se cumplen los criterios, aprueba un piloto programado y compara el consumo facturado con la estimación. Si la prueba falla, se restauran el número de tareas y el horario anteriores en el entorno de pruebas y se investiga el cuello de botella. El paso a producción requiere aprobación por separado.

Griffin™ · emanuelgm1998@gmail.com
