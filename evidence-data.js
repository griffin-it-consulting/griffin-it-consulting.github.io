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
        "region": [1.25, 35, 29, 6.6],
        "source": {"es":"AWS CloudShell","en":"AWS CloudShell"},
        "result": {"value":"4/4","es":"bloqueos de acceso público activos","en":"public access blocks enabled"},
        "es": "El bucket de auditoría de S3 usa una clave de AWS KMS para cifrar los registros.",
        "en": "The S3 audit bucket uses an AWS KMS key to encrypt its logs."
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
        "region": [1.25, 29, 86.5, 13.2],
        "source": {"es":"AWS CloudShell","en":"AWS CloudShell"},
        "result": {"value":"S3","es":"destino de los registros","en":"log destination"},
        "es": "Las rutas y las fechas de los archivos permiten comprobar cuándo entregó CloudTrail los registros de auditoría.",
        "en": "The file paths and timestamps show when CloudTrail delivered the audit logs."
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
        "region": [1.25, 29.4, 31, 27.1],
        "source": {"es":"Terraform","en":"Terraform"},
        "result": {"value":"42","es":"recursos eliminados","en":"resources removed"},
        "es": "Terraform retiró los recursos de la prueba. La clave de KMS quedó pendiente de eliminación.",
        "en": "Terraform removed the test resources. The KMS key was scheduled for deletion."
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
        "region": [2.15, 32.8, 59, 6.4],
        "source": {"es":"AWS CloudShell","en":"AWS CloudShell"},
        "result": {"value":"403","es":"respuesta de AWS WAF al bloqueo","en":"AWS WAF block response"},
        "es": "La petición normal recibió HTTP 200. AWS WAF bloqueó la petición de prueba con una cabecera Host falsa.",
        "en": "The normal request returned HTTP 200. AWS WAF blocked the test request with a spoofed Host header."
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
        "region": [17.3, 41.5, 19, 13.8],
        "source": {"es":"AWS WAF","en":"AWS WAF"},
        "result": {"value":"1","es":"lista de control de acceso web","en":"web access control list"},
        "es": "La consola muestra la lista de control de acceso del entorno de prueba. La captura de tráfico muestra el efecto de la regla.",
        "en": "The console lists the web ACL for the test environment. The traffic screenshot shows the rule in action."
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
        "region": [2.15, 35.7, 42, 15.6],
        "source": {"es":"AWS CloudShell","en":"AWS CloudShell"},
        "result": {"value":"200","es":"respuesta HTTPS del servicio","en":"HTTPS response from the service"},
        "es": "El servicio aparece activo y el destino del balanceador está disponible. La solicitud desde CloudShell llegó al servicio.",
        "en": "The service is active and the load balancer target is healthy. The request from CloudShell reached the service."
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
        "region": [2.1, 47.7, 43.5, 15.4],
        "source": {"es":"AWS CloudShell","en":"AWS CloudShell"},
        "result": {"value":"2/2","es":"destinos disponibles","en":"healthy targets"},
        "es": "Las rutas /health y /ready respondieron con HTTP 200. La ruta inexistente devolvió 404.",
        "en": "Both /health and /ready returned HTTP 200. A request for a missing path returned 404."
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
        "region": [41.7, 65.1, 49.6, 13.6],
        "source": {"es":"Amazon ECS","en":"Amazon ECS"},
        "result": {"value":"2/2","es":"tareas en buen estado","en":"healthy tasks"},
        "es": "Las dos tareas de la aplicación estaban en ejecución y superaron los controles de estado de Amazon ECS.",
        "en": "Both application tasks were running and passed their Amazon ECS health checks."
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
        "region": [18.3, 32, 43.5, 9.4],
        "source": {"es":"Amazon EC2","en":"Amazon EC2"},
        "result": {"value":"ALB","es":"balanceador de aplicaciones activo","en":"active application load balancer"},
        "es": "La consola identifica el balanceador como público y muestra que está configurado para recibir tráfico de Internet.",
        "en": "The console identifies the load balancer as internet-facing and shows its active status."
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
        "region": [0.55, 26.2, 35, 17.6],
        "source": {"es":"PowerShell","en":"PowerShell"},
        "result": {"value":"1","es":"reintento duplicado detectado","en":"duplicate retry detected"},
        "es": "El simulador también rechazó una tarea de otro cliente y otra de un cliente inactivo.",
        "en": "The simulator also rejected a job belonging to a different tenant and a job from an inactive tenant."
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
        "region": [2.15, 42, 45.7, 8.7],
        "source": {"es":"AWS CloudShell","en":"AWS CloudShell"},
        "result": {"value":"9/9","es":"alertas guardadas en DynamoDB","en":"alerts stored in DynamoDB"},
        "es": "EventBridge reconoció el evento de prueba y la cola de errores quedó vacía.",
        "en": "EventBridge matched the test event and the dead-letter queue was empty."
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
        "region": [42.45, 57.4, 39.6, 15.1],
        "source": {"es":"DynamoDB","en":"DynamoDB"},
        "result": {"value":"9","es":"registros devueltos","en":"records returned"},
        "es": "La consulta de DynamoDB devolvió tantos registros como alertas se enviaron durante la prueba.",
        "en": "The number of records returned by DynamoDB matched the number of alerts sent in the test."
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
        "region": [62.6, 31.3, 28.8, 20.5],
        "source": {"es":"Amazon SQS","en":"Amazon SQS"},
        "result": {"value":"0","es":"mensajes pendientes","en":"pending messages"},
        "es": "En el momento de la captura, las tres colas de SQS mostraban cero mensajes disponibles y cero en tránsito.",
        "en": "At the time of capture, all three SQS queues showed zero available messages and zero in transit."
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
        "region": [2, 48.8, 37.3, 6.3],
        "source": {"es":"AWS CloudShell","en":"AWS CloudShell"},
        "result": {"value":"USD 146","es":"costo de prueba conciliado","en":"reconciled test cost"},
        "es": "Athena y DynamoDB devolvieron el mismo importe. La prueba fue parcial porque no se pudo crear el monitor de anomalías.",
        "en": "Athena and DynamoDB returned the same amount. The test was partial because the anomaly monitor could not be created."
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
        "region": [31.2, 36.5, 49.5, 18.6],
        "source": {"es":"FinOps","en":"FinOps"},
        "result": {"value":"USD 68","es":"ahorro mensual estimado","en":"estimated monthly savings"},
        "es": "El panel calcula el ahorro potencial sobre un costo mensual simulado de USD 146.",
        "en": "The dashboard estimates potential savings against a simulated monthly cost of USD 146."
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
        "region": [59.8, 78.7, 28, 13.4],
        "source": {"es":"DynamoDB","en":"DynamoDB"},
        "result": {"value":"USD 146","es":"costo mensual registrado","en":"recorded monthly cost"},
        "es": "La fila de prueba en DynamoDB permite contrastar el costo mensual con el resultado de Athena.",
        "en": "The DynamoDB test record provides a monthly cost to compare with the Athena result."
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
        "region": [29, 19.1, 38, 15.6],
        "source": {"es":"PowerShell","en":"PowerShell"},
        "result": {"value":"1","es":"envío simulado tras dos intentos","en":"simulated delivery after two attempts"},
        "es": "La segunda ejecución de la misma consulta mantuvo un único contacto y evitó duplicar el envío.",
        "en": "Running the same inquiry a second time kept a single contact and avoided a duplicate delivery."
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
        "region": [6.3, 30.2, 68, 16.2],
        "source": {"es":"Informe local","en":"Local report"},
        "result": {"value":"1","es":"propuesta en seguimiento","en":"proposal tracked"},
        "es": "El informe de la simulación vincula un contacto con una propuesta, un envío simulado y un seguimiento.",
        "en": "The local report links one contact to one proposal, one simulated delivery and one follow-up."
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
        "region": [0.45, 72, 21, 10.8],
        "source": {"es":"PowerShell","en":"PowerShell"},
        "result": {"value":"21/21","es":"pruebas superadas","en":"tests passed"},
        "es": "La ejecución local comprobó la validación de datos, la aprobación y el control de envíos duplicados.",
        "en": "The local run checked input validation, approval and duplicate delivery prevention."
      }
    ]
  }
};
