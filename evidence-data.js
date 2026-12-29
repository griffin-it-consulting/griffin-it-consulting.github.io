window.griffinEvidence = {
  "secure-cloud-foundation": {
    "series": 1,
    "project": "Secure Cloud Foundation",
    "local": false,
    "run": "https://github.com/griffin-it-consulting/aws-secure-cloud-foundation/actions/runs/51960453831",
    "pictures": [
      {
        "file": "01-despliegue-y-controles.png",
        "width": 1280,
        "height": 511,
        "focus": [0.149, 0.4],
        "detailWidth": 397,
        "thumb": {
          "es": "Controles",
          "en": "Controls"
        },
        "title": {
          "es": "Protección del bucket de auditoría",
          "en": "Audit bucket protection"
        },
        "es": "S3 muestra los cuatro bloqueos de acceso público activos y el cifrado con AWS KMS.",
        "en": "S3 shows all four public access blocks enabled and encryption with AWS KMS."
      },
      {
        "file": "05-registros-entregados.png",
        "width": 1568,
        "height": 626,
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
        "es": "El listado de S3 muestra los archivos de auditoría y sus fechas de entrega.",
        "en": "The S3 listing shows the audit files and their delivery timestamps."
      },
      {
        "file": "10-eliminado.png",
        "width": 1568,
        "height": 626,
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
        "es": "Terraform eliminó 42 recursos. La clave de KMS quedó pendiente de eliminación.",
        "en": "Terraform removed 42 resources. The KMS key was scheduled for deletion."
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
        "width": 1305,
        "height": 755,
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
        "es": "La petición normal recibió HTTP 200. WAF bloqueó la petición con una cabecera Host falsa y devolvió HTTP 403.",
        "en": "The normal request returned HTTP 200. WAF blocked the request with a spoofed Host header and returned HTTP 403."
      },
      {
        "file": "04-cortafuegos-waf.png",
        "width": 1305,
        "height": 755,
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
        "es": "La consola de AWS WAF muestra la lista de control de acceso web del entorno de prueba.",
        "en": "The AWS WAF console lists the web access control list for the test environment."
      },
      {
        "file": "01-despliegue.png",
        "width": 1305,
        "height": 755,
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
        "es": "El servicio figura como activo, el destino está disponible y la consulta HTTPS desde CloudShell devolvió 200.",
        "en": "The service was active, the target was healthy and the HTTPS request from CloudShell returned 200."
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
        "width": 1305,
        "height": 755,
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
        "es": "Los dos destinos de Fargate estaban disponibles. Las rutas /health y /ready respondieron con HTTP 200.",
        "en": "Both Fargate targets were healthy. The /health and /ready endpoints returned HTTP 200."
      },
      {
        "file": "03-tareas-saludables.png",
        "width": 1305,
        "height": 755,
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
        "es": "Amazon ECS muestra dos tareas en ejecución y ambas superaron los controles de estado.",
        "en": "The Amazon ECS task list shows both application tasks running."
      },
      {
        "file": "04-balanceador.png",
        "width": 1305,
        "height": 755,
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
        "es": "El balanceador de aplicaciones aparece activo y configurado para recibir tráfico de Internet.",
        "en": "The application load balancer is active and configured to receive internet traffic."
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
        "width": 1280,
        "height": 610,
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
        "es": "El simulador detectó el reintento duplicado y rechazó la tarea de otro cliente y la del cliente inactivo.",
        "en": "The simulator flagged the retry as a duplicate and rejected jobs for a different tenant and an inactive tenant."
      },
      {
        "file": "02-pruebas.png",
        "width": 1280,
        "height": 610,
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
        "es": "Las 11 pruebas de esta ejecución local finalizaron sin errores.",
        "en": "All 11 tests in this local run passed."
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
        "width": 1305,
        "height": 755,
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
        "es": "Las nueve alertas de prueba llegaron a DynamoDB. La cola de errores quedó vacía.",
        "en": "All nine test alerts reached DynamoDB. The dead-letter queue remained empty."
      },
      {
        "file": "05-hallazgos-en-dynamodb.png",
        "width": 1305,
        "height": 755,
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
        "es": "La consulta a la tabla de DynamoDB devolvió los nueve registros del ejercicio.",
        "en": "The DynamoDB query returned all nine records from the test."
      },
      {
        "file": "04-colas-sqs.png",
        "width": 1305,
        "height": 755,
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
        "es": "Las tres colas muestran cero mensajes disponibles y cero en tránsito en el momento de la captura.",
        "en": "All three queues showed zero available messages and zero in transit at the time of capture."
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
        "width": 1305,
        "height": 755,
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
        "es": "Athena y DynamoDB coincidieron en USD 146 en la prueba. El monitor de anomalías no se pudo crear.",
        "en": "Athena and DynamoDB both reported USD 146 in the test. The anomaly monitor could not be created."
      },
      {
        "file": "02-panel-en-cloudfront.png",
        "width": 1305,
        "height": 755,
        "focus": [0.558, 0.45],
        "detailWidth": 638,
        "thumb": {
          "es": "Panel",
          "en": "Dashboard"
        },
        "title": {
          "es": "Proyección mensual de costos",
          "en": "Monthly cost forecast"
        },
        "es": "El panel contrasta USD 146 de costo mensual con USD 68 de ahorro potencial en el escenario simulado.",
        "en": "The dashboard compares a monthly cost of USD 146 with potential savings of USD 68 in the simulated scenario."
      },
      {
        "file": "04-datos-dynamodb.png",
        "width": 1305,
        "height": 755,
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
        "es": "La fila de prueba registra USD 146 como costo mensual para comparar con el resultado de Athena.",
        "en": "The test row records USD 146 in monthly costs for comparison with the Athena result."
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
        "width": 1280,
        "height": 706,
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
        "es": "Al procesar dos veces la misma consulta se mantuvieron un contacto y un solo envío simulado.",
        "en": "Processing the same inquiry twice left one contact and one simulated delivery."
      },
      {
        "file": "04-informe.png",
        "width": 1280,
        "height": 900,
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
        "es": "El informe local muestra un contacto, una propuesta, un envío simulado y un seguimiento.",
        "en": "The local report shows one contact, one proposal, one simulated delivery and one follow-up."
      },
      {
        "file": "03-pruebas.png",
        "width": 1280,
        "height": 850,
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
        "es": "Las 21 pruebas de esta ejecución local finalizaron sin errores.",
        "en": "All 21 tests in this local run passed."
      }
    ]
  }
};
