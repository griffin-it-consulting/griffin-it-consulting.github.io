<div align="center">

<a href="https://griffin-it-consulting.github.io/"><img src="assets/emblem-320.webp" alt="Griffin IT Consulting" width="60"></a>

# Griffin IT Consulting

**Website of an independent AWS consultancy**

[![Publication status](https://github.com/griffin-it-consulting/griffin-it-consulting.github.io/actions/workflows/pages/pages-build-deployment/badge.svg?branch=main)](https://griffin-it-consulting.github.io/)

[View the site](https://griffin-it-consulting.github.io/) &nbsp;·&nbsp; [Services and prices](https://griffin-it-consulting.github.io/services.html) &nbsp;·&nbsp; [Sample report](https://griffin-it-consulting.github.io/assets/reports/review-en.html) &nbsp;·&nbsp; [Profile](https://github.com/griffin-it-consulting) &nbsp;·&nbsp; [Español](README.es.md)

</div>

Griffin IT Consulting provides independent infrastructure reviews for teams deciding whether to approve an AWS change. Each review covers costs, permissions, risks, acceptance criteria and rollback steps.

The [sample decision brief](https://griffin-it-consulting.github.io/assets/reports/review-en.html) compares three Amazon ECS capacity options using illustrative figures. It includes a recommendation, a test plan and criteria for authorizing a pilot. [Download the one-page PDF](assets/reports/review-en.pdf) or [read the Markdown version](assets/reports/review-en.md).

## AWS Architecture Series

| Project | Access | What you can evaluate |
| --- | --- | --- |
| [Serverless SaaS Architecture](https://github.com/griffin-it-consulting/aws-serverless-saas-platform) | Public | Tenant isolation design, diagrams and infrastructure contracts. Application implementation is pending. |
| [Cloud Security & CSPM](https://github.com/griffin-it-consulting/aws-cloud-security-platform) | Public | Finding prioritization, control coverage and simulated response in a custom local dashboard. |
| [Intelligent FinOps](https://github.com/griffin-it-consulting/aws-intelligent-finops) | Public | Cost estimates with explicit assumptions and proposed Terraform changes for review. |
| [AI Business Automation](https://github.com/griffin-it-consulting/aws-ai-business-automation) | Public | A local sales workflow with consent, human approval and simulated delivery in Sales Kit v0.2. |
| [Secure Cloud Foundation](https://github.com/griffin-it-consulting/aws-secure-cloud-foundation) | Public | Network segmentation, permissions and auditing for one AWS account and Region. |
| [DevSecOps Platform](https://github.com/griffin-it-consulting/aws-devsecops-platform) | Public | Continuous integration checks and reusable GitHub Actions workflows. |
| [Container Platform](https://github.com/griffin-it-consulting/aws-container-platform) | Public | Amazon ECS Fargate service configuration with private networking and release controls. |

## Profile and website

The [site](https://griffin-it-consulting.github.io/#portafolio) shows the seven projects. The [nine repositories](https://github.com/griffin-it-consulting?tab=repositories) also include the [engineering profile](https://github.com/griffin-it-consulting/griffin-it-consulting) and the [Griffin IT Consulting website source](https://github.com/griffin-it-consulting/griffin-it-consulting.github.io).

## Education and certifications

Higher Technical Degree in Cloud Administration from Instituto Profesional Providencia (Chile), awarded with distinction.

- [AWS Certified Developer – Associate](https://www.credly.com/badges/c7b45e88-75bf-41cf-9637-da95e00c4543)
- [CompTIA Security+ ce](https://www.credly.com/badges/896d0fff-96f8-4eb8-8428-bc3d9430b7ce)
- [Certifications on Credly](https://www.credly.com/users/emanuel-gonzalez.f52e9a04) · [Training badges on Credly](https://www.credly.com/users/emanuel-gonzalez-michea/badges/credly)

## Local preview and publishing

From the repository root, start the server with Python 3 and open [localhost:8080](http://127.0.0.1:8080/).

```bash
python -m http.server 8080 --bind 127.0.0.1
```

GitHub Pages serves the root of `main`. The site uses HTML, CSS and JavaScript without a build step. Every page contains both languages and opens in the browser's language, `assets/projects/` holds diagrams and screenshots, and `assets/reports/` contains the sample reports. Inter and UnifrakturMaguntia are served locally.

## Contact

Use the [inquiry form](https://griffin-it-consulting.github.io/contact.html), which FormSubmit delivers by email, or write to [emanuelgm1998@gmail.com](mailto:emanuelgm1998@gmail.com).

## Usage

© 2026 Emanuel González. Personal content, branding, copy and certification assets may not be reused without permission. The site source is published for transparency and technical review. Contact the author before reusing it.
