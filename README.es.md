<div align="center">

<a href="https://griffin-it-consulting.github.io/?lang=es"><img src="assets/emblem-320.webp" alt="Griffin IT Consulting" width="60"></a>

# Griffin IT Consulting

**Sitio web de consultoría AWS independiente**

[![Estado de la publicación](https://github.com/griffin-it-consulting/griffin-it-consulting.github.io/actions/workflows/pages/pages-build-deployment/badge.svg?branch=main)](https://griffin-it-consulting.github.io/?lang=es)

[Ver el sitio](https://griffin-it-consulting.github.io/?lang=es) &nbsp;·&nbsp; [Servicios y precios](https://griffin-it-consulting.github.io/services.html?lang=es) &nbsp;·&nbsp; [Informe de ejemplo](https://griffin-it-consulting.github.io/assets/reports/review-es.html) &nbsp;·&nbsp; [Perfil](https://github.com/griffin-it-consulting) &nbsp;·&nbsp; [English](README.md)

</div>

Griffin IT Consulting ofrece revisiones independientes de infraestructura para equipos que deben aprobar cambios en AWS. La revisión compara costos y permisos, identifica riesgos y define criterios de prueba y reversión.

El [informe de ejemplo](https://griffin-it-consulting.github.io/assets/reports/review-es.html) compara tres opciones de capacidad en Amazon ECS con cifras ilustrativas. Incluye una recomendación, un plan de pruebas y criterios para autorizar un piloto. [Descargar el PDF de una página](assets/reports/review-es.pdf) o [leer la versión en Markdown](assets/reports/review-es.md).

## Serie de arquitectura AWS

| Proyecto | Acceso | Qué puedes evaluar |
| --- | --- | --- |
| [Serverless SaaS Architecture](https://github.com/griffin-it-consulting/aws-serverless-saas-platform/blob/main/README.es.md) | Público | Diseño del aislamiento entre clientes, diagramas y contratos de infraestructura. La aplicación está pendiente de implementación. |
| [Cloud Security & CSPM](https://github.com/griffin-it-consulting/aws-cloud-security-platform/blob/main/README.es.md) | Público | Priorización de hallazgos, cobertura de controles y simulación de respuestas en un panel local propio. |
| [Intelligent FinOps](https://github.com/griffin-it-consulting/aws-intelligent-finops/blob/main/README.es.md) | Público | Estimaciones de costos con supuestos explícitos y propuestas de cambios en Terraform para revisión. |
| [AI Business Automation](https://github.com/griffin-it-consulting/aws-ai-business-automation/blob/main/README.es.md) | Público | Flujo local de ventas con consentimiento, aprobación humana y entrega simulada en Sales Kit v0.2. |
| [Secure Cloud Foundation](https://github.com/griffin-it-consulting/aws-secure-cloud-foundation/blob/main/README.es.md) | Público | Diseño de redes segmentadas, permisos y auditoría para una cuenta y región de AWS. |
| [DevSecOps Platform](https://github.com/griffin-it-consulting/aws-devsecops-platform/blob/main/README.es.md) | Público | Verificaciones de integración continua y flujos reutilizables en GitHub Actions. |
| [Container Platform](https://github.com/griffin-it-consulting/aws-container-platform/blob/main/README.es.md) | Público | Configuración de servicios en Amazon ECS Fargate con redes privadas y control de versiones. |

## Perfil y sitio web

El [sitio](https://griffin-it-consulting.github.io/?lang=es#portafolio) muestra los siete proyectos. Los [nueve repositorios](https://github.com/griffin-it-consulting?tab=repositories) incluyen también el [perfil técnico](https://github.com/griffin-it-consulting/griffin-it-consulting) y el [código de Griffin IT Consulting](https://github.com/griffin-it-consulting/griffin-it-consulting.github.io).

## Formación y certificaciones

Técnico de Nivel Superior en Administración en la Nube por el Instituto Profesional Providencia (Chile), titulado con distinción.

- [AWS Certified Developer – Associate](https://www.credly.com/badges/c7b45e88-75bf-41cf-9637-da95e00c4543)
- [CompTIA Security+ ce](https://www.credly.com/badges/896d0fff-96f8-4eb8-8428-bc3d9430b7ce)
- [Certificaciones en Credly](https://www.credly.com/users/emanuel-gonzalez.f52e9a04) · [Insignias de formación en Credly](https://www.credly.com/users/emanuel-gonzalez-michea/badges/credly)

## Ejecución local y publicación

Desde la raíz del repositorio, ejecuta el servidor con Python 3 y abre [localhost:8080](http://127.0.0.1:8080/).

```bash
python -m http.server 8080 --bind 127.0.0.1
```

GitHub Pages publica la raíz de `main`. El sitio usa HTML, CSS y JavaScript sin compilación. Cada página incluye ambos idiomas y se abre en el del navegador, `assets/projects/` contiene los diagramas y las capturas, y `assets/reports/` reúne los informes. Las tipografías Inter y UnifrakturMaguntia se sirven localmente.

## Contacto

Puedes usar el [formulario de consulta](https://griffin-it-consulting.github.io/contact.html?lang=es), que FormSubmit entrega por correo, o escribir a [emanuelgm1998@gmail.com](mailto:emanuelgm1998@gmail.com).

## Uso

© 2026 Emanuel González. El contenido personal, la marca, los textos y los activos de certificación no pueden reutilizarse sin permiso. El código del sitio se publica con fines de transparencia y evaluación técnica. Contacta al autor antes de reutilizarlo.
