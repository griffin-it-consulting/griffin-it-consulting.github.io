<div align="center">

<a href="https://griffin-it-consulting.github.io/?lang=es"><img src="assets/readme/banner.es.png" alt="Griffin IT Consulting. Arquitectura cloud para decisiones empresariales críticas." width="100%"></a>

# Griffin IT Consulting

[English](README.md) · **Español**

**Consultor independiente de AWS · Emanuel G. Michea · Chile**

[![Estado de la publicación](https://github.com/griffin-it-consulting/griffin-it-consulting.github.io/actions/workflows/pages/pages-build-deployment/badge.svg?branch=main)](https://griffin-it-consulting.github.io/?lang=es)

[Portafolio](https://griffin-it-consulting.github.io/?lang=es#projects) &nbsp;·&nbsp; [Servicios y precios](https://griffin-it-consulting.github.io/?lang=es#services) &nbsp;·&nbsp; [Informe de ejemplo](https://griffin-it-consulting.github.io/assets/reports/review-es.html) &nbsp;·&nbsp; [Contacto](https://griffin-it-consulting.github.io/?lang=es#contacto)

</div>

Ayudo a equipos de ingeniería a decidir qué cambios aprobar en AWS. Reviso costos, permisos y riesgos de despliegue. Entrego un informe con prioridades, acciones recomendadas y pruebas que el equipo puede ejecutar.

## ¿Necesita una API una tercera tarea de ECS todo el día?

En este ejemplo, una tercera tarea suma **USD 6 al mes** si se activa durante las cuatro horas diarias de mayor demanda, o **USD 36** si funciona todo el día. La estimación solo incluye cómputo. Recomiendo un piloto programado si la tarea está lista antes del pico, la latencia p95 se mantiene por debajo de 300 ms y la tasa de errores no aumenta.

[Leer el informe](https://griffin-it-consulting.github.io/assets/reports/review-es.html) &nbsp;·&nbsp; [PDF de una página](assets/reports/review-es.pdf) &nbsp;·&nbsp; [Supuestos y plan de reversión](assets/reports/review-es.md)

## Servicios y precios

Cada revisión cubre un servicio. Los precios están en **USD**. Selecciona un servicio para comparar el alcance de los tres planes y ver qué archivos preparar.

| Servicio | Inicial<br>2 días | Estándar<br>4 días | Avanzado<br>7 días |
| --- | ---: | ---: | ---: |
| [Costos de AWS](https://griffin-it-consulting.github.io/?lang=es#intelligent-finops) | 49 | 129 | 249 |
| [Terraform](https://griffin-it-consulting.github.io/?lang=es#secure-cloud-foundation) | 59 | 149 | 299 |
| [GitHub Actions](https://griffin-it-consulting.github.io/?lang=es#devsecops-platform) | 59 | 159 | 319 |
| [ECS Fargate](https://griffin-it-consulting.github.io/?lang=es#container-platform) | 69 | 179 | 349 |
| [SaaS serverless](https://griffin-it-consulting.github.io/?lang=es#serverless-saas-platform) | 79 | 189 | 369 |
| [Seguridad en AWS](https://griffin-it-consulting.github.io/?lang=es#cloud-security-platform) | 79 | 199 | 389 |
| [Automatización con Python](https://griffin-it-consulting.github.io/?lang=es#ai-business-automation) | 69 | 169 | 329 |

Los planes Inicial y Estándar incluyen una revisión del informe. Avanzado incluye dos. La reunión de seguimiento se cotiza por separado. Tu equipo conserva la responsabilidad de los despliegues, los cambios de infraestructura y el soporte continuo.

**No necesito acceso a tu cuenta de AWS.** Cuéntame qué decisión necesitas tomar. Una vez acordado el alcance, comparte solo material anonimizado, como un informe de costos, un cambio de Terraform con su diagrama de red o un registro de ejecución sin datos sensibles. Nunca envíes credenciales.

## Serie de arquitectura AWS

Los [siete proyectos](https://griffin-it-consulting.github.io/?lang=es#projects) incluyen cuatro despliegues en AWS, una prueba parcial en AWS y dos simulaciones locales. La galería reúne **42 capturas y 7 diagramas de arquitectura**. Cada recorrido abre con el resultado de la prueba. Selecciona el diagrama para ver cómo se conectan los componentes y luego recorre el despliegue, la verificación y la limpieza cuando corresponda. Los dos proyectos locales muestran simulaciones y resultados de pruebas.

- **[Compara las respuestas HTTP 200 y 403 en AWS WAF](https://griffin-it-consulting.github.io/?lang=es#evidence-devsecops-platform)** · El servicio aceptó la solicitud normal. WAF bloqueó la que incluía una cabecera Host falsa.
- **[Revisa los controles de S3](https://griffin-it-consulting.github.io/?lang=es#evidence-secure-cloud-foundation)** · Los cuatro bloqueos de acceso público estaban activos. [Consulta cómo se conectan CloudTrail, S3 y KMS](https://griffin-it-consulting.github.io/?lang=es#evidence-secure-cloud-foundation/architecture).

| Arquitectura | Resultado observado | Evidencia |
| --- | --- | --- |
| **[Secure Cloud Foundation](https://github.com/griffin-it-consulting/aws-secure-cloud-foundation/blob/main/README.es.md#arquitectura)**<br>AWS | CloudTrail entregó los registros a un bucket de S3 cifrado y con los cuatro bloqueos de acceso público activos. | [Prueba](https://github.com/griffin-it-consulting/aws-secure-cloud-foundation/blob/main/README.es.md#probada-en-aws) · [11 capturas](https://griffin-it-consulting.github.io/?lang=es#evidence-secure-cloud-foundation) · [CI](https://github.com/griffin-it-consulting/aws-secure-cloud-foundation/actions) |
| **[DevSecOps Platform](https://github.com/griffin-it-consulting/aws-devsecops-platform/blob/main/README.es.md#arquitectura)**<br>AWS | En un despliegue manual, el servicio respondió con HTTP 200 a una solicitud normal y WAF bloqueó un ataque simulado con 403. | [Prueba](https://github.com/griffin-it-consulting/aws-devsecops-platform/blob/main/README.es.md#probada-en-aws) · [7 capturas](https://griffin-it-consulting.github.io/?lang=es#evidence-devsecops-platform) · [CI](https://github.com/griffin-it-consulting/aws-devsecops-platform/actions) |
| **[Container Platform](https://github.com/griffin-it-consulting/aws-container-platform/blob/main/README.es.md#arquitectura)**<br>AWS | Las dos tareas privadas de Fargate superaron las comprobaciones de estado y respondieron por HTTP. | [Prueba](https://github.com/griffin-it-consulting/aws-container-platform/blob/main/README.es.md#probada-en-aws) · [6 capturas](https://griffin-it-consulting.github.io/?lang=es#evidence-container-platform) · [CI](https://github.com/griffin-it-consulting/aws-container-platform/actions) |
| **[Serverless SaaS](https://github.com/griffin-it-consulting/aws-serverless-saas-platform/blob/main/README.es.md#arquitectura)**<br>Local | El simulador detectó una tarea duplicada y rechazó una tarea de otro cliente. | [Prueba](https://github.com/griffin-it-consulting/aws-serverless-saas-platform/blob/main/README.es.md#probada-en-local) · [2 capturas](https://griffin-it-consulting.github.io/?lang=es#evidence-serverless-saas-platform) · [CI](https://github.com/griffin-it-consulting/aws-serverless-saas-platform/actions) |
| **[Cloud Security Platform](https://github.com/griffin-it-consulting/aws-cloud-security-platform/blob/main/README.es.md#arquitectura)**<br>AWS | Las nueve alertas sintéticas enviadas a SQS llegaron a DynamoDB. Ninguna pasó a la cola de errores. | [Prueba](https://github.com/griffin-it-consulting/aws-cloud-security-platform/blob/main/README.es.md#probada-en-aws) · [7 capturas](https://griffin-it-consulting.github.io/?lang=es#evidence-cloud-security-platform) · [CI](https://github.com/griffin-it-consulting/aws-cloud-security-platform/actions) |
| **[Intelligent FinOps](https://github.com/griffin-it-consulting/aws-intelligent-finops/blob/main/README.es.md#arquitectura)**<br>AWS parcial | Athena y DynamoDB coincidieron en un total de USD 146 con datos ficticios. Se probaron por separado seis de los siete componentes. | [Prueba](https://github.com/griffin-it-consulting/aws-intelligent-finops/blob/main/README.es.md#probada-en-aws) · [5 capturas](https://griffin-it-consulting.github.io/?lang=es#evidence-intelligent-finops) · [CI](https://github.com/griffin-it-consulting/aws-intelligent-finops/actions) |
| **[AI Business Automation](https://github.com/griffin-it-consulting/aws-ai-business-automation/blob/main/README.es.md#arquitectura)**<br>Local | Al procesar dos veces la misma consulta en SQLite, se registraron un contacto y un único envío simulado. | [Prueba](https://github.com/griffin-it-consulting/aws-ai-business-automation/blob/main/README.es.md#probada-en-local) · [4 capturas](https://griffin-it-consulting.github.io/?lang=es#evidence-ai-business-automation) · [CI](https://github.com/griffin-it-consulting/aws-ai-business-automation/actions) |

Cada captura se muestra completa en **1920 × 1080**. En las vistas de consola, el zoom automático acerca el resultado y luego vuelve a la imagen completa. Toca la imagen para ampliarla manualmente. Desliza el dedo o usa las flechas del teclado para avanzar. Desde el menú **⋯** puedes abrir la imagen original, el README y la ejecución de GitHub Actions. También puedes compartir un enlace directo o descargar un PNG de 1920 px o en Full HD. Las 36 capturas de AWS incluyen ampliaciones en 4K.

**Secure Cloud Foundation** · Captura completa de CloudShell · [Full HD · 1920 × 1080](assets/evidence-full-hd/secure-cloud-foundation/01-despliegue-y-controles.png) · [Sin márgenes](assets/evidence-1920/secure-cloud-foundation/01-despliegue-y-controles.png)

## Formación y certificaciones

Técnico de Nivel Superior en Administración en la Nube por el Instituto Profesional Providencia (Chile), titulado con distinción.

<div align="center">
<p>
  <a href="https://www.credly.com/badges/c7b45e88-75bf-41cf-9637-da95e00c4543" title="AWS Certified Developer – Associate"><img src="assets/certifications/aws-developer-associate.png" width="32" align="absmiddle" alt="AWS Certified Developer – Associate"></a>
  &nbsp;
  <a href="https://www.credly.com/badges/896d0fff-96f8-4eb8-8428-bc3d9430b7ce" title="CompTIA Security+ ce"><img src="assets/certifications/comptia-security-plus.png" width="32" align="absmiddle" alt="CompTIA Security+ ce"></a>
  &nbsp;
  <a href="https://www.credly.com/badges/f972389d-ac86-4ac6-8838-763461348dc6" title="AMD ROCm Certified Associate"><img src="assets/certifications/amd-rocm-associate.png" width="32" align="absmiddle" alt="AMD ROCm Certified Associate"></a>
</p>
</div>

[Perfil técnico](https://github.com/griffin-it-consulting/griffin-it-consulting/blob/main/README.es.md) &nbsp;·&nbsp; [Certificaciones](https://www.credly.com/users/emanuel-gonzalez.f52e9a04) &nbsp;·&nbsp; [Insignias de formación](https://www.credly.com/users/emanuel-gonzalez-michea/badges/credly)

## Ejecución local y publicación

GitHub Pages publica la raíz de `main`. El sitio usa HTML, CSS y JavaScript sin compilación. Ejecuta este comando con Python 3 desde la raíz del repositorio.

```bash
python -m http.server 8080 --bind 127.0.0.1
```

Abre la vista previa en [inglés](http://127.0.0.1:8080/) o [español](http://127.0.0.1:8080/?lang=es). El inglés es el idioma predeterminado.

<details>
<summary>Dónde actualizar el sitio</summary>

- [index.html](index.html) contiene ambos idiomas, tarifas, plazos de entrega y requisitos de cada servicio.
- [griffin.js](griffin.js) genera la comparación de precios y el resumen del formulario a partir de los planes. [griffin.css](griffin.css) controla el diseño adaptable y las fuentes locales.
- [evidence-data.js](evidence-data.js) reúne los proyectos y sus descripciones bilingües. [evidence.js](evidence.js) y [gallery.css](gallery.css) presentan la galería. Los [diagramas de arquitectura](assets/architecture/) están disponibles en inglés y español.
- [assets/reports](assets/reports/) contiene los informes en HTML, PDF y Markdown.
- [contact.html](contact.html) y [contact.js](contact.js) gestionan el formulario de consulta independiente.

</details>

## Uso

© 2026 Emanuel González. El contenido personal, la marca, los textos y los activos de certificación no pueden reutilizarse sin permiso. El código del sitio se publica con fines de transparencia y evaluación técnica. Contacta al autor antes de reutilizarlo.

## Contacto

<div align="center">

[Formulario de consulta](https://griffin-it-consulting.github.io/?lang=es#contacto) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/emanuel-g-michea-b6b202449/) &nbsp;·&nbsp; [emanuelgm1998@gmail.com](mailto:emanuelgm1998@gmail.com)

<sub>FormSubmit envía las consultas del formulario por correo.</sub>

</div>
