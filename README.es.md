<div align="center">

<a href="https://griffin-it-consulting.github.io/?lang=es"><img src="assets/readme/banner.es.png" alt="Griffin IT Consulting. Arquitectura cloud para decisiones empresariales críticas." width="100%"></a>

# Griffin IT Consulting

[English](README.md) · **Español**

**Sitio web de consultoría AWS independiente**

[![Estado de la publicación](https://github.com/griffin-it-consulting/griffin-it-consulting.github.io/actions/workflows/pages/pages-build-deployment/badge.svg?branch=main)](https://griffin-it-consulting.github.io/?lang=es)

[Ver el sitio](https://griffin-it-consulting.github.io/?lang=es) &nbsp;·&nbsp; [Servicios y precios](https://griffin-it-consulting.github.io/?lang=es#services) &nbsp;·&nbsp; [Informe de ejemplo](https://griffin-it-consulting.github.io/assets/reports/review-es.html) &nbsp;·&nbsp; [Perfil](https://github.com/griffin-it-consulting/griffin-it-consulting/blob/main/README.es.md)

</div>

Griffin IT Consulting ofrece revisiones independientes de infraestructura para equipos que deben aprobar cambios en AWS. La revisión compara costos y permisos, identifica riesgos y define criterios de prueba y reversión.

El [informe de ejemplo](https://griffin-it-consulting.github.io/assets/reports/review-es.html) compara tres opciones de capacidad en Amazon ECS con cifras ilustrativas. Incluye una recomendación, un plan de pruebas y criterios para autorizar un piloto. [Descargar el PDF de una página](assets/reports/review-es.pdf) o [leer la versión en Markdown](assets/reports/review-es.md).

## Serie de arquitectura AWS

[Ver los siete proyectos](https://griffin-it-consulting.github.io/?lang=es#projects) · **7 proyectos** · 5 con pruebas en AWS · 2 simulaciones locales · 42 capturas

| Proyecto | Resultado observado | Evidencia |
| --- | --- | --- |
| **[Secure Cloud Foundation](https://github.com/griffin-it-consulting/aws-secure-cloud-foundation/blob/main/README.es.md#probada-en-aws)** · AWS | S3 tenía activos los cuatro bloqueos de acceso público y cifrado con KMS. | [Capturas](https://griffin-it-consulting.github.io/?lang=es#evidence-secure-cloud-foundation) · [CI](https://github.com/griffin-it-consulting/aws-secure-cloud-foundation/actions/runs/52077180489) |
| **[Intelligent FinOps](https://github.com/griffin-it-consulting/aws-intelligent-finops/blob/main/README.es.md#probada-en-aws)** · AWS parcial | Athena y DynamoDB coincidieron en USD 146 con datos de prueba. | [Capturas](https://griffin-it-consulting.github.io/?lang=es#evidence-intelligent-finops) · [CI](https://github.com/griffin-it-consulting/aws-intelligent-finops/actions/runs/52077176388) |
| **[DevSecOps Platform](https://github.com/griffin-it-consulting/aws-devsecops-platform/blob/main/README.es.md#probada-en-aws)** · AWS | AWS WAF permitió la petición normal (200) y bloqueó la simulada (403). | [Capturas](https://griffin-it-consulting.github.io/?lang=es#evidence-devsecops-platform) · [CI](https://github.com/griffin-it-consulting/aws-devsecops-platform/actions/runs/52077163380) |
| **[Container Platform](https://github.com/griffin-it-consulting/aws-container-platform/blob/main/README.es.md#probada-en-aws)** · AWS | Dos tareas saludables en Fargate. Las rutas de salud devolvieron 200. | [Capturas](https://griffin-it-consulting.github.io/?lang=es#evidence-container-platform) · [CI](https://github.com/griffin-it-consulting/aws-container-platform/actions/runs/52077167005) |
| **[Cloud Security Platform](https://github.com/griffin-it-consulting/aws-cloud-security-platform/blob/main/README.es.md#probada-en-aws)** · AWS | DynamoDB registró las 9 alertas de prueba. Ninguna llegó a la cola de errores. | [Capturas](https://griffin-it-consulting.github.io/?lang=es#evidence-cloud-security-platform) · [CI](https://github.com/griffin-it-consulting/aws-cloud-security-platform/actions/runs/52077171863) |
| **[Serverless SaaS](https://github.com/griffin-it-consulting/aws-serverless-saas-platform/blob/main/README.es.md#probada-en-local)** · Local | El simulador detectó el duplicado y rechazó una tarea de otra empresa. | [Capturas](https://griffin-it-consulting.github.io/?lang=es#evidence-serverless-saas-platform) · [CI](https://github.com/griffin-it-consulting/aws-serverless-saas-platform/actions/runs/52077188265) |
| **[AI Business Automation](https://github.com/griffin-it-consulting/aws-ai-business-automation/blob/main/README.es.md#probada-en-local)** · Local | Dos ejecuciones sobre SQLite conservaron un contacto y un único envío simulado. | [Capturas](https://griffin-it-consulting.github.io/?lang=es#evidence-ai-business-automation) · [CI](https://github.com/griffin-it-consulting/aws-ai-business-automation/actions/runs/52077184621) |

[Ver las 42 capturas](https://griffin-it-consulting.github.io/?lang=es#evidence). Cada captura incluye el original, una versión de 1920 px de ancho y una versión Full HD con márgenes. Las 36 de AWS también ofrecen una ampliación 4K. FinOps se probó parcialmente con datos ficticios.

**Secure Cloud Foundation** · Vista editada de CloudShell · [Full HD · 1920 × 1080](assets/evidence-full-hd/secure-cloud-foundation/01-cloudshell-controles.png) · [Sin márgenes](assets/evidence-1920/secure-cloud-foundation/01-cloudshell-controles.png)

## Perfil y sitio web

El [directorio de repositorios](https://github.com/griffin-it-consulting?tab=repositories) reúne los siete proyectos, el [perfil técnico](https://github.com/griffin-it-consulting/griffin-it-consulting/blob/main/README.es.md) y el [código de Griffin IT Consulting](https://github.com/griffin-it-consulting/griffin-it-consulting.github.io).

## Formación y certificaciones

Técnico de Nivel Superior en Administración en la Nube por el Instituto Profesional Providencia (Chile), titulado con distinción.

<div align="center">
<table>
  <tr>
    <td align="center" valign="top" width="180">
      <a href="https://www.credly.com/badges/c7b45e88-75bf-41cf-9637-da95e00c4543"><img src="assets/certifications/aws-developer-associate.png" width="44" height="44" alt=""><br><sub>AWS Certified<br>Developer Associate</sub></a>
    </td>
    <td align="center" valign="top" width="180">
      <a href="https://www.credly.com/badges/896d0fff-96f8-4eb8-8428-bc3d9430b7ce"><img src="assets/certifications/comptia-security-plus.png" width="44" height="44" alt=""><br><sub>CompTIA<br>Security+ ce</sub></a>
    </td>
    <td align="center" valign="top" width="180">
      <a href="https://www.credly.com/badges/f972389d-ac86-4ac6-8838-763461348dc6"><img src="assets/certifications/amd-rocm-associate.png" width="44" height="44" alt=""><br><sub>AMD ROCm<br>Certified Associate</sub></a>
    </td>
  </tr>
</table>
</div>

- [Certificaciones en Credly](https://www.credly.com/users/emanuel-gonzalez.f52e9a04) · [Insignias de formación en Credly](https://www.credly.com/users/emanuel-gonzalez-michea/badges/credly)

## Ejecución local y publicación

Desde la raíz del repositorio, ejecuta el servidor con Python 3 y abre [localhost:8080](http://127.0.0.1:8080/).

```bash
python -m http.server 8080 --bind 127.0.0.1
```

GitHub Pages publica la raíz de `main`. El sitio usa HTML, CSS y JavaScript sin compilación. `index.html` incluye ambos idiomas, `evidence-data.js` organiza las capturas por proyecto, y `assets/reports/` reúne los informes. Las tipografías Inter y UnifrakturMaguntia se sirven localmente.

## Contacto

Usa el [formulario de consulta](https://griffin-it-consulting.github.io/?lang=es#contacto), que FormSubmit entrega por correo, o escribe a [emanuelgm1998@gmail.com](mailto:emanuelgm1998@gmail.com).

## Uso

© 2026 Emanuel González. El contenido personal, la marca, los textos y los activos de certificación no pueden reutilizarse sin permiso. El código del sitio se publica con fines de transparencia y evaluación técnica. Contacta al autor antes de reutilizarlo.
