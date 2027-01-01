<div align="center">

<a href="https://griffin-it-consulting.github.io/"><img src="assets/readme/banner.png" alt="Griffin IT Consulting. Cloud architecture for critical business decisions." width="100%"></a>

# Griffin IT Consulting

**English** · [Español](README.es.md)

**Independent AWS consultant · Emanuel G. Michea · Chile**

[![Publication status](https://github.com/griffin-it-consulting/griffin-it-consulting.github.io/actions/workflows/pages/pages-build-deployment/badge.svg?branch=main)](https://griffin-it-consulting.github.io/)

[Portfolio](https://griffin-it-consulting.github.io/?lang=en#projects) &nbsp;·&nbsp; [Services & pricing](https://griffin-it-consulting.github.io/?lang=en#services) &nbsp;·&nbsp; [Sample report](https://griffin-it-consulting.github.io/assets/reports/review-en.html) &nbsp;·&nbsp; [Contact](https://griffin-it-consulting.github.io/?lang=en#contacto)

</div>

I help engineering teams decide which AWS changes to approve. I review costs, permissions and deployment risks, then deliver a written report with priorities, recommended actions and checks your team can run.

## Should an API run a third ECS task all day?

In this illustrative review, a third task adds **USD 6 per month** if it runs for four peak hours a day, or **USD 36** if it runs continuously. The estimate covers compute only. I recommend a scheduled pilot if the task is healthy before peak demand, p95 latency stays below 300 ms and the error rate stays at or below baseline.

[Read the report](https://griffin-it-consulting.github.io/assets/reports/review-en.html) &nbsp;·&nbsp; [One-page PDF](assets/reports/review-en.pdf) &nbsp;·&nbsp; [Assumptions and rollback plan](assets/reports/review-en.md)

## Services and pricing

Each review covers one service. Prices are in **USD**. Select a service to compare the scope of all three plans and see which files to prepare.

| Service | Starter<br>2 days | Standard<br>4 days | Advanced<br>7 days |
| --- | ---: | ---: | ---: |
| [AWS costs](https://griffin-it-consulting.github.io/?lang=en#intelligent-finops) | 49 | 129 | 249 |
| [Terraform](https://griffin-it-consulting.github.io/?lang=en#secure-cloud-foundation) | 59 | 149 | 299 |
| [GitHub Actions](https://griffin-it-consulting.github.io/?lang=en#devsecops-platform) | 59 | 159 | 319 |
| [ECS Fargate](https://griffin-it-consulting.github.io/?lang=en#container-platform) | 69 | 179 | 349 |
| [Serverless SaaS](https://griffin-it-consulting.github.io/?lang=en#serverless-saas-platform) | 79 | 189 | 369 |
| [Cloud security](https://griffin-it-consulting.github.io/?lang=en#cloud-security-platform) | 79 | 199 | 389 |
| [Python automation](https://griffin-it-consulting.github.io/?lang=en#ai-business-automation) | 69 | 169 | 329 |

Starter and Standard include one revision. Advanced includes two. A follow-up meeting is quoted separately. Your team handles deployments, infrastructure changes and ongoing support.

**No AWS account access is required.** Start with the decision you need to make. Once we agree on scope, share only sanitized material, such as a cost export, a Terraform diff with a network diagram or a redacted workflow log. Never send credentials.

## AWS Architecture Series

The [seven projects](https://griffin-it-consulting.github.io/?lang=en#projects) include four AWS deployments, one partial AWS test and two local simulations. Explore **42 screenshots and 7 architecture diagrams**. Each walkthrough opens with the test result. Select the diagram to see how the components connect, then follow the deployment, verification and cleanup where applicable. The two local projects show simulated workflows and test runs.

- **[Compare HTTP 200 and 403 in AWS WAF](https://griffin-it-consulting.github.io/?lang=en#evidence-devsecops-platform)** · The service accepted a normal request. WAF blocked a request with a forged Host header.
- **[Inspect the S3 controls](https://griffin-it-consulting.github.io/?lang=en#evidence-secure-cloud-foundation)** · All four public access blocks were enabled. [See how CloudTrail, S3 and KMS fit together](https://griffin-it-consulting.github.io/?lang=en#evidence-secure-cloud-foundation/architecture).

| Architecture | Observed result | Evidence |
| --- | --- | --- |
| **[Secure Cloud Foundation](https://github.com/griffin-it-consulting/aws-secure-cloud-foundation/blob/main/README.md#architecture)**<br>AWS | CloudTrail delivered logs to an encrypted S3 bucket with all four public access blocks enabled. | [Test](https://github.com/griffin-it-consulting/aws-secure-cloud-foundation/blob/main/README.md#tested-in-aws) · [11 screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence-secure-cloud-foundation) · [CI](https://github.com/griffin-it-consulting/aws-secure-cloud-foundation/actions) |
| **[DevSecOps Platform](https://github.com/griffin-it-consulting/aws-devsecops-platform/blob/main/README.md#architecture)**<br>AWS | In a manual deployment, the service returned HTTP 200 for a normal request and WAF blocked a simulated attack with 403. | [Test](https://github.com/griffin-it-consulting/aws-devsecops-platform/blob/main/README.md#tested-in-aws) · [7 screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence-devsecops-platform) · [CI](https://github.com/griffin-it-consulting/aws-devsecops-platform/actions) |
| **[Container Platform](https://github.com/griffin-it-consulting/aws-container-platform/blob/main/README.md#architecture)**<br>AWS | Both Fargate tasks passed their health checks. The test covered HTTP traffic to two private tasks. | [Test](https://github.com/griffin-it-consulting/aws-container-platform/blob/main/README.md#tested-in-aws) · [6 screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence-container-platform) · [CI](https://github.com/griffin-it-consulting/aws-container-platform/actions) |
| **[Serverless SaaS](https://github.com/griffin-it-consulting/aws-serverless-saas-platform/blob/main/README.md#architecture)**<br>Local | The simulator detected a duplicate job and rejected a job from another tenant. | [Test](https://github.com/griffin-it-consulting/aws-serverless-saas-platform/blob/main/README.md#tested-locally) · [2 screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence-serverless-saas-platform) · [CI](https://github.com/griffin-it-consulting/aws-serverless-saas-platform/actions) |
| **[Cloud Security Platform](https://github.com/griffin-it-consulting/aws-cloud-security-platform/blob/main/README.md#architecture)**<br>AWS | All nine synthetic findings sent to SQS reached DynamoDB. None entered the dead-letter queue. | [Test](https://github.com/griffin-it-consulting/aws-cloud-security-platform/blob/main/README.md#tested-in-aws) · [7 screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence-cloud-security-platform) · [CI](https://github.com/griffin-it-consulting/aws-cloud-security-platform/actions) |
| **[Intelligent FinOps](https://github.com/griffin-it-consulting/aws-intelligent-finops/blob/main/README.md#architecture)**<br>Partial AWS | Athena and DynamoDB returned the same USD 146 total for synthetic data. The test covered six of seven components individually. | [Test](https://github.com/griffin-it-consulting/aws-intelligent-finops/blob/main/README.md#tested-in-aws) · [5 screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence-intelligent-finops) · [CI](https://github.com/griffin-it-consulting/aws-intelligent-finops/actions) |
| **[AI Business Automation](https://github.com/griffin-it-consulting/aws-ai-business-automation/blob/main/README.md#architecture)**<br>Local | Processing the same inquiry twice in SQLite produced one contact and one simulated delivery. | [Test](https://github.com/griffin-it-consulting/aws-ai-business-automation/blob/main/README.md#tested-locally) · [4 screenshots](https://griffin-it-consulting.github.io/?lang=en#evidence-ai-business-automation) · [CI](https://github.com/griffin-it-consulting/aws-ai-business-automation/actions) |

Each screenshot opens in full at **1920 × 1080**. Console views zoom in on the test result, then return to the full image. Select the image to zoom manually. Swipe or use the arrow keys to navigate. The **⋯** menu links to the original image, the project README and the GitHub Actions run. You can also copy a direct link or download a PNG at 1920 px or in Full HD. The 36 AWS screenshots include 4K enlargements.

**Secure Cloud Foundation** · Full CloudShell screenshot · [Full HD · 1920 × 1080](assets/evidence-full-hd/secure-cloud-foundation/01-despliegue-y-controles.png) · [No margins](assets/evidence-1920/secure-cloud-foundation/01-despliegue-y-controles.png)

## Education and certifications

Higher Technical Degree in Cloud Administration from Instituto Profesional Providencia (Chile), awarded with distinction.

<div align="center">
<p>
  <a href="https://www.credly.com/badges/c7b45e88-75bf-41cf-9637-da95e00c4543" title="AWS Certified Developer – Associate"><img src="assets/certifications/aws-developer-associate.png" width="32" align="absmiddle" alt="AWS Certified Developer – Associate"></a>
  &nbsp;
  <a href="https://www.credly.com/badges/896d0fff-96f8-4eb8-8428-bc3d9430b7ce" title="CompTIA Security+ ce"><img src="assets/certifications/comptia-security-plus.png" width="32" align="absmiddle" alt="CompTIA Security+ ce"></a>
  &nbsp;
  <a href="https://www.credly.com/badges/f972389d-ac86-4ac6-8838-763461348dc6" title="AMD ROCm Certified Associate"><img src="assets/certifications/amd-rocm-associate.png" width="32" align="absmiddle" alt="AMD ROCm Certified Associate"></a>
</p>
</div>

[Technical profile](https://github.com/griffin-it-consulting) &nbsp;·&nbsp; [Certifications](https://www.credly.com/users/emanuel-gonzalez.f52e9a04) &nbsp;·&nbsp; [Training badges](https://www.credly.com/users/emanuel-gonzalez-michea/badges/credly)

## Local preview and publishing

GitHub Pages serves the root of `main`. The site uses plain HTML, CSS and JavaScript. Run this command from the repository root with Python 3.

```bash
python -m http.server 8080 --bind 127.0.0.1
```

Preview the site in [English](http://127.0.0.1:8080/) or [Spanish](http://127.0.0.1:8080/?lang=es). English is the default.

<details>
<summary>Where to update the site</summary>

- [index.html](index.html) holds both languages, service fees, delivery times and review requirements.
- [griffin.js](griffin.js) builds the price comparison and contact estimate from the service cards. [griffin.css](griffin.css) controls the responsive layout and local fonts.
- [evidence-data.js](evidence-data.js) contains the project records and bilingual captions. [evidence.js](evidence.js) and [gallery.css](gallery.css) render the gallery. The [architecture diagrams](assets/architecture/) are available in English and Spanish.
- [assets/reports](assets/reports/) contains the HTML, PDF and Markdown reports.
- [contact.html](contact.html) and [contact.js](contact.js) handle the standalone inquiry form.

</details>

## Usage

© 2026 Emanuel González. Personal content, branding, copy and certification assets may not be reused without permission. The site source is published for transparency and technical review. Contact the author before reusing it.

## Contact

<div align="center">

[Inquiry form](https://griffin-it-consulting.github.io/#contacto) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/emanuel-g-michea-b6b202449/) &nbsp;·&nbsp; [emanuelgm1998@gmail.com](mailto:emanuelgm1998@gmail.com)

<sub>FormSubmit delivers form inquiries by email.</sub>

</div>
