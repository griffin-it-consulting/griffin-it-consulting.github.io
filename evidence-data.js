window.griffinEvidence = {
  "secure-cloud-foundation": {
    "series": 1,
    "project": "Secure Cloud Foundation",
    "local": false,
    "run": "https://github.com/griffin-it-consulting/aws-secure-cloud-foundation/actions/runs/51960453831",
    "pictures": [
      {
        "id": 1,
        "file": "01-despliegue-y-controles.png",
        "previewFile": "01-cloudshell-controles.png",
        "originalSize": [1280, 511],
        "focus": [0.181, 0.338],
        "region": [2, 32.5, 32.2, 2.6],
        "thumb": {
          "es": "Controles",
          "en": "Controls"
        },
        "title": {
          "es": "Protección del bucket de auditoría",
          "en": "Audit bucket protection"
        },
        "stage": {
          "en": "Results",
          "es": "Resultado"
        },
        "source": {
          "es": "CloudShell · Vista editada",
          "en": "CloudShell · Edited view"
        },
        "metric": "4/4",
        "heading": {
          "en": "S3 public access blocks enabled",
          "es": "Bloqueos de acceso público activos en S3"
        },
        "text": {
          "en": "S3 encrypts the CloudTrail logs with an AWS KMS key that rotates automatically.",
          "es": "S3 cifra los registros de CloudTrail con una clave de AWS KMS que rota automáticamente."
        }
      },
      {
        "id": 4,
        "file": "02-red-vpc.png",
        "originalSize": [1305, 755],
        "focus": [0.415, 0.237],
        "region": [24.75, 21.1, 36.12, 5.2],
        "thumb": {
          "es": "VPC",
          "en": "VPC"
        },
        "title": {
          "es": "Red aislada",
          "en": "Isolated network"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "Amazon VPC",
          "en": "Amazon VPC"
        },
        "metric": "",
        "heading": {
          "en": "A dedicated VPC for the test",
          "es": "Una VPC exclusiva para la prueba"
        },
        "text": {
          "en": "The VPC isolates the resources for this single-region test.",
          "es": "La VPC separa los recursos de esta prueba en una región."
        }
      },
      {
        "id": 5,
        "file": "03-subredes.png",
        "originalSize": [1568, 626],
        "focus": [0.319, 0.475],
        "region": [1.84, 30.16, 54.85, 34.77],
        "thumb": {
          "es": "Subredes",
          "en": "Subnets"
        },
        "title": {
          "es": "Subredes",
          "en": "Subnets"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "metric": "6",
        "heading": {
          "en": "Subnets across two zones",
          "es": "Subredes en dos zonas"
        },
        "text": {
          "en": "Each zone has a public, application and data subnet.",
          "es": "Cada zona incluye una subred pública, una de aplicación y otra de datos."
        }
      },
      {
        "id": 6,
        "file": "04-auditoria-cloudtrail.png",
        "originalSize": [1305, 755],
        "focus": [0.308, 0.588],
        "region": [20.4, 52.89, 23.24, 11.85],
        "thumb": {
          "es": "CloudTrail",
          "en": "CloudTrail"
        },
        "title": {
          "es": "Registro de actividad",
          "en": "Activity logging"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "AWS CloudTrail",
          "en": "AWS CloudTrail"
        },
        "metric": "",
        "heading": {
          "en": "CloudTrail records management events",
          "es": "CloudTrail registra eventos de gestión"
        },
        "text": {
          "en": "CloudTrail records management events. The S3 screenshot documents delivery.",
          "es": "CloudTrail registra eventos de gestión. La captura de S3 permite comprobar la entrega."
        }
      },
      {
        "id": 7,
        "file": "06-bucket-auditoria.png",
        "originalSize": [1305, 755],
        "focus": [0.306, 0.539],
        "region": [24.58, 51.16, 11.04, 5.49],
        "thumb": {
          "es": "S3",
          "en": "S3"
        },
        "title": {
          "es": "Bucket de auditoría",
          "en": "Audit bucket"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "Amazon S3",
          "en": "Amazon S3"
        },
        "metric": "",
        "heading": {
          "en": "S3 stores the audit logs",
          "es": "S3 almacena los registros de auditoría"
        },
        "text": {
          "en": "The bucket stores log files delivered by CloudTrail.",
          "es": "El bucket almacena los registros que entrega CloudTrail."
        }
      },
      {
        "id": 9,
        "file": "08-clave-cifrado.png",
        "originalSize": [1305, 755],
        "focus": [0.687, 0.264],
        "region": [64.21, 22.83, 10.2, 7.23],
        "thumb": {
          "es": "KMS",
          "en": "KMS"
        },
        "title": {
          "es": "Clave de cifrado",
          "en": "Encryption key"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "AWS KMS",
          "en": "AWS KMS"
        },
        "metric": "",
        "heading": {
          "en": "AWS KMS protects the audit logs",
          "es": "AWS KMS protege los registros"
        },
        "text": {
          "en": "The key configuration complements the rotation check in CloudShell.",
          "es": "La configuración de la clave complementa la comprobación de rotación en CloudShell."
        }
      },
      {
        "id": 8,
        "file": "07-acceso-publico-bloqueado.png",
        "originalSize": [1305, 755],
        "focus": [0.366, 0.598],
        "region": [27.09, 56.94, 16.72, 5.78],
        "thumb": {
          "es": "Acceso",
          "en": "Access"
        },
        "title": {
          "es": "Bloqueo de acceso público",
          "en": "Block Public Access"
        },
        "stage": {
          "en": "Verification",
          "es": "Verificación"
        },
        "source": {
          "es": "Amazon S3",
          "en": "Amazon S3"
        },
        "metric": "4/4",
        "heading": {
          "en": "Controls confirmed in the S3 console",
          "es": "Controles verificados en la consola de S3"
        },
        "text": {
          "en": "The test checked all four public access settings on the bucket.",
          "es": "La prueba verificó los cuatro ajustes de acceso público del bucket."
        }
      },
      {
        "id": 2,
        "file": "05-registros-entregados.png",
        "originalSize": [1568, 626],
        "focus": [0.113, 0.36],
        "region": [1.25, 29, 86.5, 13.2],
        "thumb": {
          "es": "Registros",
          "en": "Logs"
        },
        "title": {
          "es": "Entrega de registros de CloudTrail",
          "en": "CloudTrail log delivery"
        },
        "stage": {
          "en": "Verification",
          "es": "Verificación"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "metric": "",
        "heading": {
          "en": "CloudTrail delivered logs to S3",
          "es": "CloudTrail entregó los registros en S3"
        },
        "text": {
          "en": "The file paths and timestamps show when CloudTrail delivered the audit logs.",
          "es": "Las rutas y las fechas de los archivos permiten comprobar cuándo entregó CloudTrail los registros de auditoría."
        }
      },
      {
        "id": 10,
        "file": "09-alarma.png",
        "originalSize": [1305, 755],
        "focus": [0.331, 0.28],
        "region": [19.73, 24.28, 31.27, 7.52],
        "thumb": {
          "es": "Alarma",
          "en": "Alarm"
        },
        "title": {
          "es": "Alarma de tráfico rechazado",
          "en": "Rejected traffic alarm"
        },
        "stage": {
          "en": "Verification",
          "es": "Verificación"
        },
        "source": {
          "es": "Amazon CloudWatch",
          "en": "Amazon CloudWatch"
        },
        "metric": "",
        "heading": {
          "en": "The alarm needs traffic to be validated",
          "es": "Falta validar la alarma con tráfico"
        },
        "text": {
          "en": "The alarm was created without test traffic. Its state transition remains unverified.",
          "es": "La alarma se creó sin tráfico de prueba. Queda pendiente comprobar el cambio de estado."
        }
      },
      {
        "id": 3,
        "file": "10-eliminado.png",
        "originalSize": [1568, 626],
        "focus": [0.13, 0.42],
        "region": [1.25, 29.4, 31, 27.1],
        "thumb": {
          "es": "Retiro",
          "en": "Cleanup"
        },
        "title": {
          "es": "Retiro de la infraestructura",
          "en": "Infrastructure cleanup"
        },
        "stage": {
          "en": "Cleanup",
          "es": "Limpieza"
        },
        "source": {
          "es": "Terraform",
          "en": "Terraform"
        },
        "metric": "42",
        "heading": {
          "en": "Resources removed",
          "es": "Recursos eliminados"
        },
        "text": {
          "en": "Terraform removed the test resources. The KMS key was scheduled for deletion.",
          "es": "Terraform retiró los recursos de la prueba. La clave de KMS quedó pendiente de eliminación."
        }
      },
      {
        "id": 11,
        "file": "11-sin-buckets.png",
        "originalSize": [1305, 755],
        "focus": [0.634, 0.481],
        "region": [57.86, 44.51, 13.04, 7.23],
        "thumb": {
          "es": "Cierre",
          "en": "Final"
        },
        "title": {
          "es": "Revisión tras la eliminación",
          "en": "Post-cleanup check"
        },
        "stage": {
          "en": "Cleanup",
          "es": "Limpieza"
        },
        "source": {
          "es": "Amazon S3",
          "en": "Amazon S3"
        },
        "metric": "0",
        "heading": {
          "en": "Project buckets left in S3",
          "es": "Buckets del proyecto en S3 tras la limpieza"
        },
        "text": {
          "en": "The final check found no remaining buckets from this test.",
          "es": "La comprobación final no encontró buckets de esta prueba."
        }
      }
    ],
    "architecture": {
      "heading": {
        "es": "Aislamiento de red y registros de auditoría",
        "en": "Network isolation and audit trails"
      },
      "text": {
        "es": "Dos zonas de disponibilidad con subredes públicas, de aplicación y de datos. CloudTrail archiva eventos en S3. Flow Logs alimenta una alarma independiente en CloudWatch.",
        "en": "Two Availability Zones contain public, application and isolated data subnets. CloudTrail archives events in S3. Flow Logs feed a separate CloudWatch alarm."
      }
    }
  },
  "devsecops-platform": {
    "series": 2,
    "project": "DevSecOps Platform",
    "local": false,
    "run": "https://github.com/griffin-it-consulting/aws-devsecops-platform/actions/runs/51960443926",
    "pictures": [
      {
        "id": 1,
        "file": "02-cortafuegos-bloquea.png",
        "originalSize": [1305, 755],
        "focus": [0.316, 0.373],
        "region": [2.15, 32.8, 59, 6.4],
        "thumb": {
          "es": "Tráfico",
          "en": "Traffic"
        },
        "title": {
          "es": "Filtrado de solicitudes con AWS WAF",
          "en": "AWS WAF request filtering"
        },
        "stage": {
          "en": "Results",
          "es": "Resultado"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "metric": "403",
        "heading": {
          "en": "AWS WAF blocked the test request",
          "es": "AWS WAF bloqueó la solicitud de prueba"
        },
        "text": {
          "en": "The endpoint returned HTTP 200 for normal traffic and HTTP 403 for a forged Host header.",
          "es": "La solicitud normal recibió HTTP 200. Al falsificar la cabecera Host, la respuesta cambió a HTTP 403."
        }
      },
      {
        "id": 6,
        "file": "06-imagen-en-ecr.png",
        "originalSize": [1305, 755],
        "focus": [0.365, 0.46],
        "region": [25.25, 40.18, 39.63, 11.56],
        "thumb": {
          "es": "ECR",
          "en": "ECR"
        },
        "title": {
          "es": "Imagen publicada",
          "en": "Published image"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "Amazon ECR",
          "en": "Amazon ECR"
        },
        "metric": "",
        "heading": {
          "en": "The image was published to ECR",
          "es": "Imagen publicada en ECR"
        },
        "text": {
          "en": "The image was published during manual testing. OIDC delivery remains untested.",
          "es": "La imagen se publicó durante la prueba manual. La entrega por OIDC sigue pendiente."
        }
      },
      {
        "id": 4,
        "file": "03-servicio-ecs.png",
        "originalSize": [1305, 755],
        "focus": [0.353, 0.675],
        "region": [24.58, 64.75, 38.96, 5.49],
        "thumb": {
          "es": "ECS",
          "en": "ECS"
        },
        "title": {
          "es": "Servicio de contenedores",
          "en": "Container service"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "Amazon ECS",
          "en": "Amazon ECS"
        },
        "metric": "",
        "heading": {
          "en": "A Fargate task ran on ECS",
          "es": "ECS ejecutó una tarea de Fargate"
        },
        "text": {
          "en": "The service ran one Fargate task during the manual test.",
          "es": "El servicio ejecutó una tarea de Fargate durante la prueba manual."
        }
      },
      {
        "id": 5,
        "file": "05-balanceador.png",
        "originalSize": [1305, 755],
        "focus": [0.343, 0.412],
        "region": [20.9, 39.6, 40.3, 3.18],
        "thumb": {
          "es": "ALB",
          "en": "ALB"
        },
        "title": {
          "es": "Balanceador HTTPS",
          "en": "HTTPS load balancer"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "Elastic Load Balancing",
          "en": "Elastic Load Balancing"
        },
        "metric": "",
        "heading": {
          "en": "The load balancer accepts HTTPS",
          "es": "El balanceador acepta tráfico HTTPS"
        },
        "text": {
          "en": "The list also includes the load balancer from the container test.",
          "es": "La lista también muestra el balanceador de la prueba de contenedores."
        }
      },
      {
        "id": 2,
        "file": "04-cortafuegos-waf.png",
        "originalSize": [1305, 755],
        "focus": [0.3, 0.46],
        "region": [17.3, 41.5, 19, 13.8],
        "thumb": {
          "es": "ACL web",
          "en": "Web ACL"
        },
        "title": {
          "es": "Control de acceso web",
          "en": "Web access control"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "AWS WAF",
          "en": "AWS WAF"
        },
        "metric": "",
        "heading": {
          "en": "A web ACL filters requests",
          "es": "Una ACL web filtra las solicitudes"
        },
        "text": {
          "en": "The console lists the web ACL for the test environment. The traffic screenshot shows the rule in action.",
          "es": "La consola muestra la lista de control de acceso del entorno de prueba. La captura de tráfico muestra el efecto de la regla."
        }
      },
      {
        "id": 3,
        "file": "01-despliegue.png",
        "originalSize": [1305, 755],
        "focus": [0.22, 0.44],
        "region": [2.15, 35.7, 42, 15.6],
        "thumb": {
          "es": "Despliegue",
          "en": "Deployment"
        },
        "title": {
          "es": "Comprobaciones del despliegue",
          "en": "Deployment checks"
        },
        "stage": {
          "en": "Verification",
          "es": "Verificación"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "metric": "200",
        "heading": {
          "en": "The service responded over HTTPS",
          "es": "El servicio respondió por HTTPS"
        },
        "text": {
          "en": "The service is active and the load balancer target is healthy. The request from CloudShell reached the service.",
          "es": "El servicio aparece activo y el destino del balanceador está disponible. La solicitud desde CloudShell llegó al servicio."
        }
      },
      {
        "id": 7,
        "file": "07-eliminado-y-comprobado.png",
        "originalSize": [1305, 755],
        "focus": [0.206, 0.374],
        "region": [2.51, 35.55, 40.3, 3.76],
        "thumb": {
          "es": "Retiro",
          "en": "Cleanup"
        },
        "title": {
          "es": "Retiro de infraestructura",
          "en": "Infrastructure cleanup"
        },
        "stage": {
          "en": "Cleanup",
          "es": "Limpieza"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "metric": "43",
        "heading": {
          "en": "Resources removed",
          "es": "Recursos eliminados"
        },
        "text": {
          "en": "Terraform removed the test deployment resources.",
          "es": "Terraform eliminó los recursos del despliegue de prueba."
        }
      }
    ],
    "architecture": {
      "heading": {
        "es": "Entrega de contenedores y tráfico HTTPS",
        "en": "Container delivery and HTTPS traffic"
      },
      "text": {
        "es": "La entrega con OIDC sigue a las pruebas de GitHub. En la prueba manual, WAF filtró HTTPS en el balanceador antes de la tarea privada.",
        "en": "GitHub checks precede a proposed OIDC release. In the manual test, WAF filtered HTTPS at the load balancer before traffic reached a private task."
      }
    }
  },
  "container-platform": {
    "series": 3,
    "project": "Container Platform",
    "local": false,
    "run": "https://github.com/griffin-it-consulting/aws-container-platform/actions/runs/51960439846",
    "pictures": [
      {
        "id": 1,
        "file": "01-despliegue-y-pruebas.png",
        "originalSize": [1305, 755],
        "focus": [0.169, 0.572],
        "region": [2.1, 47.7, 43.5, 15.4],
        "thumb": {
          "es": "Salud",
          "en": "Health"
        },
        "title": {
          "es": "Disponibilidad del servicio",
          "en": "Service availability"
        },
        "stage": {
          "en": "Results",
          "es": "Resultado"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "metric": "2/2",
        "heading": {
          "en": "Healthy load balancer targets",
          "es": "Destinos disponibles en el balanceador"
        },
        "text": {
          "en": "Both /health and /ready returned HTTP 200. A missing route returned 404.",
          "es": "Las rutas /health y /ready respondieron con HTTP 200. Una ruta inexistente devolvió 404."
        }
      },
      {
        "id": 5,
        "file": "05-registro-ecr.png",
        "originalSize": [1305, 755],
        "focus": [0.298, 0.35],
        "region": [23.91, 29.19, 13.04, 11.56],
        "thumb": {
          "es": "ECR",
          "en": "ECR"
        },
        "title": {
          "es": "Registro de contenedores",
          "en": "Container registry"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "Amazon ECR",
          "en": "Amazon ECR"
        },
        "metric": "",
        "heading": {
          "en": "ECR stores the application image",
          "es": "ECR almacena la imagen de la aplicación"
        },
        "text": {
          "en": "The list also includes the DevSecOps test repository.",
          "es": "La lista también incluye el repositorio de la prueba DevSecOps."
        }
      },
      {
        "id": 4,
        "file": "02-servicio-ecs.png",
        "originalSize": [1305, 755],
        "focus": [0.604, 0.341],
        "region": [53.68, 30.93, 14.55, 6.36],
        "thumb": {
          "es": "ECS",
          "en": "ECS"
        },
        "title": {
          "es": "Servicio en ejecución",
          "en": "Running service"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "Amazon ECS",
          "en": "Amazon ECS"
        },
        "metric": "2",
        "heading": {
          "en": "Fargate tasks running",
          "es": "Tareas de Fargate en ejecución"
        },
        "text": {
          "en": "The service maintained two tasks during the HTTP test.",
          "es": "El servicio mantuvo dos tareas durante la prueba HTTP."
        }
      },
      {
        "id": 3,
        "file": "04-balanceador.png",
        "originalSize": [1305, 755],
        "focus": [0.398, 0.36],
        "region": [18.3, 32, 43.5, 9.4],
        "thumb": {
          "es": "Balanceador",
          "en": "Balancer"
        },
        "title": {
          "es": "Entrada de tráfico al servicio",
          "en": "Service traffic entry point"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "Amazon EC2",
          "en": "Amazon EC2"
        },
        "metric": "",
        "heading": {
          "en": "The public load balancer is active",
          "es": "Balanceador público activo"
        },
        "text": {
          "en": "The console identifies the load balancer as internet-facing and shows its active status.",
          "es": "La consola identifica el balanceador como público y muestra que está configurado para recibir tráfico de Internet."
        }
      },
      {
        "id": 2,
        "file": "03-tareas-saludables.png",
        "originalSize": [1305, 755],
        "focus": [0.773, 0.7],
        "region": [41.7, 65.1, 49.6, 13.6],
        "thumb": {
          "es": "Tareas",
          "en": "Tasks"
        },
        "title": {
          "es": "Tareas en ejecución",
          "en": "Running tasks"
        },
        "stage": {
          "en": "Verification",
          "es": "Verificación"
        },
        "source": {
          "es": "Amazon ECS",
          "en": "Amazon ECS"
        },
        "metric": "2/2",
        "heading": {
          "en": "Tasks passed health checks",
          "es": "Tareas en buen estado"
        },
        "text": {
          "en": "Both application tasks were running and passed their Amazon ECS health checks.",
          "es": "Las dos tareas de la aplicación estaban en ejecución y superaron los controles de estado de Amazon ECS."
        }
      },
      {
        "id": 6,
        "file": "06-eliminado-y-comprobado.png",
        "originalSize": [1305, 755],
        "focus": [0.253, 0.361],
        "region": [2.51, 32.95, 48.66, 6.36],
        "thumb": {
          "es": "Retiro",
          "en": "Cleanup"
        },
        "title": {
          "es": "Eliminación y comprobación final",
          "en": "Cleanup and verification"
        },
        "stage": {
          "en": "Cleanup",
          "es": "Limpieza"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "metric": "50",
        "heading": {
          "en": "Resources removed",
          "es": "Recursos eliminados"
        },
        "text": {
          "en": "Terraform removed the infrastructure after service validation.",
          "es": "Terraform retiró la infraestructura tras comprobar el servicio."
        }
      }
    ],
    "architecture": {
      "heading": {
        "es": "Servicios privados en Amazon ECS",
        "en": "Private services on Amazon ECS"
      },
      "text": {
        "es": "Un Application Load Balancer dirige tráfico HTTP a dos tareas privadas de Fargate. La imagen de ECR se fija por digest. HTTPS y escalado son opcionales.",
        "en": "One Application Load Balancer routes HTTP to two private Fargate tasks. ECR supplies an image pinned by digest. HTTPS and scaling are separate options."
      }
    }
  },
  "serverless-saas-platform": {
    "series": 4,
    "project": "Serverless SaaS",
    "local": true,
    "run": "https://github.com/griffin-it-consulting/aws-serverless-saas-platform/actions/runs/51962236080",
    "pictures": [
      {
        "id": 2,
        "file": "02-pruebas.png",
        "originalSize": [1280, 610],
        "focus": [0.12, 0.68],
        "region": [0.45, 61.2, 21.3, 14.8],
        "thumb": {
          "es": "Pruebas",
          "en": "Tests"
        },
        "title": {
          "es": "Pruebas de contratos y reintentos",
          "en": "Contract and retry tests"
        },
        "stage": {
          "en": "Results",
          "es": "Resultado"
        },
        "source": {
          "es": "PowerShell",
          "en": "PowerShell"
        },
        "metric": "11/11",
        "heading": {
          "en": "Local tests passed",
          "es": "Pruebas locales superadas"
        },
        "text": {
          "en": "The local suite checked API contracts, retries and tenant isolation. AWS services were simulated.",
          "es": "La suite verificó los contratos de la API, los reintentos y el aislamiento entre clientes con servicios simulados."
        }
      },
      {
        "id": 1,
        "file": "01-tareas-repetidas-y-validacion.png",
        "originalSize": [1280, 610],
        "focus": [0.17, 0.35],
        "region": [0.55, 26.2, 35, 17.6],
        "thumb": {
          "es": "Simulador",
          "en": "Simulator"
        },
        "title": {
          "es": "Reintentos y aislamiento entre clientes",
          "en": "Retries and tenant isolation"
        },
        "stage": {
          "en": "Verification",
          "es": "Verificación"
        },
        "source": {
          "es": "PowerShell",
          "en": "PowerShell"
        },
        "metric": "",
        "heading": {
          "en": "A duplicate retry was caught",
          "es": "Se detectó un reintento duplicado"
        },
        "text": {
          "en": "The simulator also rejected a job belonging to a different tenant and a job from an inactive tenant.",
          "es": "El simulador también rechazó una tarea de otro cliente y otra de un cliente inactivo."
        }
      }
    ],
    "architecture": {
      "heading": {
        "es": "Control de acceso a una API multiempresa",
        "en": "Access control for a multi-tenant API"
      },
      "text": {
        "es": "La API usa una identidad verificada, una consulta de membresía y una sesión etiquetada para limitar DynamoDB a una empresa. Las pruebas simulan los servicios.",
        "en": "The API uses a verified subject, a membership lookup and a tagged session to restrict DynamoDB access to one tenant. Tests use simulated services."
      }
    }
  },
  "cloud-security-platform": {
    "series": 5,
    "project": "Cloud Security Platform",
    "local": false,
    "run": "https://github.com/griffin-it-consulting/aws-cloud-security-platform/actions/runs/51960435189",
    "pictures": [
      {
        "id": 1,
        "file": "01-despliegue-y-pruebas.png",
        "originalSize": [1305, 755],
        "focus": [0.249, 0.487],
        "region": [2.15, 42, 45.7, 8.7],
        "thumb": {
          "es": "Alertas",
          "en": "Alerts"
        },
        "title": {
          "es": "Recepción de alertas de seguridad",
          "en": "Security alert ingestion"
        },
        "stage": {
          "en": "Results",
          "es": "Resultado"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "metric": "9/9",
        "heading": {
          "en": "Test alerts stored in DynamoDB",
          "es": "Alertas de prueba guardadas en DynamoDB"
        },
        "text": {
          "en": "EventBridge matched the test event. The dead-letter queue stayed empty.",
          "es": "EventBridge reconoció el evento de prueba. La cola de mensajes fallidos quedó vacía."
        }
      },
      {
        "id": 4,
        "file": "00-fallos-encontrados.png",
        "originalSize": [1305, 755],
        "focus": [0.172, 0.331],
        "region": [2.51, 27.17, 47.83, 11.85],
        "thumb": {
          "es": "Fallos",
          "en": "Errors"
        },
        "title": {
          "es": "Errores del primer despliegue",
          "en": "Initial deployment errors"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "metric": "2",
        "heading": {
          "en": "Deployment errors resolved",
          "es": "Errores de despliegue corregidos"
        },
        "text": {
          "en": "AWS rejected an SNS policy and an EventBridge rule. Both were corrected before the next test.",
          "es": "AWS rechazó una política de SNS y una regla de EventBridge. Se corrigieron antes de repetir la prueba."
        }
      },
      {
        "id": 5,
        "file": "03-funciones-lambda.png",
        "originalSize": [1305, 755],
        "focus": [0.351, 0.423],
        "region": [23.58, 37.29, 24.08, 10.12],
        "thumb": {
          "es": "Lambda",
          "en": "Lambda"
        },
        "title": {
          "es": "Procesamiento y lectura",
          "en": "Processing and reads"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "AWS Lambda",
          "en": "AWS Lambda"
        },
        "metric": "",
        "heading": {
          "en": "Two functions handle ingestion and queries",
          "es": "Dos funciones para procesar alertas y consultas"
        },
        "text": {
          "en": "One function processes findings and a separate function handles API queries.",
          "es": "Una función procesa las alertas y otra atiende las consultas de la API."
        }
      },
      {
        "id": 6,
        "file": "06-auditoria-cloudtrail.png",
        "originalSize": [1305, 755],
        "focus": [0.309, 0.588],
        "region": [20.4, 52.89, 23.24, 11.85],
        "thumb": {
          "es": "Auditoría",
          "en": "Audit"
        },
        "title": {
          "es": "Registro de actividad de la cuenta",
          "en": "Account activity log"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "AWS CloudTrail",
          "en": "AWS CloudTrail"
        },
        "metric": "",
        "heading": {
          "en": "CloudTrail records account activity",
          "es": "CloudTrail registra la actividad de la cuenta"
        },
        "text": {
          "en": "CloudTrail records account activity separately from synthetic findings.",
          "es": "CloudTrail registra la actividad de la cuenta por separado de las alertas de prueba."
        }
      },
      {
        "id": 2,
        "file": "05-hallazgos-en-dynamodb.png",
        "originalSize": [1305, 755],
        "focus": [0.62, 0.666],
        "region": [42.45, 57.4, 39.6, 15.1],
        "thumb": {
          "es": "DynamoDB",
          "en": "DynamoDB"
        },
        "title": {
          "es": "Registro de hallazgos",
          "en": "Stored findings"
        },
        "stage": {
          "en": "Verification",
          "es": "Verificación"
        },
        "source": {
          "es": "DynamoDB",
          "en": "DynamoDB"
        },
        "metric": "9",
        "heading": {
          "en": "Records returned by DynamoDB",
          "es": "Registros devueltos por DynamoDB"
        },
        "text": {
          "en": "The number of records returned by DynamoDB matched the number of alerts sent in the test.",
          "es": "La consulta de DynamoDB devolvió tantos registros como alertas se enviaron durante la prueba."
        }
      },
      {
        "id": 3,
        "file": "04-colas-sqs.png",
        "originalSize": [1305, 755],
        "focus": [0.75, 0.415],
        "region": [62.6, 31.3, 28.8, 20.5],
        "thumb": {
          "es": "Colas SQS",
          "en": "SQS queues"
        },
        "title": {
          "es": "Estado de las colas de Amazon SQS",
          "en": "Amazon SQS queue status"
        },
        "stage": {
          "en": "Verification",
          "es": "Verificación"
        },
        "source": {
          "es": "Amazon SQS",
          "en": "Amazon SQS"
        },
        "metric": "0",
        "heading": {
          "en": "Messages waiting in SQS",
          "es": "Mensajes pendientes en SQS"
        },
        "text": {
          "en": "At the time of capture, all three SQS queues showed zero available messages and zero in transit.",
          "es": "En el momento de la captura, las tres colas de SQS mostraban cero mensajes disponibles y cero en tránsito."
        }
      },
      {
        "id": 7,
        "file": "07-eliminado-y-comprobado.png",
        "originalSize": [1305, 755],
        "focus": [0.239, 0.419],
        "region": [2.51, 32.66, 42.47, 18.5],
        "thumb": {
          "es": "Retiro",
          "en": "Cleanup"
        },
        "title": {
          "es": "Retiro de infraestructura",
          "en": "Infrastructure cleanup"
        },
        "stage": {
          "en": "Cleanup",
          "es": "Limpieza"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "metric": "82",
        "heading": {
          "en": "Resources removed",
          "es": "Recursos eliminados"
        },
        "text": {
          "en": "Terraform removed the resources used for the synthetic findings test.",
          "es": "Terraform retiró los recursos de la prueba con alertas ficticias."
        }
      }
    ],
    "architecture": {
      "heading": {
        "es": "Alertas de seguridad desde la ingesta hasta la revisión",
        "en": "Security findings from ingestion to review"
      },
      "text": {
        "es": "Nueve alertas ficticias pasaron por SQS y Lambda hasta DynamoDB. Falta validar las fuentes reales y la lectura autenticada.",
        "en": "Nine synthetic findings entered SQS and reached DynamoDB through Lambda. The live event source and authenticated read path need separate validation."
      }
    }
  },
  "intelligent-finops": {
    "series": 6,
    "project": "Intelligent FinOps",
    "local": false,
    "run": "https://github.com/griffin-it-consulting/aws-intelligent-finops/actions/runs/51960448827",
    "pictures": [
      {
        "id": 1,
        "file": "01-despliegue-y-pruebas.png",
        "originalSize": [1305, 755],
        "focus": [0.205, 0.517],
        "region": [2, 48.8, 37.3, 6.3],
        "thumb": {
          "es": "Consulta",
          "en": "Query"
        },
        "title": {
          "es": "Conciliación de costos en AWS",
          "en": "AWS cost reconciliation"
        },
        "stage": {
          "en": "Results",
          "es": "Resultado"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "metric": "USD 146",
        "heading": {
          "en": "Athena and DynamoDB agree on the test cost",
          "es": "Athena y DynamoDB coinciden en el costo de prueba"
        },
        "text": {
          "en": "The query used synthetic data. The anomaly monitor could not be created, so validation is partial.",
          "es": "La consulta usó datos ficticios. La validación quedó incompleta porque no se pudo crear el monitor de anomalías."
        }
      },
      {
        "id": 3,
        "file": "03-buckets.png",
        "originalSize": [1305, 755],
        "focus": [0.42, 0.52],
        "region": [31.1, 42.78, 23.08, 18.5],
        "thumb": {
          "es": "Buckets",
          "en": "Buckets"
        },
        "title": {
          "es": "Almacenamiento en S3",
          "en": "S3 storage"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "Amazon S3",
          "en": "Amazon S3"
        },
        "metric": "",
        "heading": {
          "en": "Separate buckets for inputs and results",
          "es": "Buckets separados para datos y resultados"
        },
        "text": {
          "en": "Synthetic inputs and Athena results are stored separately.",
          "es": "Los datos ficticios y los resultados de Athena se guardan por separado."
        }
      },
      {
        "id": 4,
        "file": "05-cloudfront.png",
        "originalSize": [1305, 755],
        "focus": [0.47, 0.302],
        "region": [37.46, 27.75, 20.57, 4.91],
        "thumb": {
          "es": "CDN",
          "en": "CDN"
        },
        "title": {
          "es": "Distribución de CloudFront",
          "en": "CloudFront distribution"
        },
        "stage": {
          "en": "Deployment",
          "es": "Despliegue"
        },
        "source": {
          "es": "Amazon CloudFront",
          "en": "Amazon CloudFront"
        },
        "metric": "",
        "heading": {
          "en": "CloudFront served the test dashboard",
          "es": "CloudFront sirvió el panel de prueba"
        },
        "text": {
          "en": "The distribution was tested separately from the local cost estimator.",
          "es": "La distribución se probó por separado del estimador local de costos."
        }
      },
      {
        "id": 2,
        "file": "04-datos-dynamodb.png",
        "originalSize": [1305, 755],
        "focus": [0.74, 0.845],
        "region": [59.8, 78.7, 28, 13.4],
        "thumb": {
          "es": "DynamoDB",
          "en": "DynamoDB"
        },
        "title": {
          "es": "Importe guardado en DynamoDB",
          "en": "Amount stored in DynamoDB"
        },
        "stage": {
          "en": "Verification",
          "es": "Verificación"
        },
        "source": {
          "es": "DynamoDB",
          "en": "DynamoDB"
        },
        "metric": "USD 146",
        "heading": {
          "en": "Monthly test cost in DynamoDB",
          "es": "Costo mensual de prueba en DynamoDB"
        },
        "text": {
          "en": "The DynamoDB test record provides a monthly cost to compare with the Athena result.",
          "es": "La fila de prueba en DynamoDB permite contrastar el costo mensual con el resultado de Athena."
        }
      },
      {
        "id": 5,
        "file": "06-eliminado-y-comprobado.png",
        "originalSize": [1305, 755],
        "focus": [0.249, 0.406],
        "region": [2.51, 30.06, 41.81, 21.1],
        "thumb": {
          "es": "Retiro",
          "en": "Cleanup"
        },
        "title": {
          "es": "Eliminación de recursos",
          "en": "Resource cleanup"
        },
        "stage": {
          "en": "Cleanup",
          "es": "Limpieza"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "metric": "36",
        "heading": {
          "en": "Resources removed",
          "es": "Recursos eliminados"
        },
        "text": {
          "en": "Resources created for the partial FinOps tests were removed.",
          "es": "Se retiraron los recursos creados para las pruebas parciales de FinOps."
        }
      }
    ],
    "architecture": {
      "heading": {
        "es": "Análisis de costos de Terraform y componentes de AWS",
        "en": "Terraform cost analysis and AWS components"
      },
      "text": {
        "es": "El estimador local y las pruebas en AWS son independientes. Athena consultó datos ficticios, CloudFront sirvió contenido de S3 y la alarma de cola se configuró por separado.",
        "en": "The local estimator and cloud tests are independent. Athena queried synthetic data, CloudFront served private S3 content and the queue alarm was configured separately."
      }
    }
  },
  "ai-business-automation": {
    "series": 7,
    "project": "AI Business Automation",
    "local": true,
    "run": "https://github.com/griffin-it-consulting/aws-ai-business-automation/actions/runs/51962231628",
    "pictures": [
      {
        "id": 3,
        "file": "03-pruebas.png",
        "originalSize": [1280, 850],
        "focus": [0.117, 0.76],
        "region": [0.45, 72, 21, 10.8],
        "thumb": {
          "es": "Pruebas",
          "en": "Tests"
        },
        "title": {
          "es": "Validación del flujo de ventas",
          "en": "Sales workflow validation"
        },
        "stage": {
          "en": "Results",
          "es": "Resultado"
        },
        "source": {
          "es": "PowerShell",
          "en": "PowerShell"
        },
        "metric": "21/21",
        "heading": {
          "en": "Workflow tests passed",
          "es": "Pruebas del flujo superadas"
        },
        "text": {
          "en": "Local checks covered input validation, human approval and duplicate prevention. All sends were simulated.",
          "es": "Las pruebas locales verificaron los datos de entrada, la aprobación humana y el control de duplicados. Los envíos fueron simulados."
        }
      },
      {
        "id": 4,
        "file": "01-pausa-y-aprobacion.png",
        "originalSize": [1698, 1016],
        "focus": [0.47, 0.104],
        "region": [40.6, 8.8, 12.7, 3.2],
        "thumb": {
          "es": "Revisión",
          "en": "Review"
        },
        "title": {
          "es": "Pausa para revisión humana",
          "en": "Pause for human review"
        },
        "stage": {
          "en": "Verification",
          "es": "Verificación"
        },
        "source": {
          "es": "PowerShell",
          "en": "PowerShell"
        },
        "metric": "",
        "heading": {
          "en": "A reviewer approves the simulated send",
          "es": "Una persona revisa el envío simulado"
        },
        "text": {
          "en": "The local workflow waits for a second reviewer before simulating delivery.",
          "es": "El flujo local espera la revisión de otra persona antes de simular el envío."
        }
      },
      {
        "id": 1,
        "file": "02-consulta-repetida.png",
        "originalSize": [1280, 706],
        "focus": [0.476, 0.266],
        "region": [29, 19.1, 38, 15.6],
        "thumb": {
          "es": "Reintento",
          "en": "Retry"
        },
        "title": {
          "es": "Control de envíos duplicados",
          "en": "Duplicate delivery prevention"
        },
        "stage": {
          "en": "Verification",
          "es": "Verificación"
        },
        "source": {
          "es": "PowerShell",
          "en": "PowerShell"
        },
        "metric": "1",
        "heading": {
          "en": "Simulated send after two attempts",
          "es": "Envío simulado tras dos intentos"
        },
        "text": {
          "en": "Running the same inquiry a second time kept a single contact and avoided a duplicate delivery.",
          "es": "La segunda ejecución de la misma consulta mantuvo un único contacto y evitó duplicar el envío."
        }
      },
      {
        "id": 2,
        "file": "04-informe.png",
        "originalSize": [1280, 900],
        "focus": [0.402, 0.373],
        "region": [6.3, 30.2, 68, 16.2],
        "thumb": {
          "es": "Informe",
          "en": "Report"
        },
        "title": {
          "es": "Seguimiento de la propuesta",
          "en": "Proposal tracking"
        },
        "stage": {
          "en": "Verification",
          "es": "Verificación"
        },
        "source": {
          "es": "Informe local",
          "en": "Local report"
        },
        "metric": "1",
        "heading": {
          "en": "Proposal in follow-up",
          "es": "Propuesta en seguimiento"
        },
        "text": {
          "en": "The local report links one contact to one proposal, one simulated delivery and one follow-up.",
          "es": "El informe de la simulación vincula un contacto con una propuesta, un envío simulado y un seguimiento."
        }
      }
    ],
    "architecture": {
      "heading": {
        "es": "Aprobación de ventas y control de duplicados",
        "en": "Sales approvals and replay protection"
      },
      "text": {
        "es": "Las consultas ficticias pasan por SQLite, consentimiento y revisión independiente antes del envío simulado. El flujo de AWS es una propuesta.",
        "en": "Synthetic leads pass through SQLite, consent and an independent review before simulated delivery. The AWS callback flow is conceptual."
      }
    }
  }
};
