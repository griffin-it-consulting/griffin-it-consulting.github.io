window.griffinEvidence = {
  "secure-cloud-foundation": {
    "series": 1,
    "project": "Secure Cloud Foundation",
    "local": false,
    "run": "https://github.com/griffin-it-consulting/aws-secure-cloud-foundation/actions/runs/51960453831",
    "pictures": [
      {
        "file": "01-despliegue-y-controles.png",
        "previewFile": "01-cloudshell-controles.png",
        "originalSize": [1280, 511],
        "width": 1920,
        "height": 1024,
        "focus": [0.181, 0.338],
        "detailWidth": 630,
        "thumb": {
          "es": "Controles",
          "en": "Controls"
        },
        "title": {
          "es": "Protección del bucket de auditoría",
          "en": "Audit bucket protection"
        },
        "region": [2, 32.5, 32.2, 2.6],
        "source": {"es":"CloudShell · Vista editada","en":"CloudShell · Edited view"},
        "result": {"value":"4/4","es":"bloqueos de acceso público activos","en":"public access blocks enabled"},
        "es": "El bucket de auditoría de S3 usa una clave de AWS KMS para cifrar los registros.",
        "en": "The S3 audit bucket uses an AWS KMS key to encrypt its logs."
      },
      {
        "file": "05-registros-entregados.png",
        "originalSize": [1568, 626],
        "width": 1920,
        "height": 767,
        "focus": [0.113, 0.36],
        "detailWidth": 358,
        "thumb": {
          "es": "Registros",
          "en": "Logs"
        },
        "title": {
          "es": "Entrega de registros de CloudTrail",
          "en": "CloudTrail log delivery"
        },
        "region": [1.25, 29, 86.5, 13.2],
        "source": {"es":"AWS CloudShell","en":"AWS CloudShell"},
        "result": {"value":"S3","es":"destino de los registros","en":"log destination"},
        "es": "Las rutas y las fechas de los archivos permiten comprobar cuándo entregó CloudTrail los registros de auditoría.",
        "en": "The file paths and timestamps show when CloudTrail delivered the audit logs."
      },
      {
        "file": "10-eliminado.png",
        "originalSize": [1568, 626],
        "width": 1920,
        "height": 767,
        "focus": [0.13, 0.42],
        "detailWidth": 407,
        "thumb": {
          "es": "Retiro",
          "en": "Cleanup"
        },
        "title": {
          "es": "Retiro de la infraestructura",
          "en": "Infrastructure cleanup"
        },
        "region": [1.25, 29.4, 31, 27.1],
        "source": {"es":"Terraform","en":"Terraform"},
        "result": {"value":"42","es":"recursos eliminados","en":"resources removed"},
        "es": "Terraform retiró los recursos de la prueba. La clave de KMS quedó pendiente de eliminación.",
        "en": "Terraform removed the test resources. The KMS key was scheduled for deletion."
      },
      {
        "file": "02-red-vpc.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.415, 0.237],
        "detailWidth": 524,
        "region": [24.75, 21.1, 36.12, 5.2],
        "thumb": {
          "es": "VPC",
          "en": "VPC"
        },
        "title": {
          "es": "Red aislada",
          "en": "Isolated network"
        },
        "source": {
          "es": "Amazon VPC",
          "en": "Amazon VPC"
        },
        "result": {
          "value": "VPC",
          "es": "Red",
          "en": "Network"
        },
        "es": "La VPC separa los recursos de esta prueba en una región.",
        "en": "The VPC isolates the resources for this single-region test."
      },
      {
        "file": "03-subredes.png",
        "originalSize": [1568, 626],
        "width": 1920,
        "height": 767,
        "focus": [0.319, 0.475],
        "detailWidth": 923,
        "region": [1.84, 30.16, 54.85, 34.77],
        "thumb": {
          "es": "Subredes",
          "en": "Subredes"
        },
        "title": {
          "es": "Subredes",
          "en": "Subnets"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "result": {
          "value": "6",
          "es": "subredes en dos zonas",
          "en": "subnets in two zones"
        },
        "es": "Cada zona incluye una subred pública, una de aplicación y otra de datos.",
        "en": "Each zone has a public, application and data subnet."
      },
      {
        "file": "04-auditoria-cloudtrail.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.308, 0.588],
        "detailWidth": 450,
        "region": [20.4, 52.89, 23.24, 11.85],
        "thumb": {
          "es": "CloudTrail",
          "en": "CloudTrail"
        },
        "title": {
          "es": "Registro de actividad",
          "en": "Activity logging"
        },
        "source": {
          "es": "AWS CloudTrail",
          "en": "AWS CloudTrail"
        },
        "result": {
          "value": "Trail",
          "es": "auditoría de la cuenta",
          "en": "account audit"
        },
        "es": "CloudTrail registra eventos de gestión. La captura de S3 permite comprobar la entrega.",
        "en": "CloudTrail records management events. The S3 screenshot documents delivery."
      },
      {
        "file": "06-bucket-auditoria.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.306, 0.539],
        "detailWidth": 450,
        "region": [24.58, 51.16, 11.04, 5.49],
        "thumb": {
          "es": "S3",
          "en": "S3"
        },
        "title": {
          "es": "Bucket de auditoría",
          "en": "Audit bucket"
        },
        "source": {
          "es": "Amazon S3",
          "en": "Amazon S3"
        },
        "result": {
          "value": "S3",
          "es": "destino de los registros",
          "en": "log destination"
        },
        "es": "El bucket almacena los registros que entrega CloudTrail.",
        "en": "The bucket stores log files delivered by CloudTrail."
      },
      {
        "file": "07-acceso-publico-bloqueado.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.366, 0.598],
        "detailWidth": 450,
        "region": [27.09, 56.94, 16.72, 5.78],
        "thumb": {
          "es": "Acceso",
          "en": "Access"
        },
        "title": {
          "es": "Bloqueo de acceso público",
          "en": "Block Public Access"
        },
        "source": {
          "es": "Amazon S3",
          "en": "Amazon S3"
        },
        "result": {
          "value": "4/4",
          "es": "bloqueos activos",
          "en": "controls enabled"
        },
        "es": "La prueba verificó los cuatro ajustes de acceso público del bucket.",
        "en": "The test checked all four public access settings on the bucket."
      },
      {
        "file": "08-clave-cifrado.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.687, 0.264],
        "detailWidth": 450,
        "region": [64.21, 22.83, 10.2, 7.23],
        "thumb": {
          "es": "KMS",
          "en": "KMS"
        },
        "title": {
          "es": "Clave de cifrado",
          "en": "Encryption key"
        },
        "source": {
          "es": "AWS KMS",
          "en": "AWS KMS"
        },
        "result": {
          "value": "KMS",
          "es": "cifrado de auditoría",
          "en": "audit encryption"
        },
        "es": "La configuración de la clave complementa la comprobación de rotación en CloudShell.",
        "en": "The key configuration complements the rotation check in CloudShell."
      },
      {
        "file": "09-alarma.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.331, 0.28],
        "detailWidth": 460,
        "region": [19.73, 24.28, 31.27, 7.52],
        "thumb": {
          "es": "Alarma",
          "en": "Alarm"
        },
        "title": {
          "es": "Alarma de tráfico rechazado",
          "en": "Rejected traffic alarm"
        },
        "source": {
          "es": "Amazon CloudWatch",
          "en": "Amazon CloudWatch"
        },
        "result": {
          "value": "REJECT",
          "es": "sin datos suficientes",
          "en": "insufficient data"
        },
        "es": "La alarma se creó sin tráfico de prueba. Queda pendiente comprobar el cambio de estado.",
        "en": "The alarm was created without test traffic. Its state transition remains unverified."
      },
      {
        "file": "11-sin-buckets.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.634, 0.481],
        "detailWidth": 450,
        "region": [57.86, 44.51, 13.04, 7.23],
        "thumb": {
          "es": "Cierre",
          "en": "Final"
        },
        "title": {
          "es": "Revisión tras la eliminación",
          "en": "Post-cleanup check"
        },
        "source": {
          "es": "Amazon S3",
          "en": "Amazon S3"
        },
        "result": {
          "value": "0",
          "es": "buckets del proyecto",
          "en": "project buckets"
        },
        "es": "La comprobación final no encontró buckets de esta prueba.",
        "en": "The final check found no remaining buckets from this test."
      }
    ]
  },
  "devsecops-platform": {
    "series": 2,
    "project": "DevSecOps Platform",
    "local": false,
    "run": "https://github.com/griffin-it-consulting/aws-devsecops-platform/actions/runs/51960443926",
    "pictures": [
      {
        "file": "02-cortafuegos-bloquea.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.316, 0.373],
        "detailWidth": 786,
        "thumb": {
          "es": "Tráfico",
          "en": "Traffic"
        },
        "title": {
          "es": "Filtrado de solicitudes con AWS WAF",
          "en": "AWS WAF request filtering"
        },
        "region": [2.15, 32.8, 59, 6.4],
        "source": {"es":"AWS CloudShell","en":"AWS CloudShell"},
        "result": {"value":"403","es":"respuesta de AWS WAF al bloqueo","en":"AWS WAF block response"},
        "es": "La petición normal recibió HTTP 200. AWS WAF bloqueó la petición de prueba con una cabecera Host falsa.",
        "en": "The normal request returned HTTP 200. AWS WAF blocked the test request with a spoofed Host header."
      },
      {
        "file": "04-cortafuegos-waf.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.3, 0.46],
        "detailWidth": 370,
        "thumb": {
          "es": "ACL web",
          "en": "Web ACL"
        },
        "title": {
          "es": "Control de acceso web",
          "en": "Web access control"
        },
        "region": [17.3, 41.5, 19, 13.8],
        "source": {"es":"AWS WAF","en":"AWS WAF"},
        "result": {"value":"1","es":"lista de control de acceso web","en":"web access control list"},
        "es": "La consola muestra la lista de control de acceso del entorno de prueba. La captura de tráfico muestra el efecto de la regla.",
        "en": "The console lists the web ACL for the test environment. The traffic screenshot shows the rule in action."
      },
      {
        "file": "01-despliegue.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.22, 0.44],
        "detailWidth": 578,
        "thumb": {
          "es": "Despliegue",
          "en": "Deployment"
        },
        "title": {
          "es": "Comprobaciones del despliegue",
          "en": "Deployment checks"
        },
        "region": [2.15, 35.7, 42, 15.6],
        "source": {"es":"AWS CloudShell","en":"AWS CloudShell"},
        "result": {"value":"200","es":"respuesta HTTPS del servicio","en":"HTTPS response from the service"},
        "es": "El servicio aparece activo y el destino del balanceador está disponible. La solicitud desde CloudShell llegó al servicio.",
        "en": "The service is active and the load balancer target is healthy. The request from CloudShell reached the service."
      },
      {
        "file": "03-servicio-ecs.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.353, 0.675],
        "detailWidth": 561,
        "region": [24.58, 64.75, 38.96, 5.49],
        "thumb": {
          "es": "ECS",
          "en": "ECS"
        },
        "title": {
          "es": "Servicio de contenedores",
          "en": "Container service"
        },
        "source": {
          "es": "Amazon ECS",
          "en": "Amazon ECS"
        },
        "result": {
          "value": "ECS",
          "es": "servicio de prueba",
          "en": "test service"
        },
        "es": "El servicio ejecutó una tarea de Fargate durante la prueba manual.",
        "en": "The service ran one Fargate task during the manual test."
      },
      {
        "file": "05-balanceador.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.343, 0.412],
        "detailWidth": 578,
        "region": [20.9, 39.6, 40.3, 3.18],
        "thumb": {
          "es": "ALB",
          "en": "ALB"
        },
        "title": {
          "es": "Balanceador HTTPS",
          "en": "HTTPS load balancer"
        },
        "source": {
          "es": "Elastic Load Balancing",
          "en": "Elastic Load Balancing"
        },
        "result": {
          "value": "ALB",
          "es": "entrada HTTPS",
          "en": "HTTPS endpoint"
        },
        "es": "La lista también muestra el balanceador de la prueba de contenedores.",
        "en": "The list also includes the load balancer from the container test."
      },
      {
        "file": "06-imagen-en-ecr.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.365, 0.46],
        "detailWidth": 570,
        "region": [25.25, 40.18, 39.63, 11.56],
        "thumb": {
          "es": "ECR",
          "en": "ECR"
        },
        "title": {
          "es": "Imagen publicada",
          "en": "Published image"
        },
        "source": {
          "es": "Amazon ECR",
          "en": "Amazon ECR"
        },
        "result": {
          "value": "ECR",
          "es": "registro de imágenes",
          "en": "image registry"
        },
        "es": "La imagen se publicó durante la prueba manual. La entrega por OIDC sigue pendiente.",
        "en": "The image was published during manual testing. OIDC delivery remains untested."
      },
      {
        "file": "07-eliminado-y-comprobado.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.206, 0.374],
        "detailWidth": 578,
        "region": [2.51, 35.55, 40.3, 3.76],
        "thumb": {
          "es": "Retiro",
          "en": "Cleanup"
        },
        "title": {
          "es": "Retiro de infraestructura",
          "en": "Infrastructure cleanup"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "result": {
          "value": "43",
          "es": "recursos eliminados",
          "en": "resources removed"
        },
        "es": "Terraform eliminó los recursos del despliegue de prueba.",
        "en": "Terraform removed the test deployment resources."
      }
    ]
  },
  "container-platform": {
    "series": 3,
    "project": "Container Platform",
    "local": false,
    "run": "https://github.com/griffin-it-consulting/aws-container-platform/actions/runs/51960439846",
    "pictures": [
      {
        "file": "01-despliegue-y-pruebas.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.169, 0.572],
        "detailWidth": 416,
        "thumb": {
          "es": "Salud",
          "en": "Health"
        },
        "title": {
          "es": "Disponibilidad del servicio",
          "en": "Service availability"
        },
        "region": [2.1, 47.7, 43.5, 15.4],
        "source": {"es":"AWS CloudShell","en":"AWS CloudShell"},
        "result": {"value":"2/2","es":"destinos disponibles","en":"healthy targets"},
        "es": "Las rutas /health y /ready respondieron con HTTP 200. La ruta inexistente devolvió 404.",
        "en": "Both /health and /ready returned HTTP 200. A request for a missing path returned 404."
      },
      {
        "file": "03-tareas-saludables.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.773, 0.7],
        "detailWidth": 398,
        "thumb": {
          "es": "Tareas",
          "en": "Tasks"
        },
        "title": {
          "es": "Tareas en ejecución",
          "en": "Running tasks"
        },
        "region": [41.7, 65.1, 49.6, 13.6],
        "source": {"es":"Amazon ECS","en":"Amazon ECS"},
        "result": {"value":"2/2","es":"tareas en buen estado","en":"healthy tasks"},
        "es": "Las dos tareas de la aplicación estaban en ejecución y superaron los controles de estado de Amazon ECS.",
        "en": "Both application tasks were running and passed their Amazon ECS health checks."
      },
      {
        "file": "04-balanceador.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.398, 0.36],
        "detailWidth": 606,
        "thumb": {
          "es": "Balanceador",
          "en": "Balancer"
        },
        "title": {
          "es": "Entrada de tráfico al servicio",
          "en": "Service traffic entry point"
        },
        "region": [18.3, 32, 43.5, 9.4],
        "source": {"es":"Amazon EC2","en":"Amazon EC2"},
        "result": {"value":"ALB","es":"balanceador de aplicaciones activo","en":"active application load balancer"},
        "es": "La consola identifica el balanceador como público y muestra que está configurado para recibir tráfico de Internet.",
        "en": "The console identifies the load balancer as internet-facing and shows its active status."
      },
      {
        "file": "02-servicio-ecs.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.604, 0.341],
        "detailWidth": 450,
        "region": [53.68, 30.93, 14.55, 6.36],
        "thumb": {
          "es": "ECS",
          "en": "ECS"
        },
        "title": {
          "es": "Servicio en ejecución",
          "en": "Running service"
        },
        "source": {
          "es": "Amazon ECS",
          "en": "Amazon ECS"
        },
        "result": {
          "value": "2",
          "es": "tareas de Fargate",
          "en": "Fargate tasks"
        },
        "es": "El servicio mantuvo dos tareas durante la prueba HTTP.",
        "en": "The service maintained two tasks during the HTTP test."
      },
      {
        "file": "05-registro-ecr.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.298, 0.35],
        "detailWidth": 450,
        "region": [23.91, 29.19, 13.04, 11.56],
        "thumb": {
          "es": "ECR",
          "en": "ECR"
        },
        "title": {
          "es": "Registro de contenedores",
          "en": "Container registry"
        },
        "source": {
          "es": "Amazon ECR",
          "en": "Amazon ECR"
        },
        "result": {
          "value": "ECR",
          "es": "imagen de referencia",
          "en": "reference image"
        },
        "es": "La lista también incluye el repositorio de la prueba DevSecOps.",
        "en": "The list also includes the DevSecOps test repository."
      },
      {
        "file": "06-eliminado-y-comprobado.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.253, 0.361],
        "detailWidth": 687,
        "region": [2.51, 32.95, 48.66, 6.36],
        "thumb": {
          "es": "Retiro",
          "en": "Cleanup"
        },
        "title": {
          "es": "Eliminación y comprobación final",
          "en": "Cleanup and verification"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "result": {
          "value": "50",
          "es": "recursos eliminados",
          "en": "resources removed"
        },
        "es": "Terraform retiró la infraestructura tras comprobar el servicio.",
        "en": "Terraform removed the infrastructure after service validation."
      }
    ]
  },
  "serverless-saas-platform": {
    "series": 4,
    "project": "Serverless SaaS",
    "local": true,
    "run": "https://github.com/griffin-it-consulting/aws-serverless-saas-platform/actions/runs/51962236080",
    "pictures": [
      {
        "file": "01-tareas-repetidas-y-validacion.png",
        "originalSize": [1280, 610],
        "width": 1920,
        "height": 915,
        "focus": [0.17, 0.35],
        "detailWidth": 440,
        "thumb": {
          "es": "Simulador",
          "en": "Simulator"
        },
        "title": {
          "es": "Reintentos y aislamiento entre clientes",
          "en": "Retries and tenant isolation"
        },
        "region": [0.55, 26.2, 35, 17.6],
        "source": {"es":"PowerShell","en":"PowerShell"},
        "result": {"value":"1","es":"reintento duplicado detectado","en":"duplicate retry detected"},
        "es": "El simulador también rechazó una tarea de otro cliente y otra de un cliente inactivo.",
        "en": "The simulator also rejected a job belonging to a different tenant and a job from an inactive tenant."
      },
      {
        "file": "02-pruebas.png",
        "originalSize": [1280, 610],
        "width": 1920,
        "height": 915,
        "focus": [0.12, 0.68],
        "detailWidth": 345,
        "thumb": {
          "es": "Pruebas",
          "en": "Tests"
        },
        "title": {
          "es": "Pruebas de contratos y reintentos",
          "en": "Contract and retry tests"
        },
        "region": [0.45, 61.2, 21.3, 14.8],
        "source": {"es":"PowerShell","en":"PowerShell"},
        "result": {"value":"11/11","es":"pruebas superadas","en":"tests passed"},
        "es": "La ejecución local comprobó los contratos, los reintentos y el aislamiento entre clientes.",
        "en": "The local run checked contracts, retries and tenant isolation."
      }
    ]
  },
  "cloud-security-platform": {
    "series": 5,
    "project": "Cloud Security Platform",
    "local": false,
    "run": "https://github.com/griffin-it-consulting/aws-cloud-security-platform/actions/runs/51960435189",
    "pictures": [
      {
        "file": "01-despliegue-y-pruebas.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.249, 0.487],
        "detailWidth": 610,
        "thumb": {
          "es": "Alertas",
          "en": "Alerts"
        },
        "title": {
          "es": "Recepción de alertas de seguridad",
          "en": "Security alert ingestion"
        },
        "region": [2.15, 42, 45.7, 8.7],
        "source": {"es":"AWS CloudShell","en":"AWS CloudShell"},
        "result": {"value":"9/9","es":"alertas guardadas en DynamoDB","en":"alerts stored in DynamoDB"},
        "es": "EventBridge reconoció el evento de prueba y la cola de errores quedó vacía.",
        "en": "EventBridge matched the test event and the dead-letter queue was empty."
      },
      {
        "file": "05-hallazgos-en-dynamodb.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.62, 0.666],
        "detailWidth": 504,
        "thumb": {
          "es": "DynamoDB",
          "en": "DynamoDB"
        },
        "title": {
          "es": "Registro de hallazgos",
          "en": "Stored findings"
        },
        "region": [42.45, 57.4, 39.6, 15.1],
        "source": {"es":"DynamoDB","en":"DynamoDB"},
        "result": {"value":"9","es":"registros devueltos","en":"records returned"},
        "es": "La consulta de DynamoDB devolvió tantos registros como alertas se enviaron durante la prueba.",
        "en": "The number of records returned by DynamoDB matched the number of alerts sent in the test."
      },
      {
        "file": "04-colas-sqs.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.75, 0.415],
        "detailWidth": 370,
        "thumb": {
          "es": "Colas SQS",
          "en": "SQS queues"
        },
        "title": {
          "es": "Estado de las colas de Amazon SQS",
          "en": "Amazon SQS queue status"
        },
        "region": [62.6, 31.3, 28.8, 20.5],
        "source": {"es":"Amazon SQS","en":"Amazon SQS"},
        "result": {"value":"0","es":"mensajes pendientes","en":"pending messages"},
        "es": "En el momento de la captura, las tres colas de SQS mostraban cero mensajes disponibles y cero en tránsito.",
        "en": "At the time of capture, all three SQS queues showed zero available messages and zero in transit."
      },
      {
        "file": "00-fallos-encontrados.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.172, 0.331],
        "detailWidth": 677,
        "region": [2.51, 27.17, 47.83, 11.85],
        "thumb": {
          "es": "Fallos",
          "en": "Errors"
        },
        "title": {
          "es": "Errores del primer despliegue",
          "en": "Initial deployment errors"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "result": {
          "value": "2",
          "es": "errores corregidos",
          "en": "issues resolved"
        },
        "es": "AWS rechazó una política de SNS y una regla de EventBridge. Se corrigieron antes de repetir la prueba.",
        "en": "AWS rejected an SNS policy and an EventBridge rule. Both were corrected before the next test."
      },
      {
        "file": "03-funciones-lambda.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.351, 0.423],
        "detailWidth": 450,
        "region": [23.58, 37.29, 24.08, 10.12],
        "thumb": {
          "es": "Lambda",
          "en": "Lambda"
        },
        "title": {
          "es": "Procesamiento y lectura",
          "en": "Processing and reads"
        },
        "source": {
          "es": "AWS Lambda",
          "en": "AWS Lambda"
        },
        "result": {
          "value": "AWS",
          "es": "funciones Lambda",
          "en": "Lambda functions"
        },
        "es": "Una función procesa las alertas y otra atiende las consultas de la API.",
        "en": "One function processes findings and a separate function handles API queries."
      },
      {
        "file": "06-auditoria-cloudtrail.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.309, 0.588],
        "detailWidth": 450,
        "region": [20.4, 52.89, 23.24, 11.85],
        "thumb": {
          "es": "Auditoría",
          "en": "Audit"
        },
        "title": {
          "es": "Registro de actividad de la cuenta",
          "en": "Account activity log"
        },
        "source": {
          "es": "AWS CloudTrail",
          "en": "AWS CloudTrail"
        },
        "result": {
          "value": "Trail",
          "es": "auditoría de AWS",
          "en": "AWS audit"
        },
        "es": "CloudTrail registra la actividad de la cuenta por separado de las alertas de prueba.",
        "en": "CloudTrail records account activity separately from synthetic findings."
      },
      {
        "file": "07-eliminado-y-comprobado.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.239, 0.419],
        "detailWidth": 607,
        "region": [2.51, 32.66, 42.47, 18.5],
        "thumb": {
          "es": "Retiro",
          "en": "Cleanup"
        },
        "title": {
          "es": "Retiro de infraestructura",
          "en": "Infrastructure cleanup"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "result": {
          "value": "82",
          "es": "recursos eliminados",
          "en": "resources removed"
        },
        "es": "Terraform retiró los recursos de la prueba con alertas ficticias.",
        "en": "Terraform removed the resources used for the synthetic findings test."
      }
    ]
  },
  "intelligent-finops": {
    "series": 6,
    "project": "Intelligent FinOps",
    "local": false,
    "run": "https://github.com/griffin-it-consulting/aws-intelligent-finops/actions/runs/51960448827",
    "pictures": [
      {
        "file": "01-despliegue-y-pruebas.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.205, 0.517],
        "detailWidth": 501,
        "thumb": {
          "es": "Consulta",
          "en": "Query"
        },
        "title": {
          "es": "Conciliación de costos en AWS",
          "en": "AWS cost reconciliation"
        },
        "region": [2, 48.8, 37.3, 6.3],
        "source": {"es":"AWS CloudShell","en":"AWS CloudShell"},
        "result": {"value":"USD 146","es":"costo de prueba conciliado","en":"reconciled test cost"},
        "es": "Athena y DynamoDB devolvieron el mismo importe. La prueba fue parcial porque no se pudo crear el monitor de anomalías.",
        "en": "Athena and DynamoDB returned the same amount. The test was partial because the anomaly monitor could not be created."
      },
      {
        "file": "04-datos-dynamodb.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.74, 0.845],
        "detailWidth": 407,
        "thumb": {
          "es": "DynamoDB",
          "en": "DynamoDB"
        },
        "title": {
          "es": "Importe guardado en DynamoDB",
          "en": "Amount stored in DynamoDB"
        },
        "region": [59.8, 78.7, 28, 13.4],
        "source": {"es":"DynamoDB","en":"DynamoDB"},
        "result": {"value":"USD 146","es":"costo mensual registrado","en":"recorded monthly cost"},
        "es": "La fila de prueba en DynamoDB permite contrastar el costo mensual con el resultado de Athena.",
        "en": "The DynamoDB test record provides a monthly cost to compare with the Athena result."
      },
      {
        "file": "03-buckets.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.42, 0.52],
        "detailWidth": 450,
        "region": [31.1, 42.78, 23.08, 18.5],
        "thumb": {
          "es": "Buckets",
          "en": "Buckets"
        },
        "title": {
          "es": "Almacenamiento en S3",
          "en": "S3 storage"
        },
        "source": {
          "es": "Amazon S3",
          "en": "Amazon S3"
        },
        "result": {
          "value": "S3",
          "es": "datos y resultados",
          "en": "data and results"
        },
        "es": "Los datos ficticios y los resultados de Athena se guardan por separado.",
        "en": "Synthetic inputs and Athena results are stored separately."
      },
      {
        "file": "05-cloudfront.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.47, 0.302],
        "detailWidth": 450,
        "region": [37.46, 27.75, 20.57, 4.91],
        "thumb": {
          "es": "CDN",
          "en": "CDN"
        },
        "title": {
          "es": "Distribución de CloudFront",
          "en": "CloudFront distribution"
        },
        "source": {
          "es": "Amazon CloudFront",
          "en": "Amazon CloudFront"
        },
        "result": {
          "value": "CDN",
          "es": "panel de prueba",
          "en": "test dashboard"
        },
        "es": "La distribución se probó por separado del estimador local de costos.",
        "en": "The distribution was tested separately from the local cost estimator."
      },
      {
        "file": "06-eliminado-y-comprobado.png",
        "originalSize": [1305, 755],
        "width": 1920,
        "height": 1111,
        "focus": [0.249, 0.406],
        "detailWidth": 598,
        "region": [2.51, 30.06, 41.81, 21.1],
        "thumb": {
          "es": "Retiro",
          "en": "Cleanup"
        },
        "title": {
          "es": "Eliminación de recursos",
          "en": "Resource cleanup"
        },
        "source": {
          "es": "AWS CloudShell",
          "en": "AWS CloudShell"
        },
        "result": {
          "value": "36",
          "es": "recursos eliminados",
          "en": "resources removed"
        },
        "es": "Se retiraron los recursos creados para las pruebas parciales de FinOps.",
        "en": "Resources created for the partial FinOps tests were removed."
      }
    ]
  },
  "ai-business-automation": {
    "series": 7,
    "project": "AI Business Automation",
    "local": true,
    "run": "https://github.com/griffin-it-consulting/aws-ai-business-automation/actions/runs/51962231628",
    "pictures": [
      {
        "file": "02-consulta-repetida.png",
        "originalSize": [1280, 706],
        "width": 1920,
        "height": 1059,
        "focus": [0.476, 0.266],
        "detailWidth": 486,
        "thumb": {
          "es": "Reintento",
          "en": "Retry"
        },
        "title": {
          "es": "Control de envíos duplicados",
          "en": "Duplicate delivery prevention"
        },
        "region": [29, 19.1, 38, 15.6],
        "source": {"es":"PowerShell","en":"PowerShell"},
        "result": {"value":"1","es":"envío simulado tras dos intentos","en":"simulated delivery after two attempts"},
        "es": "La segunda ejecución de la misma consulta mantuvo un único contacto y evitó duplicar el envío.",
        "en": "Running the same inquiry a second time kept a single contact and avoided a duplicate delivery."
      },
      {
        "file": "04-informe.png",
        "originalSize": [1280, 900],
        "width": 1920,
        "height": 1350,
        "focus": [0.402, 0.373],
        "detailWidth": 890,
        "thumb": {
          "es": "Informe",
          "en": "Report"
        },
        "title": {
          "es": "Seguimiento de la propuesta",
          "en": "Proposal tracking"
        },
        "region": [6.3, 30.2, 68, 16.2],
        "source": {"es":"Informe local","en":"Local report"},
        "result": {"value":"1","es":"propuesta en seguimiento","en":"proposal tracked"},
        "es": "El informe de la simulación vincula un contacto con una propuesta, un envío simulado y un seguimiento.",
        "en": "The local report links one contact to one proposal, one simulated delivery and one follow-up."
      },
      {
        "file": "03-pruebas.png",
        "originalSize": [1280, 850],
        "width": 1920,
        "height": 1275,
        "focus": [0.117, 0.76],
        "detailWidth": 309,
        "thumb": {
          "es": "Pruebas",
          "en": "Tests"
        },
        "title": {
          "es": "Validación del flujo de ventas",
          "en": "Sales workflow validation"
        },
        "region": [0.45, 72, 21, 10.8],
        "source": {"es":"PowerShell","en":"PowerShell"},
        "result": {"value":"21/21","es":"pruebas superadas","en":"tests passed"},
        "es": "La ejecución local comprobó la validación de datos, la aprobación y el control de envíos duplicados.",
        "en": "The local run checked input validation, approval and duplicate delivery prevention."
      },
      {
        "file": "01-pausa-y-aprobacion.png",
        "originalSize": [1698, 1016],
        "width": 1920,
        "height": 1149,
        "focus": [0.47, 0.104],
        "detailWidth": 598,
        "region": [40.6, 8.8, 12.7, 3.2],
        "thumb": {
          "es": "Revisión",
          "en": "Review"
        },
        "title": {
          "es": "Pausa para revisión humana",
          "en": "Pause for human review"
        },
        "source": {
          "es": "PowerShell",
          "en": "PowerShell"
        },
        "result": {
          "value": "1",
          "es": "aprobación simulada",
          "en": "simulated approval"
        },
        "es": "El flujo local espera la revisión de otra persona antes de simular el envío.",
        "en": "The local workflow waits for a second reviewer before simulating delivery."
      }
    ]
  }
};
