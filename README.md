<div align="center">

<a href="https://griffin-it-consulting.github.io/"><img src="assets/readme/banner.png" alt="Griffin IT Consulting. Cloud architecture for critical business decisions." width="100%"></a>

# Griffin IT Consulting

**English** · [Español](README.es.md)

**Website of an independent AWS consultancy**

[![Publication status](https://github.com/griffin-it-consulting/griffin-it-consulting.github.io/actions/workflows/pages/pages-build-deployment/badge.svg?branch=main)](https://griffin-it-consulting.github.io/)

[View the site](https://griffin-it-consulting.github.io/) &nbsp;·&nbsp; [Services and prices](https://griffin-it-consulting.github.io/#services) &nbsp;·&nbsp; [Sample report](https://griffin-it-consulting.github.io/assets/reports/review-en.html) &nbsp;·&nbsp; [Profile](https://github.com/griffin-it-consulting)

</div>

Griffin IT Consulting provides independent infrastructure reviews for teams deciding whether to approve an AWS change. Each review covers costs, permissions, risks, acceptance criteria and rollback steps.

The [sample decision brief](https://griffin-it-consulting.github.io/assets/reports/review-en.html) compares three Amazon ECS capacity options using illustrative figures. It includes a recommendation, a test plan and criteria for authorizing a pilot. [Download the one-page PDF](assets/reports/review-en.pdf) or [read the Markdown version](assets/reports/review-en.md).

## AWS Architecture Series

[Explore all seven projects](https://griffin-it-consulting.github.io/?lang=en#projects) · **7 projects** · 5 tested in AWS · 2 local simulations · 42 screenshots

| Project | Observed result | Evidence |
| --- | --- | --- |
| **[Secure Cloud Foundation](https://github.com/griffin-it-consulting/aws-secure-cloud-foundation/blob/main/README.md#tested-in-aws)** · AWS | All four S3 public access blocks were enabled, with KMS encryption. | [Screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence-secure-cloud-foundation) · [CI](https://github.com/griffin-it-consulting/aws-secure-cloud-foundation/actions/runs/52077180489) |
| **[Intelligent FinOps](https://github.com/griffin-it-consulting/aws-intelligent-finops/blob/main/README.md#tested-in-aws)** · Partial AWS | Athena and DynamoDB agreed on USD 146 using test data. | [Screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence-intelligent-finops) · [CI](https://github.com/griffin-it-consulting/aws-intelligent-finops/actions/runs/52077176388) |
| **[DevSecOps Platform](https://github.com/griffin-it-consulting/aws-devsecops-platform/blob/main/README.md#tested-in-aws)** · AWS | AWS WAF allowed the normal request (200) and blocked the simulated one (403). | [Screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence-devsecops-platform) · [CI](https://github.com/griffin-it-consulting/aws-devsecops-platform/actions/runs/52077163380) |
| **[Container Platform](https://github.com/griffin-it-consulting/aws-container-platform/blob/main/README.md#tested-in-aws)** · AWS | Two healthy Fargate tasks. Health endpoints returned 200. | [Screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence-container-platform) · [CI](https://github.com/griffin-it-consulting/aws-container-platform/actions/runs/52077167005) |
| **[Cloud Security Platform](https://github.com/griffin-it-consulting/aws-cloud-security-platform/blob/main/README.md#tested-in-aws)** · AWS | DynamoDB recorded all 9 test findings. None reached the dead-letter queue. | [Screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence-cloud-security-platform) · [CI](https://github.com/griffin-it-consulting/aws-cloud-security-platform/actions/runs/52077171863) |
| **[Serverless SaaS](https://github.com/griffin-it-consulting/aws-serverless-saas-platform/blob/main/README.md#tested-locally)** · Local | The simulator caught a duplicate and rejected another tenant’s job. | [Screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence-serverless-saas-platform) · [CI](https://github.com/griffin-it-consulting/aws-serverless-saas-platform/actions/runs/52077188265) |
| **[AI Business Automation](https://github.com/griffin-it-consulting/aws-ai-business-automation/blob/main/README.md#tested-locally)** · Local | Two runs against SQLite retained one contact and a single simulated delivery. | [Screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence-ai-business-automation) · [CI](https://github.com/griffin-it-consulting/aws-ai-business-automation/actions/runs/52077184621) |

[View all 42 screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence). Each screenshot includes the original, a 1920-pixel-wide version and a Full HD version with margins. The 36 AWS screenshots also include a 4K enlargement. FinOps was partially tested with synthetic data.

**Secure Cloud Foundation** · Edited CloudShell view · [Full HD · 1920 × 1080](assets/evidence-full-hd/secure-cloud-foundation/01-cloudshell-controles.png) · [No margins](assets/evidence-1920/secure-cloud-foundation/01-cloudshell-controles.png)

## Profile and website

The [repository directory](https://github.com/griffin-it-consulting?tab=repositories) includes the seven projects, the [engineering profile](https://github.com/griffin-it-consulting/griffin-it-consulting) and the [Griffin IT Consulting website source](https://github.com/griffin-it-consulting/griffin-it-consulting.github.io).

## Education and certifications

Higher Technical Degree in Cloud Administration from Instituto Profesional Providencia (Chile), awarded with distinction.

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

- [Certifications on Credly](https://www.credly.com/users/emanuel-gonzalez.f52e9a04) · [Training badges on Credly](https://www.credly.com/users/emanuel-gonzalez-michea/badges/credly)

## Local preview and publishing

From the repository root, start the server with Python 3 and open [localhost:8080](http://127.0.0.1:8080/).

```bash
python -m http.server 8080 --bind 127.0.0.1
```

GitHub Pages serves the root of `main`. The site uses HTML, CSS and JavaScript without a build step. `index.html` contains both languages, `evidence-data.js` groups screenshots by project, and `assets/reports/` contains the sample reports. Inter and UnifrakturMaguntia are served locally.

## Contact

Use the [inquiry form](https://griffin-it-consulting.github.io/#contacto), which FormSubmit delivers by email, or write to [emanuelgm1998@gmail.com](mailto:emanuelgm1998@gmail.com).

## Usage

© 2026 Emanuel González. Personal content, branding, copy and certification assets may not be reused without permission. The site source is published for transparency and technical review. Contact the author before reusing it.
