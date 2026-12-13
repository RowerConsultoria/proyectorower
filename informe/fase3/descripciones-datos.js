/* Descripciones de cargo — Fase 3 (Grupo Kenex · UCAB Consultores)
   Fuente única de la sección «Fase 3 · punto 4» del aplicativo (informe/fase3/descripciones-cargo.html).
   Se edita a mano. Cada descripción sigue el «Esquema_Descripcion_de_Cargo» (v0.3) sobre el Catálogo
   optimizado V6 (67 cargos en informe/fase3/reclasificacion-datos.js) y la estructura patrón vigente:
   encabezado, secciones I a V y pie. Lo automático no se guarda aquí: el diagrama de posición sale de
   reporta_a y supervisa_a, y la cláusula final, el texto de la Sección V y el pie los pone la página.
   Reglas: sin nombres de personas; «Kenex» con una sola «n»; tono formal; la formalización como
   habilitación. `familias` es el índice de las familias del catálogo V6 con sus cargos (sin ocupantes). */
window.DESCRIPCIONES_CARGO = {
  "meta": {
    "version": "Catálogo V6 + 24 To-Be (91 cargos) · 12-dic-2026",
    "lista": "Catálogo optimizado V6 (67 cargos) + 24 cargos incorporados de la Estructura Organizativa To-Be (91 cargos en total), sobre la escalera de la estructura patrón de cargos",
    "niveles_cargo": [
      {
        "nombre": "Dirección y gerencia",
        "escalones": [
          "Director(a)",
          "Gerente",
          "Gerente de unidad de negocio"
        ]
      },
      {
        "nombre": "Coordinación y supervisión",
        "escalones": [
          "Coordinador(a) II",
          "Coordinador(a) I",
          "Supervisor(a)"
        ]
      },
      {
        "nombre": "Analistas y especialistas",
        "escalones": [
          "Especialista",
          "Analista I",
          "Analista II"
        ]
      },
      {
        "nombre": "Apoyo y operación",
        "escalones": [
          "Apoyo / Asistencial"
        ]
      }
    ],
    "escalones": {
      "Director(a)": "Dirección y gerencia",
      "Gerente": "Dirección y gerencia",
      "Gerente de unidad de negocio": "Dirección y gerencia",
      "Coordinador(a)": "Coordinación y supervisión",
      "Coordinador(a) I": "Coordinación y supervisión",
      "Coordinador(a) II": "Coordinación y supervisión",
      "Supervisor(a)": "Coordinación y supervisión",
      "Especialista": "Analistas y especialistas",
      "Analista I": "Analistas y especialistas",
      "Analista II": "Analistas y especialistas",
      "Apoyo / Asistencial": "Apoyo y operación"
    },
    "genericas": [
      {
        "nombre": "Orientación al Cliente y al Servicio",
        "definicion": "Capacidad de identificar y responder a las necesidades de los clientes internos y externos, garantizando una experiencia de calidad, oportuna y coherente con la marca, en cualquier punto de contacto físico o digital.",
        "por_nivel": {
          "Dirección y gerencia": "Define la estrategia de experiencia del cliente para su país o canal, integrando indicadores de satisfacción a la toma de decisiones de negocio. Representa a la organización en la resolución de casos de máxima sensibilidad. Promueve una cultura de servicio en toda la operación bajo su responsabilidad.",
          "Coordinación y supervisión": "Diseña o ajusta protocolos de servicio para su equipo o punto de atención con base en datos de satisfacción. Gestiona situaciones críticas o de alto impacto reputacional con autonomía. Forma a su equipo en estándares de experiencia del cliente.",
          "Analistas y especialistas": "Anticipa necesidades frecuentes del cliente y ajusta su atención según el contexto. Resuelve reclamos de complejidad media aplicando criterio dentro de los lineamientos. Retroalimenta a su equipo sobre patrones de insatisfacción detectados.",
          "Apoyo y operación": "Atiende con cortesía y sigue los protocolos de servicio establecidos. Responde consultas básicas del cliente de forma oportuna. Escala los casos que exceden su alcance sin generar demoras innecesarias."
        }
      },
      {
        "nombre": "Orientación a Resultados y Calidad",
        "definicion": "Capacidad de planificar, ejecutar y dar seguimiento al propio trabajo con foco en el cumplimiento de metas, estándares de calidad y plazos, gestionando los recursos disponibles de manera eficiente.",
        "por_nivel": {
          "Dirección y gerencia": "Define los indicadores estratégicos de desempeño de su función o país y rinde cuentas de ellos ante la Dirección. Optimiza procesos completos para mejorar resultados de forma sostenida en el tiempo. Instala una cultura de disciplina de ejecución y medición en su organización.",
          "Coordinación y supervisión": "Establece metas y estándares de calidad para su equipo o proceso, alineados a los objetivos del área. Gestiona los recursos (tiempo, presupuesto, personas) para asegurar el cumplimiento colectivo. Interviene oportunamente ante desviaciones para corregir el rumbo.",
          "Analistas y especialistas": "Organiza su carga de trabajo priorizando lo urgente e importante sin supervisión constante. Identifica desviaciones frente a la meta y propone ajustes. Cumple indicadores individuales de forma sostenida.",
          "Apoyo y operación": "Cumple las tareas asignadas dentro del tiempo y estándar de calidad establecidos. Reporta avances y dificultades a su supervisor de forma oportuna. Verifica su propio trabajo antes de entregarlo."
        }
      },
      {
        "nombre": "Alfabetización y Adopción de Inteligencia Artificial",
        "definicion": "Capacidad de comprender el funcionamiento general de las herramientas de Inteligencia Artificial, aplicarlas de forma efectiva y responsable al propio trabajo, y evaluar críticamente sus resultados.",
        "por_nivel": {
          "Dirección y gerencia": "Define la hoja de ruta de adopción de IA para su función o país, priorizando casos de uso por impacto y viabilidad. Participa en el gobierno de IA de la organización (ética, seguridad y uso responsable de datos). Mide y comunica el retorno de la adopción de IA en su ámbito de responsabilidad.",
          "Coordinación y supervisión": "Rediseña procesos de su equipo o área incorporando IA donde agrega valor real, distinguiendo qué requiere juicio humano. Evalúa críticamente la calidad, los sesgos y las limitaciones de los resultados generados por IA antes de que impacten decisiones. Forma a su equipo en el uso responsable de estas herramientas.",
          "Analistas y especialistas": "Formula instrucciones (prompts) efectivas para obtener resultados útiles de las herramientas de IA en su trabajo diario. Revisa y corrige los resultados generados por IA antes de utilizarlos. Identifica nuevas tareas de su rol que podrían apoyarse en IA.",
          "Apoyo y operación": "Comprende qué es la IA y qué tipo de tareas puede apoyar en su rol. Usa las herramientas de IA habilitadas por la organización para tareas puntuales, con supervisión. Sigue las políticas de uso responsable y confidencialidad de la información."
        }
      },
      {
        "nombre": "Colaboración y Trabajo en Equipo Multipaís",
        "definicion": "Capacidad de trabajar de forma efectiva con personas de distintas áreas, países y culturas dentro del grupo, compartiendo información y apoyando el logro de objetivos comunes por encima de los intereses individuales o locales.",
        "por_nivel": {
          "Dirección y gerencia": "Construye alianzas estratégicas entre países y funciones para sostener iniciativas corporativas de alto impacto. Representa una visión de grupo por encima de la agenda de un solo país o área. Es referente en la integración de equipos multipaís y multicultural dentro de la organización.",
          "Coordinación y supervisión": "Lidera la coordinación de su equipo con otras áreas o países en proyectos o procesos compartidos. Gestiona constructivamente los conflictos que surgen entre equipos con intereses distintos. Promueve la estandarización de prácticas entre países cuando agrega valor al grupo.",
          "Analistas y especialistas": "Coordina su trabajo con otras áreas o países cuando el proceso lo requiere, sin necesidad de escalamiento. Aporta soluciones cuando surgen diferencias de criterio entre equipos. Documenta y comparte el conocimiento que puede ser útil para otras unidades del grupo.",
          "Apoyo y operación": "Comparte información relevante con su equipo de forma oportuna y clara. Colabora activamente en las tareas asignadas dentro de su equipo. Respeta las diferencias culturales y de estilo de trabajo entre países."
        }
      },
      {
        "nombre": "Compromiso Organizacional",
        "definicion": "Grado de identificación con la misión, los valores y los objetivos de la organización, expresado en un desempeño ético, responsable y consistente, incluso en ausencia de supervisión directa.",
        "por_nivel": {
          "Dirección y gerencia": "Modela y sostiene la cultura organizacional en momentos de cambio o crisis. Diseña o valida políticas que refuerzan la ética y la transparencia del grupo. Es reconocido interna y externamente como garante de los valores de la organización.",
          "Coordinación y supervisión": "Toma decisiones difíciles priorizando el bienestar y la reputación de la organización sobre la conveniencia personal o de corto plazo. Promueve el cumplimiento normativo y ético dentro de su equipo. Es un referente de integridad ante situaciones ambiguas o de presión.",
          "Analistas y especialistas": "Muestra iniciativa para resolver problemas dentro de su ámbito sin esperar instrucciones. Actúa con transparencia y reporta de forma proactiva cualquier situación que ponga en riesgo a la organización. Mantiene la confidencialidad de la información sensible a la que tiene acceso.",
          "Apoyo y operación": "Actúa conforme a las normas y políticas de la organización. Cuida los recursos, la información y los activos de la empresa como propios. Cumple sus compromisos y horarios de forma responsable."
        }
      },
      {
        "nombre": "Adaptabilidad y Aprendizaje Continuo",
        "definicion": "Capacidad de ajustar el propio comportamiento, conocimientos y forma de trabajar frente a cambios en el entorno, la tecnología o la estrategia de la organización, y de aprender de forma autónoma y continua.",
        "por_nivel": {
          "Dirección y gerencia": "Lidera procesos de transformación organizacional de alto impacto (nuevas tecnologías, modelos de negocio, estructuras). Construye en la organización una cultura de aprendizaje continuo y apertura al cambio. Anticipa tendencias del sector y prepara a la organización con suficiente antelación.",
          "Coordinación y supervisión": "Anticipa el impacto de los cambios del entorno (mercado, tecnología, estructura) en su equipo y prepara a las personas para afrontarlos. Impulsa la actualización de procesos y competencias de su equipo frente a nuevas exigencias. Convierte los errores en aprendizaje visible para su equipo.",
          "Analistas y especialistas": "Se adapta con rapidez a cambios de prioridad, herramientas o procesos sin afectar su desempeño. Busca de forma autónoma información o formación para cerrar brechas de conocimiento. Aplica aprendizajes de una situación a otra similar.",
          "Apoyo y operación": "Acepta cambios en sus tareas o herramientas de trabajo con actitud positiva. Aprende nuevos procedimientos cuando se le capacita. Pide ayuda o aclaración cuando enfrenta una situación nueva."
        }
      }
    ],
    "especificas": {
      "Dirección y gerencia": [
        {
          "nombre": "Pensamiento estratégico",
          "definicion": "Comprender el entorno y la estrategia del grupo y traducirlos en objetivos, prioridades y planes para su área o país.",
          "espera": "Anticipa cambios del mercado y del entorno y ajusta los planes de su área o país."
        },
        {
          "nombre": "Liderazgo y gestión de personas",
          "definicion": "Conducir a los equipos hacia los objetivos, desarrollar líderes y sostener la cultura del grupo, incluso en el cambio.",
          "espera": "Lidera procesos de cambio en su área y gestiona la resistencia."
        },
        {
          "nombre": "Negociación e influencia",
          "definicion": "Lograr acuerdos favorables con actores internos y externos y obtener apoyo para las iniciativas de su área.",
          "espera": "Obtiene apoyo de la dirección y de otras áreas para iniciativas de su gerencia."
        },
        {
          "nombre": "Visión de negocio y gestión de recursos",
          "definicion": "Gestionar presupuesto, inventario y personas con criterio de rentabilidad, y medir el resultado con indicadores del negocio.",
          "espera": "Toma decisiones de gasto e inversión con base en su retorno y su riesgo."
        }
      ],
      "Coordinación y supervisión": [
        {
          "nombre": "Planificación y organización",
          "definicion": "Fijar prioridades, asignar tareas y recursos y programar el trabajo del equipo para cumplir los objetivos en plazo.",
          "espera": "Ajusta los planes ante cambios y equilibra la carga entre personas y turnos."
        },
        {
          "nombre": "Dirección y desarrollo de equipos",
          "definicion": "Guiar, motivar, formar y evaluar a las personas a su cargo para que cumplan y crezcan.",
          "espera": "Evalúa el desempeño con criterios objetivos y define planes de desarrollo."
        },
        {
          "nombre": "Seguimiento y control",
          "definicion": "Verificar el avance y la calidad del trabajo con indicadores, detectar desvíos y corregirlos a tiempo.",
          "espera": "Analiza la causa de los desvíos y aplica correctivos que evitan que se repitan."
        },
        {
          "nombre": "Toma de decisiones operativas",
          "definicion": "Decidir con oportunidad y criterio dentro de su autoridad, y escalar lo que la excede.",
          "espera": "Decide en situaciones nuevas con información incompleta y asume sus consecuencias."
        }
      ],
      "Analistas y especialistas": [
        {
          "nombre": "Análisis y solución de problemas",
          "definicion": "Identificar las causas de un problema, evaluar alternativas y proponer o aplicar la mejor solución con base en datos.",
          "espera": "Analiza problemas nuevos o con varias causas y propone alternativas con sus pros y contras."
        },
        {
          "nombre": "Manejo y calidad de la información",
          "definicion": "Registrar, ordenar, verificar y presentar la información de su trabajo de forma exacta, oportuna y útil para decidir.",
          "espera": "Integra información de varias fuentes, detecta inconsistencias y las aclara."
        },
        {
          "nombre": "Dominio técnico de su especialidad",
          "definicion": "Conocer y aplicar los métodos, herramientas y normas propios de su especialidad, y mantenerlos al día.",
          "espera": "Resuelve casos técnicos complejos y orienta a otros en su especialidad."
        },
        {
          "nombre": "Comunicación efectiva",
          "definicion": "Transmitir ideas, resultados y necesidades de forma clara y adecuada a quien recibe, por escrito y de forma oral.",
          "espera": "Presenta análisis y propuestas a otras áreas y responde a sus objeciones."
        }
      ],
      "Apoyo y operación": [
        {
          "nombre": "Sentido de responsabilidad",
          "definicion": "Responder por las tareas, los recursos y la información que se le confían, y cumplir lo acordado en tiempo y forma.",
          "espera": "Responde por los resultados y los recursos a su cargo, y anticipa los riesgos de su trabajo."
        },
        {
          "nombre": "Calidad y orden en el trabajo",
          "definicion": "Hacer el trabajo completo, exacto y ordenado a la primera, de forma que otros puedan continuarlo sin rehacerlo.",
          "espera": "Detecta y corrige errores propios y ajenos antes de que pasen al siguiente paso."
        },
        {
          "nombre": "Apego a normas y procedimientos",
          "definicion": "Conocer y aplicar las normas, políticas y procedimientos que rigen su trabajo, incluidas las de seguridad.",
          "espera": "Aplica las normas en situaciones poco habituales y consulta cuando no hay una regla clara."
        }
      ]
    },
    "escala_evaluacion": [
      [
        "No alcanza",
        "Muestra la competencia de forma ocasional o con apoyo constante; está lejos de lo que exige su cargo."
      ],
      [
        "En desarrollo",
        "La muestra en las situaciones habituales, pero no todavía de forma consistente ni en las nuevas."
      ],
      [
        "Cumple",
        "La muestra de forma consistente, tal como la describe su nivel de cargo."
      ],
      [
        "Supera",
        "La muestra por encima de lo que exige su nivel y orienta a otros en ella."
      ]
    ],
    "estado": "Borrador para validación del equipo",
    "clausula": "Realizar todas las demás actividades que le sean asignadas por su superior inmediato y faciliten el buen funcionamiento de la unidad.",
    "intro_riesgos": "La naturaleza de las responsabilidades asociadas a este cargo implica que el ocupante esté sujeto principalmente a los siguientes riesgos laborales:",
    "factores": [
      "Dinero y bienes",
      "Equipos",
      "Gestión de procesos",
      "Personas",
      "Atención a clientes",
      "Información confidencial",
      "Resguardo de documentos"
    ],
    "riesgos": [
      "Biológicos",
      "Físicos",
      "Químicos",
      "Mecánicos",
      "Psicosociales",
      "Disergonómicos"
    ]
  },
  "familias": [
    {
      "id": "DIR",
      "nombre": "Dirección Corporativa",
      "unidad": "Presidencia y Dirección Corporativa",
      "cargos": [
        {
          "codigo": "6017",
          "nombre": "CEO"
        },
        {
          "codigo": "5010",
          "nombre": "Consultor(a) Jurídico(a)"
        },
        {
          "codigo": "3524",
          "nombre": "Coordinador(a) de Relaciones Corporativas"
        }
      ]
    },
    {
      "id": "COM",
      "nombre": "Comercial (Mayoreo / KAM / Cubitt)",
      "unidad": "Dirección Comercial",
      "cargos": [
        {
          "codigo": "6016",
          "nombre": "Director Comercial"
        },
        {
          "codigo": "6012",
          "nombre": "Director de Innovación y Desarrollo de Productos"
        },
        {
          "codigo": "5021",
          "nombre": "Gerente País"
        },
        {
          "codigo": "5020",
          "nombre": "Gerente Corporativo(a) de Marca Casio"
        },
        {
          "codigo": "5019",
          "nombre": "Gerente Corporativo(a) de Planificación de la Demanda y Nuevos Mercados"
        },
        {
          "codigo": "5011",
          "nombre": "Gerente Comercial"
        },
        {
          "codigo": "4810",
          "nombre": "Gerente de Unidad de Negocio de Ventas al Mayor"
        },
        {
          "codigo": "4510",
          "nombre": "Gerente Comercial"
        },
        {
          "codigo": "4010",
          "nombre": "Supervisor Comercial"
        },
        {
          "codigo": "3510",
          "nombre": "Coordinador Comercial"
        },
        {
          "codigo": "2511",
          "nombre": "Ejecutivo Comercial II"
        },
        {
          "codigo": "2018",
          "nombre": "Ejecutivo Comercial"
        },
        {
          "codigo": "1020",
          "nombre": "Promotor de ventas"
        },
        {
          "codigo": "1011",
          "nombre": "Asistente Comercial"
        }
      ]
    },
    {
      "id": "INN",
      "nombre": "Innovación y Producto",
      "unidad": "Dirección de Innovación y Desarrollo de Productos",
      "cargos": [
        {
          "codigo": "5015",
          "nombre": "Gerente Corporativo(a) de Innovación y Tecnología de Productos"
        },
        {
          "codigo": "5013",
          "nombre": "Gerente Corporativo(a) de Desarrollo y Calidad de Productos"
        },
        {
          "codigo": "3525",
          "nombre": "Coordinador(a) Corporativo(a) de Diseño Industrial"
        }
      ]
    },
    {
      "id": "RET",
      "nombre": "Retail - Tiendas",
      "unidad": "Dirección Comercial · Ventas",
      "cargos": [
        {
          "codigo": "4811",
          "nombre": "Gerente de Unidad de Negocio de Retail"
        },
        {
          "codigo": "4521",
          "nombre": "Gerente de Ventas"
        },
        {
          "codigo": "4013",
          "nombre": "Gerente de tienda"
        },
        {
          "codigo": "3523",
          "nombre": "Sub Gerente de Tienda"
        },
        {
          "codigo": "1017",
          "nombre": "Cajero"
        },
        {
          "codigo": "1010",
          "nombre": "Asesor de ventas"
        }
      ]
    },
    {
      "id": "ECO",
      "nombre": "E-commerce y Ventas Web",
      "unidad": "Dirección Comercial · Ventas",
      "cargos": [
        {
          "codigo": "4812",
          "nombre": "Gerente de Unidad de Negocio de E-commerce y Growth"
        },
        {
          "codigo": "4520",
          "nombre": "Gerente de E-Commerce"
        },
        {
          "codigo": "4011",
          "nombre": "Supervisor de Operaciones"
        },
        {
          "codigo": "3510",
          "nombre": "Coordinador Comercial"
        },
        {
          "codigo": "1011",
          "nombre": "Asistente Comercial"
        },
        {
          "codigo": "1010",
          "nombre": "Asesor de ventas"
        }
      ]
    },
    {
      "id": "MKT",
      "nombre": "Marketing y Contenido",
      "unidad": "Diseño y Marca · Mercadeo",
      "cargos": [
        {
          "codigo": "6017",
          "nombre": "Director de Mercadeo"
        },
        {
          "codigo": "6013",
          "nombre": "Director de Diseño y Estrategia de Marca"
        },
        {
          "codigo": "5016",
          "nombre": "Gerente Corporativo(a) de Diseño y Creatividad"
        },
        {
          "codigo": "5014",
          "nombre": "Gerente de visual merchandising"
        },
        {
          "codigo": "4815",
          "nombre": "Gerente de Unidad de Negocio de Insights y ROI"
        },
        {
          "codigo": "4814",
          "nombre": "Gerente de Unidad de Negocio de Activación y Contenido"
        },
        {
          "codigo": "4512",
          "nombre": "Gerente de Mercadeo"
        },
        {
          "codigo": "3518",
          "nombre": "Especialista de Mercadeo"
        },
        {
          "codigo": "3513",
          "nombre": "Coordinador de Mercadeo"
        },
        {
          "codigo": "2019",
          "nombre": "Ejecutivo de Visual Merchandising"
        },
        {
          "codigo": "2011",
          "nombre": "Analista de Contenido y Diseño"
        },
        {
          "codigo": "1013",
          "nombre": "Asistente de Mercadeo"
        }
      ]
    },
    {
      "id": "PST",
      "nombre": "Postventa y Servicio al Cliente",
      "unidad": "Dirección Comercial · Postventa",
      "cargos": [
        {
          "codigo": "4813",
          "nombre": "Gerente de Unidad de Negocio de Postventa"
        },
        {
          "codigo": "4517",
          "nombre": "Gerente de servicio técnico"
        },
        {
          "codigo": "4516",
          "nombre": "Gerente de servicio al cliente"
        },
        {
          "codigo": "4015",
          "nombre": "Subgerente de servicio técnico"
        },
        {
          "codigo": "4012",
          "nombre": "Supervisor de Servicio al Cliente"
        },
        {
          "codigo": "3522",
          "nombre": "Especialista Soporte Técnico"
        },
        {
          "codigo": "3520",
          "nombre": "Especialista de servicio al cliente"
        },
        {
          "codigo": "3516",
          "nombre": "Coordinador de Servicio al Cliente"
        },
        {
          "codigo": "2016",
          "nombre": "Analista de servicio técnico"
        },
        {
          "codigo": "2014",
          "nombre": "Analista de Servicio al Cliente"
        },
        {
          "codigo": "1015",
          "nombre": "Asistente de Servicio al Cliente"
        }
      ]
    },
    {
      "id": "CMP",
      "nombre": "Compras y Abastecimiento",
      "unidad": "Dirección de Compras",
      "cargos": [
        {
          "codigo": "3527",
          "nombre": "Coordinador(a) Corporativo(a) de Planificación de Compras y Reabastecimiento"
        },
        {
          "codigo": "3526",
          "nombre": "Coordinador(a) de Compras"
        }
      ]
    },
    {
      "id": "LOG",
      "nombre": "Logística, Bodega y Abastecimiento",
      "unidad": "Cadena de Suministro y Compras",
      "cargos": [
        {
          "codigo": "5018",
          "nombre": "Gerente Corporativo(a) de Inventario"
        },
        {
          "codigo": "5017",
          "nombre": "Gerente Corporativo(a) de Operaciones y Logística"
        },
        {
          "codigo": "4513",
          "nombre": "Gerente de Operaciones y Logística"
        },
        {
          "codigo": "4014",
          "nombre": "Jefe de bodega"
        },
        {
          "codigo": "4011",
          "nombre": "Supervisor de Operaciones"
        },
        {
          "codigo": "3529",
          "nombre": "Coordinador(a) País de Servicios Generales"
        },
        {
          "codigo": "3528",
          "nombre": "Coordinador(a) Corporativo(a) de Despacho"
        },
        {
          "codigo": "3514",
          "nombre": "Coordinador de Operaciones"
        },
        {
          "codigo": "2017",
          "nombre": "Analista de Tráfico y Despacho"
        },
        {
          "codigo": "2012",
          "nombre": "Analista de logística"
        },
        {
          "codigo": "1019",
          "nombre": "Operario de montacarga"
        },
        {
          "codigo": "1018",
          "nombre": "Chofer"
        },
        {
          "codigo": "1016",
          "nombre": "Ayudante de Almacén"
        }
      ]
    },
    {
      "id": "FIN",
      "nombre": "Administración y Finanzas",
      "unidad": "Dirección de Finanzas",
      "cargos": [
        {
          "codigo": "6011",
          "nombre": "Director de Administración y Finanzas"
        },
        {
          "codigo": "4519",
          "nombre": "Gerente de tesorería"
        },
        {
          "codigo": "4511",
          "nombre": "Gerente de Administración y Finanzas"
        },
        {
          "codigo": "3530",
          "nombre": "Coordinador(a) Corporativo(a) de Planificación y Control Financiero"
        },
        {
          "codigo": "3512",
          "nombre": "Coordinador de Importaciones"
        },
        {
          "codigo": "3511",
          "nombre": "Coordinador de Administración y Finanzas"
        },
        {
          "codigo": "2510",
          "nombre": "Analista de Administración y Finanzas II"
        },
        {
          "codigo": "2010",
          "nombre": "Analista de Administración y Finanzas"
        },
        {
          "codigo": "1012",
          "nombre": "Asistente de Administración y finanzas"
        }
      ]
    },
    {
      "id": "TTH",
      "nombre": "Talento Humano",
      "unidad": "Dirección de Desarrollo Corporativo",
      "cargos": [
        {
          "codigo": "6010",
          "nombre": "Director de Desarrollo Corporativo"
        },
        {
          "codigo": "4515",
          "nombre": "Gerente de recursos humanos"
        },
        {
          "codigo": "3531",
          "nombre": "Coordinador(a) Corporativo(a) de Formación"
        },
        {
          "codigo": "3515",
          "nombre": "Coordinador de Recursos Humanos"
        },
        {
          "codigo": "2013",
          "nombre": "Analista de Recursos Humanos"
        },
        {
          "codigo": "1014",
          "nombre": "Asistente de Recursos Humanos"
        }
      ]
    },
    {
      "id": "TEC",
      "nombre": "Sistemas, Tecnología y Datos",
      "unidad": "Tecnología, Gobernanza del Dato y Cumplimiento",
      "cargos": [
        {
          "codigo": "5012",
          "nombre": "Gerente Corporativo(a) de Gobierno de IA"
        },
        {
          "codigo": "4518",
          "nombre": "Gerente de tecnología y sistemas"
        },
        {
          "codigo": "3521",
          "nombre": "Especialista de tecnología"
        },
        {
          "codigo": "3517",
          "nombre": "Coordinador de Soporte Técnico"
        },
        {
          "codigo": "3516",
          "nombre": "Coordinador de sistemas"
        },
        {
          "codigo": "2015",
          "nombre": "Analista de Tecnología y Sistemas"
        }
      ]
    },
    {
      "id": "PMO",
      "nombre": "Proyectos y PMO",
      "unidad": "PMO",
      "cargos": [
        {
          "codigo": "4514",
          "nombre": "Gerente de Proyectos"
        },
        {
          "codigo": "3519",
          "nombre": "Especialista de producto y proyectos"
        }
      ]
    },
    {
      "id": "SFR",
      "nombre": "Sin familia registrada",
      "unidad": "Compras y Cadena de Suministro · pendiente de asignar familia",
      "sin_familia": true,
      "cargos": [
        {
          "codigo": "6015",
          "nombre": "Director de Cadena de Suministros"
        },
        {
          "codigo": "6014",
          "nombre": "Director de Compras"
        }
      ]
    }
  ],
  "descripciones": {
    "ceo": {
      "denominacion": "Presidente(a) · CEO",
      "nombre_v6": "CEO",
      "codigo": "6017",
      "escalon": "Director(a)",
      "apellido": null,
      "familias": [
        "Dirección Corporativa"
      ],
      "unidad": "Presidencia · CEO",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Junta Directiva",
      "supervisa_a": [
        "Director(a) Corporativo(a) de Innovación y Desarrollo de Productos",
        "Director(a) Corporativo(a) de Diseño y Estrategia de Marca",
        "Director(a) Corporativo(a) de Compras",
        "Director(a) Corporativo(a) de Cadena de Suministros",
        "Director(a) Corporativo(a) Comercial",
        "Director(a) Corporativo(a) de Administración y Finanzas",
        "Director(a) Corporativo(a) de Desarrollo Corporativo",
        "Gerente de Tecnología y Sistemas",
        "Gerente de Proyectos",
        "Consultor(a) Jurídico(a)",
        "Coordinador(a) de Relaciones Corporativas",
        "Gerente Corporativo(a) de Gobierno de IA"
      ],
      "objetivo": "Dirigir la estrategia integral, el gobierno ejecutivo y el desempeño sostenible de Grupo Kenex en todos los países, marcas y canales donde opera, alineando las direcciones de negocio y áreas corporativas con el plan estratégico aprobado por la Junta Directiva para asegurar el crecimiento rentable, la disciplina organizativa y la continuidad del grupo.",
      "responsabilidades": [
        {
          "proceso": "Formulación y revisión del plan estratégico del grupo",
          "items": [
            "Conducir la preparación y revisión periódica del plan estratégico plurianual del grupo junto con la Junta Directiva y las direcciones corporativas.",
            "Comunicar formalmente el plan estratégico aprobado a la primera línea ejecutiva, precisando prioridades por marca, país y canal y el calendario de revisiones.",
            "Asegurar que las iniciativas estratégicas y de expansión se presenten con respaldo comercial y financiero integrado antes de someterlas a decisión de la Junta."
          ]
        },
        {
          "proceso": "Despliegue de objetivos e indicadores de gestión del grupo",
          "items": [
            "Velar por la coherencia entre el plan estratégico, el cuadro de indicadores corporativos y el presupuesto anual de todas las áreas y países.",
            "Evaluar mensualmente el cumplimiento de los indicadores de gestión de las direcciones corporativas e impulsar acciones correctivas ante desviaciones relevantes."
          ]
        },
        {
          "proceso": "Preparación y conducción de las sesiones de los órganos de gobierno",
          "items": [
            "Revisar y aprobar la agenda de las sesiones de los órganos de gobierno y del Comité Directivo, definiendo los invitados por punto de decisión.",
            "Conducir las sesiones ejecutivas garantizando foco en decisiones concretas, asignación de responsables y cumplimiento de los tiempos programados.",
            "Asegurar que toda decisión relevante adoptada fuera de sesión se incorpore oportunamente al registro oficial de acuerdos para su ratificación y seguimiento."
          ]
        },
        {
          "proceso": "Diseño del modelo organizativo y de la línea rectora corporativa",
          "items": [
            "Evaluar y aprobar ajustes de estructura dentro de su nivel de delegación y elevar a la Junta Directiva cambios de primera línea, entidades societarias o capas corporativas.",
            "Asegurar la aplicación homogénea de la línea rectora corporativa y las matrices de decisión entre la casa matriz y las operaciones de cada país.",
            "Comunicar oportunamente los cambios organizativos a la primera línea y a los equipos afectados antes de su entrada en vigor."
          ]
        },
        {
          "proceso": "Planificación de la sucesión y del relevo de la línea directiva",
          "items": [
            "Impulsar la identificación de posiciones críticas y la evaluación del relevo de la primera línea junto con Desarrollo Corporativo.",
            "Conducir ante la Junta Directiva la revisión anual del plan de sucesión directiva y dar seguimiento a los planes de desarrollo y reemplazos temporales."
          ]
        },
        {
          "proceso": "Gobierno de socios, distribuidores y operaciones tercerizadas",
          "items": [
            "Definir y proponer a la Junta Directiva el modelo de relación con socios, operadores tercerizados y distribuidores regionales.",
            "Supervisar el cumplimiento de los acuerdos contractuales, metas comerciales y reportes periódicos de las operaciones asociadas, liderando su evaluación anual."
          ]
        },
        {
          "proceso": "Comunicación institucional interna y gestión de la cultura",
          "items": [
            "Emitir los comunicados institucionales sobre hitos y decisiones clave del grupo asegurando su despliegue consistente a todos los países.",
            "Encabezar el encuentro anual con el personal y las visitas institucionales a los países para alinear a los equipos con la cultura y el rumbo del grupo."
          ]
        },
        {
          "proceso": "Gobierno de la política jurídica del grupo",
          "items": [
            "Promover la vigencia y aplicación homogénea de la política jurídica, criterios de contratación y umbrales de delegación de firma en todas las sociedades del grupo.",
            "Suscribir contratos e instrumentos corporativos dentro de sus facultades y elevar a la Junta Directiva compromisos patrimoniales, cambios societarios o contingencias materiales."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Dirigir, desarrollar y evaluar el desempeño de las direcciones corporativas y gerencias corporativas de staff bajo su reporte directo.",
            "Presidir los órganos de cogobierno corporativo o delegar su convocatoria en la dirección correspondiente y supervisar la cartera estratégica de proyectos de la PMO.",
            "Representar institucionalmente a Grupo Kenex ante casas matrices de marcas representadas, socios estratégicos, entidades financieras y actores externos de alto nivel."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración de Empresas, Ingeniería Industrial, Economía o carrera afín, y maestría en Dirección de Empresas (MBA) o Gerencia Estratégica.",
        "experiencia": "Más de 15 años en gestión ejecutiva multisectorial o comercial, incluyendo 5 años o más en dirección general o presidencia de grupos empresariales multipaís de retail, distribución o consumo masivo.",
        "habilidades": [
          "Dirección estratégica, gobierno corporativo y gestión de grupos empresariales multipaís",
          "Lectura e interpretación de estados financieros consolidados, rentabilidad, inversión y gestión de riesgos",
          "Negociación institucional con casas matrices, socios comerciales y entidades financieras",
          "Excel intermedio y lectura ejecutiva de tableros de gestión (Power BI)",
          "Odoo (ERP): básico (consulta ejecutiva) y Lark: intermedio",
          "Herramientas de IA aplicadas a análisis estratégico y productividad ejecutiva: intermedio",
          "Inglés: avanzado"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo financiero e inversiones",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Excepcional",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Junta Directiva y Consejo de Familia",
          "Comité Directivo y órganos de cogobierno corporativo",
          "Direcciones Corporativas (Innovación y Desarrollo de Productos, Diseño y Estrategia de Marca, Compras, Cadena de Suministros, Comercial, Finanzas y Desarrollo Corporativo)",
          "Gerencias Corporativas de Staff (Tecnología y Sistemas, Gobierno de IA y PMO)",
          "Coordinación de Relaciones Corporativas y Consultoría Jurídica"
        ],
        "externas": [
          "Casas matrices de marcas representadas y socios estratégicos internacionales",
          "Entidades bancarias e inversionistas de alto nivel",
          "Asesores externos de Junta Directiva, bufetes jurídicos y firmas de auditoría",
          "Cámaras empresariales, gremios y autoridades institucionales"
        ]
      },
      "marco_normativo": [
        "Estatutos societarios, protocolo familiar y políticas de gobierno corporativo de Grupo Kenex",
        "Normativa mercantil, financiera, laboral, aduanera y de protección al consumidor vigente en los países donde opera el grupo",
        "Políticas internas de matriz de aprobación, cumplimiento regulatorio, seguridad de la información y confidencialidad"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Máxima responsabilidad por resultados estratégicos y continuidad del grupo, toma de decisiones críticas, jornadas extendidas y viajes frecuentes entre países con cambios de horario.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantallas y fatiga asociada a traslados aéreos y terrestres frecuentes."
      },
      "notas": [
        "Nombre literal en catálogo V6: «CEO» (código 6017). Se presenta como «Presidente(a) · CEO» para guardar coherencia con estructura-tobe-datos.js y los enlaces de reporte de las direcciones corporativas.",
        "Excepción de estructura patrón: según la escalera de cargos vigente, la Presidencia / CEO se ubica por encima de la estructura patrón; se asigna el escalón «Director(a)» como clave técnica válida más alta del aplicativo para el mapeo de competencias.",
        "Colisión de código V6: el código 6017 figura repetido en reclasificacion-datos.js entre «CEO» y «Director de Mercadeo»; requiere depuración del catálogo para asignar códigos únicos.",
        "Situación: registra 0 ocupantes hoy («Sin ocupantes hoy») en el catálogo V6. Validar el modelo de transición hacia la Presidencia ejecutiva.",
        "En estructura-tobe-datos.js figuran también bajo Presidencia las unidades de Gobierno de IA, Relaciones Corporativas y Consultoría Jurídica sin código propio en el catálogo V6; validar su incorporación o cobertura."
      ]
    },
    "director-comercial": {
      "denominacion": "Director(a) Corporativo(a) Comercial",
      "nombre_v6": "Director Comercial",
      "codigo": "6016",
      "escalon": "Director(a)",
      "apellido": "Corporativo",
      "familias": [
        "Comercial (Mayoreo / KAM / Cubitt)"
      ],
      "unidad": "Dirección Comercial",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Presidente(a) · CEO",
      "supervisa_a": [
        "Gerente Corporativo(a) de Planificación de la Demanda y Nuevos Mercados",
        "Gerente Corporativo(a) Comercial",
        "Gerente Corporativo(a) de Marca Casio",
        "Gerente País"
      ],
      "objetivo": "Dirigir la estrategia comercial multicanal de Grupo Kenex para sus marcas propias y representadas en todos los países donde opera, asegurando el cumplimiento de metas de ventas, la rentabilidad por canal, el gobierno de precios y márgenes, la asignación equitativa de inventario y la expansión comercial sostenible ante la Presidencia y la Junta Directiva.",
      "responsabilidades": [
        {
          "proceso": "Construcción y aprobación del forecast comercial regional",
          "items": [
            "Dirigir el ciclo anual de planificación comercial multicanal y estructurar el plan de ventas de la marca representada en coherencia con los compromisos asumidos ante su casa matriz.",
            "Liderar la validación del forecast regional consolidado en el Comité Comercial, asegurando consistencia en volúmenes, modelos, márgenes y cobertura por país y canal.",
            "Asegurar que el forecast aprobado sirva como línea base única para el presupuesto financiero, el plan de compras internacionales y las metas de los canales."
          ]
        },
        {
          "proceso": "Definición de la política de precios y de márgenes por mercado",
          "items": [
            "Establecer las listas de precios por mercado y tipología de cliente junto con los márgenes mínimos por canal y los umbrales delegables de descuento.",
            "Someter al Comité Comercial la estructura de precios y márgenes del ciclo y gobernar toda excepción estratégica con motivo, vigencia y revisión formal documentada.",
            "Velar por la sostenibilidad del margen realizado en cada país frente a variaciones de costos aterrizados y dinámica competitiva."
          ]
        },
        {
          "proceso": "Planificación del portafolio comercial y depuración del surtido",
          "items": [
            "Definir con Innovación y Desarrollo de Productos, Compras y Mercadeo la colección comercial y el surtido óptimo por mercado y canal.",
            "Aprobar en el Comité Comercial las incorporaciones, refuerzos y depuraciones de referencias, asegurando planes oportunos de salida para el inventario de baja rotación."
          ]
        },
        {
          "proceso": "Planificación del calendario promocional y de campañas comerciales",
          "items": [
            "Aprobar o rechazar como instancia única las promociones que operan por debajo del margen mínimo establecido, resguardando la rentabilidad del portafolio.",
            "Dirimir conflictos de fechas entre lanzamientos y campañas de los distintos canales para proteger el impacto comercial del calendario anual."
          ]
        },
        {
          "proceso": "Asignación de inventario y planificación de la preventa por mercado",
          "items": [
            "Aplicar las reglas corporativas de asignación cuando la demanda supera la oferta disponible, priorizando compromisos firmados, preventas pagadas y mínimos por mercado.",
            "Asegurar el registro formal de la demanda no atendida por mercado y referencia como insumo para ajustes de forecast y negociaciones de asignación con la marca representada."
          ]
        },
        {
          "proceso": "Apertura de tienda o kiosco propio",
          "items": [
            "Decidir la expansión hacia nuevos mercados, canales y ubicaciones de tiendas propias o franquicias con base en rentabilidad y posicionamiento estratégico.",
            "Patrocinar los proyectos de apertura y remodelación de tiendas que gobierna la PMO y validar su alineación con el plan de crecimiento del grupo."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Conducir el Comité Comercial e integrar el Comité Directivo, el Comité de Finanzas y Riesgos, el Comité de Calidad y Mejora Continua y el Comité de Gobierno del Dato e IA.",
            "Dirigir, desarrollar y evaluar a las gerencias comerciales corporativas y de canales (Ventas al Mayor, Retail y E-Commerce), promoviendo sinergias entre mercados.",
            "Rendir cuentas a la Presidencia y la Junta Directiva por el desempeño de ingresos, rentabilidad, participación de mercado y ejecución del plan comercial del grupo."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Mercadeo, Economía, Ingeniería Industrial o carrera afín, y maestría en Dirección Comercial, Mercadeo o Administración de Empresas (MBA).",
        "experiencia": "Más de 15 años en dirección comercial multicanal y desarrollo de mercados, incluyendo 5 años o más en posiciones directivas gestionando marcas propias y representadas en empresas de distribución, retail o consumo masivo multipaís.",
        "habilidades": [
          "Estrategia comercial multicanal (mayoreo, retail y comercio electrónico) y desarrollo de mercados regionales",
          "Gestión de marcas representadas y marcas propias, negociación con casas matrices y grandes cadenas",
          "Gobierno de precios, márgenes, planificación de demanda (S&OP) y evaluación de rentabilidad por canal",
          "Excel intermedio",
          "Odoo (ERP): básico (consulta ejecutiva)",
          "Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación ejecutiva)",
          "Herramientas de IA aplicadas a análisis comercial y toma de decisiones: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Excepcional",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Presidencia y Junta Directiva",
          "Comité Directivo, Comité Comercial, Comité de Finanzas y Riesgos, Comité de Calidad y Mejora Continua y Comité de Gobierno del Dato e IA",
          "Direcciones Corporativas de Innovación y Desarrollo de Productos, Diseño y Estrategia de Marca, Compras, Cadena de Suministro, Finanzas y Desarrollo Corporativo",
          "Gerencia Corporativa Comercial, Gerencias de Ventas (Retail), Gerencias de E-Commerce, Mercadeo, Postventa y Gerencias País"
        ],
        "externas": [
          "Casas matrices de marcas representadas y socios estratégicos regionales",
          "Cadenas mayoristas, grandes superficies, franquiciados y clientes corporativos estratégicos",
          "Desarrolladores de centros comerciales y proveedores de inteligencia de mercado"
        ]
      },
      "marco_normativo": [
        "Políticas comerciales, de precios, crédito, asignación de inventario y gobierno corporativo de Grupo Kenex",
        "Contratos de representación y distribución de marcas, franquicias y acuerdos comerciales regionales",
        "Normativa mercantil, de competencia, protección al consumidor y publicidad vigente en cada país de operación"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por resultados de ingresos y rentabilidad del grupo, jornadas extendidas, toma de decisiones bajo presión y viajes frecuentes entre países.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantalla y traslados largos."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Director Comercial» (código 6016). Se adopta la forma inclusiva y el apellido «Corporativo» conforme a la estructura To-Be («Dirección Comercial»).",
        "En estructura-tobe-datos.js la Dirección Comercial concentra además Planificación de la Demanda y Nuevos Mercados, Mercadeo, Marca Casio, Postventa y Gerencias País, cuyas posiciones en V6 se ubican en otras familias o aún no cuentan con código propio. Validar los reportes directos definitivos.",
        "En el manual To-Be (Macro 2) figura como «Director(a) Comercial del Grupo»."
      ]
    },
    "director-innovacion-y-desarrollo-de-productos": {
      "denominacion": "Director(a) Corporativo(a) de Innovación y Desarrollo de Productos",
      "nombre_v6": "Director de Innovación y Desarrollo de Productos",
      "codigo": "6012",
      "escalon": "Director(a)",
      "apellido": "Corporativo",
      "familias": [
        "Comercial (Mayoreo / KAM / Cubitt)"
      ],
      "unidad": "Dirección de Innovación y Desarrollo de Productos",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Presidente(a) · CEO",
      "supervisa_a": [
        "Gerente Corporativo(a) de Desarrollo y Calidad de Productos",
        "Gerente Corporativo(a) de Innovación y Tecnología de Productos"
      ],
      "objetivo": "Dirigir la estrategia de innovación, diseño, desarrollo, tecnología y calidad de los productos de marca propia de Grupo Kenex, asegurando la homologación de fábricas, la aprobación técnica de muestras, la evolución del ecosistema digital y la entrega oportuna de especificaciones listas para compra y lanzamiento que sostengan la competitividad y el margen del portafolio.",
      "responsabilidades": [
        {
          "proceso": "Generación y evaluación de oportunidades de producto",
          "items": [
            "Evaluar oportunidades de producto provenientes del análisis comercial, el consumidor y fabricantes según encaje de marca, viabilidad técnica, inversión en moldes y margen objetivo.",
            "Conducir las decisiones de portafolio en el Comité de R&D y emitir los briefs iniciales aprobados ubicándolos en la grilla anual de lanzamientos sin saturar los canales."
          ]
        },
        {
          "proceso": "Sourcing y homologación de fábricas de desarrollo",
          "items": [
            "Definir necesidades de incorporación o sustitución de fabricantes en origen y decidir la homologación técnica y comercial de nuevas fábricas ponderando riesgo de dependencia.",
            "Evaluar anualmente el desempeño de la cartera de fábricas con base en calidad en mercado, índices de garantía, cumplimiento de plazos y capacidad de respuesta ante fallas."
          ]
        },
        {
          "proceso": "Diseño y especificación del producto",
          "items": [
            "Asignar briefs aprobados al equipo de diseño industrial y producto con presupuesto, precio objetivo y fechas de lanzamiento en cuenta regresiva.",
            "Aprobar inversiones en moldes propios resguardando su propiedad contractual y cerrar el paquete de diseño y especificaciones técnicas que habilita el muestreo y la compra."
          ]
        },
        {
          "proceso": "Gestión de muestras y aprobación del producto",
          "items": [
            "Decidir la aprobación técnica y comercial de cada muestra integrando los resultados de pruebas funcionales y la retroalimentación consolidada de Comercial, congelando especificaciones para producción.",
            "Asegurar el seguimiento de fallas de calidad por lote reportadas por Postventa ante las fábricas para impulsar mejoras de diseño o descontinuación oportuna."
          ]
        },
        {
          "proceso": "Desarrollo y evolución del software y de la aplicación de marca",
          "items": [
            "Priorizar el backlog evolutivo de la aplicación móvil y el firmware de los dispositivos según su impacto en la experiencia del usuario y reducción de garantías.",
            "Evaluar periódicamente la dependencia tecnológica de terceros y presentar ante la Junta Directiva la hoja de ruta de software y sus alternativas de desarrollo propio o mixto."
          ]
        },
        {
          "proceso": "Gestión de licencias de marca de terceros",
          "items": [
            "Aprobar las propuestas de colecciones licenciadas, sus volúmenes y su encaje en el presupuesto y la grilla anual de lanzamientos.",
            "Velar por el cumplimiento estricto de las guías y aprobaciones escritas de los licenciantes en artes, muestras y producción."
          ]
        },
        {
          "proceso": "Planificación del portafolio comercial y depuración del surtido",
          "items": [
            "Evaluar con los fabricantes la factibilidad, costos y tiempos de sustitutos o mejoras de referencias en producción dentro del Comité Comercial.",
            "Asegurar el cierre retrospectivo de cada lanzamiento comparando el costo de desarrollo frente al desempeño comercial real."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Entregar oportunamente a la Dirección de Compras las especificaciones listas para producción y a Mercadeo el concepto, atributos y argumentos del producto listo para lanzar.",
            "Integrar el Comité Directivo y el Comité Comercial, y participar en los comités ampliados de Calidad, Gobierno del Dato e IA y Finanzas y Riesgos.",
            "Dirigir, desarrollar y evaluar a las gerencias corporativas de Desarrollo y Calidad de Productos y de Innovación y Tecnología de Productos."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Industrial, Ingeniería Electrónica, Diseño Industrial, Administración o carrera afín, y maestría en Gestión de Producto, Innovación o Administración de Empresas (MBA).",
        "experiencia": "Más de 15 años en desarrollo de productos de electrónica de consumo, gestión de portafolio y manufactura tercerizada en Asia, incluyendo 5 años o más en posiciones directivas de innovación, calidad o marca propia.",
        "habilidades": [
          "Desarrollo integral de producto (hardware, electrónica de consumo, firmware y aplicaciones móviles)",
          "Sourcing técnico, homologación de fábricas internacionales, gestión de moldes y aseguramiento de calidad",
          "Gestión de portafolio, licencias de marca de terceros, propiedad intelectual y presupuestos de I+D",
          "Excel intermedio",
          "Odoo (ERP): básico (consulta)",
          "Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a investigación de tendencias y evaluación de producto: intermedio",
          "Inglés: avanzado (negociación técnica y comercial con fábricas y licenciantes internacionales)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Excepcional",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Presidencia y Junta Directiva",
          "Comité Directivo, Comité Comercial y Comité de R&D",
          "Direcciones Corporativas de Comercial, Diseño y Estrategia de Marca, Compras y Finanzas",
          "Gerencias Corporativas de Desarrollo y Calidad de Productos, Innovación y Tecnología de Productos, Mercadeo, Postventa y PMO"
        ],
        "externas": [
          "Fábricas y desarrolladores de hardware, firmware y software en origen internacional",
          "Empresas licenciantes de marcas y propiedades intelectuales de terceros",
          "Laboratorios de certificación técnica, agencias de diseño industrial y consultores jurídicos de propiedad intelectual"
        ]
      },
      "marco_normativo": [
        "Normas técnicas de seguridad eléctrica, certificaciones de electrónica de consumo y etiquetado vigentes en los países de destino",
        "Acuerdos de confidencialidad, propiedad industrial, contratos de manufactura y licencias de marcas de terceros",
        "Políticas internas de calidad, desarrollo de producto, compras y manejo de muestras de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel; exposición eventual a entornos fabriles en visitas internacionales.",
        "Psicosociales": "Alta responsabilidad por resultados de lanzamientos y calidad del portafolio, jornadas extendidas, coordinación en distintos husos horarios y viajes internacionales frecuentes.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantalla y traslados aéreos prolongados."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Director de Innovación y Desarrollo de Productos» (código 6012). El catálogo V6 lo ubica en la familia «Comercial (Mayoreo / KAM / Cubitt)», pero en la estructura To-Be (estructura-tobe-datos.js) constituye una Dirección Corporativa independiente que reporta directamente a la Presidencia · CEO.",
        "En el manual To-Be (Macro 3 y proceso 2.4) corresponde al rol de «Director(a) de Marca Propia (Cubitt)».",
        "Sus dos reportes directos en la estructura To-Be («Gerente Corporativo(a) de Desarrollo y Calidad de Productos» y «Gerente Corporativo(a) de Innovación y Tecnología de Productos») aún no tienen código asignado en el catálogo V6; validar su incorporación o cobertura interina."
      ]
    },
    "gerente-corporativo-comercial": {
      "denominacion": "Gerente Corporativo(a) Comercial",
      "nombre_v6": "Gerente Comercial",
      "codigo": "5011",
      "escalon": "Gerente",
      "apellido": "Corporativo",
      "familias": [
        "Comercial (Mayoreo / KAM / Cubitt)"
      ],
      "unidad": "Ventas · Gerencia Corporativa de Ventas al Mayor",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) Corporativo(a) Comercial",
      "supervisa_a": [
        "Gerente de Unidad de Negocio de Ventas al Mayor",
        "Gerente de Unidad de Negocio de Retail",
        "Gerente de Unidad de Negocio de E-commerce y Growth",
        "Gerente de Unidad de Negocio de Postventa"
      ],
      "objetivo": "Dirigir la estrategia regional de ventas al mayor y el gobierno de la política comercial del canal en todos los países y mercados de exportación de Grupo Kenex, asegurando el cumplimiento del forecast consolidado, la rentabilidad de precios y comisiones, la expansión de cuentas regionales y el desempeño sostenido de las gerencias comerciales país.",
      "responsabilidades": [
        {
          "proceso": "Planificación comercial anual y trimestral",
          "items": [
            "Definir la base histórica y los supuestos de crecimiento anual por país y marca para iniciar el ciclo de planificación del canal mayorista.",
            "Analizar las brechas entre los objetivos corporativos y los forecasts avalados por los países, consolidar el plan comercial regional para el Comité Comercial y ajustarlo trimestralmente."
          ]
        },
        {
          "proceso": "Segmentación de clientes y gobierno de política comercial",
          "items": [
            "Actualizar periódicamente la segmentación regional de clientes mayoristas según capacidad de compra, tipología de canal y comportamiento histórico.",
            "Estructurar la matriz regional de aprobación de descuentos y proponer el esquema homologado de comisiones para su aprobación integrada en el Comité Comercial."
          ]
        },
        {
          "proceso": "Inteligencia de mercado y análisis competitivo",
          "items": [
            "Establecer el calendario regional de levantamiento de sell-out y precios competitivos y analizar participación de marca, rangos de precio y brechas de surtido por mercado.",
            "Consolidar trimestralmente el informe regional de inteligencia comercial con oportunidades priorizadas para la Dirección Comercial y el Comité Comercial."
          ]
        },
        {
          "proceso": "Definición de la política de precios y de márgenes por mercado",
          "items": [
            "Analizar costos aterrizados, márgenes y precios de referencia de la competencia en cada mercado mayorista para proponer listas de precios sostenibles de marca propia.",
            "Asegurar la publicación oportuna en el ERP de las listas vigentes y la disponibilidad semanal de precios para los clientes del canal mayorista."
          ]
        },
        {
          "proceso": "Aprobación comercial del pedido",
          "items": [
            "Evaluar y decidir la aprobación de pedidos internacionales y de cuentas regionales que superan el umbral de autoridad local, verificando margen, crédito y reparto equilibrado de referencias de asignación limitada."
          ]
        },
        {
          "proceso": "Gestión de venta puntual de alto volumen y promociones tácticas",
          "items": [
            "Identificar, dimensionar y negociar directamente acuerdos de alto volumen y campañas tácticas con grandes cadenas y supermercados, sometiéndolos a aprobación del Comité Comercial.",
            "Monitorear la salida real de cada campaña de alto volumen frente a lo comprometido y cerrar su evaluación comercial para dimensionar ciclos futuros."
          ]
        },
        {
          "proceso": "Gestión de línea blanca / marca privada",
          "items": [
            "Atender solicitudes de fabricación bajo marca privada de clientes estratégicos, articulando diseño con Desarrollo de Productos y cotización con Compras hasta el cierre de la proforma firmada."
          ]
        },
        {
          "proceso": "Consolidación del desempeño comercial regional y ajuste del plan",
          "items": [
            "Consolidar mensualmente el desempeño comercial del canal mayorista por país, marca y familia, presentando la lectura ejecutiva a la Dirección Comercial y la Junta.",
            "Asegurar la trazabilidad regional de la demanda no atendida y las preventas contra tránsito como insumo para la planificación de compras."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Atender y desarrollar la cartera de distribuidores mayoristas en mercados regionales sin operación propia despachados desde Panamá.",
            "Evaluar solicitudes de mobiliario y material POP de alto impacto contra retorno comercial proyectado antes de su aprobación financiera.",
            "Dirigir, desarrollar y evaluar el desempeño de los Gerentes Comerciales país, homologando mejores prácticas de gestión B2B."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Mercadeo, Comercio Internacional, Economía o carrera afín, y posgrado (especialización o maestría) en Dirección Comercial, Mercadeo o Gerencia.",
        "experiencia": "De 10 a 15 años en gestión comercial B2B, cuentas clave y distribución regional, incluyendo 5 años o más dirigiendo equipos comerciales multipaís en consumo masivo o electrónica.",
        "habilidades": [
          "Estrategia comercial B2B, gestión de distribuidores internacionales y negociación con grandes cadenas",
          "Planificación comercial, forecast de ventas, segmentación de clientes y políticas de precios y comisiones",
          "Análisis de márgenes, costos aterrizados, sell-out y rentabilidad por cuenta y mercado",
          "Excel intermedio",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a análisis comercial y proyecciones: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Excepcional",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa Comercial y Comité Comercial",
          "Gerentes Comerciales país",
          "Direcciones Corporativas de Compras, Cadena de Suministro, Innovación y Desarrollo de Productos y Finanzas",
          "Gerencias Corporativas de Mercadeo, Cuentas Clave y Trade, Visual Merchandising y Postventa"
        ],
        "externas": [
          "Distribuidores mayoristas regionales en Centroamérica, el Caribe y mercados de exportación",
          "Directivos de grandes cadenas, supermercados y cuentas regionales",
          "Clientes de proyectos de marca privada y venta puntual de alto volumen"
        ]
      },
      "marco_normativo": [
        "Políticas comerciales, de precios, descuentos, crédito, comisiones y asignación de inventario de Grupo Kenex",
        "Normativa de comercio exterior, acuerdos comerciales regionales y condiciones de exportación desde zona franca",
        "Contratos de distribución mayorista, confidencialidad y protección al consumidor aplicables"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por metas regionales de venta y margen, jornadas extendidas, negociaciones complejas y viajes frecuentes entre países.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantalla y traslados frecuentes."
      },
      "notas": [
        "Los códigos V6 5011 (Gerencia Corporativa) y 4510 (Gerencia) comparten la denominación literal «Gerente Comercial» en el catálogo V6; se redactan como dos cargos distintos diferenciados por código, apellido («Corporativo» vs. «País») y alcance regional vs. local.",
        "En estructura-tobe-datos.js corresponde a la conducción corporativa de Ventas / Gerencia de Unidad de Negocio de Ventas al Mayor; en el manual To-Be (Macros 2 y 8) agrupa las responsabilidades de «Gerente Regional Comercial (Mayoreo)» y «Director(a) Comercial Mayorista (Cubitt)».",
        "Validar con el equipo si las gerencias país de Retail y E-Commerce reportarán a futuro a una Gerencia Corporativa de Ventas separada o directamente a la Dirección Comercial."
      ]
    },
    "gerente-comercial": {
      "denominacion": "Gerente Comercial",
      "nombre_v6": "Gerente Comercial",
      "codigo": "4510",
      "escalon": "Gerente",
      "apellido": "País",
      "familias": [
        "Comercial (Mayoreo / KAM / Cubitt)"
      ],
      "unidad": "Ventas al Mayor · gerencia país dentro de Ventas",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Unidad de Negocio de Ventas al Mayor",
      "supervisa_a": [
        "Supervisor(a) Comercial",
        "Coordinador(a) Comercial"
      ],
      "objetivo": "Dirigir la operación comercial del canal mayorista y de cuentas clave en su país de responsabilidad, asegurando el cumplimiento de cuotas y márgenes, la aplicación disciplinada de las políticas de precios y crédito, la aprobación oportuna de pedidos y acuerdos comerciales, la salud de la cartera y el desarrollo del equipo comercial local.",
      "responsabilidades": [
        {
          "proceso": "Planificación comercial anual y trimestral",
          "items": [
            "Construir el forecast de ventas al mayor del país por marca y cliente con los insumos de cartera de la fuerza de ventas, validarlo en el país y sostener su cumplimiento.",
            "Desplegar las cuotas mensuales, trimestrales y anuales aprobadas a cada integrante del equipo junto con el calendario comercial del canal."
          ]
        },
        {
          "proceso": "Segmentación de clientes y gobierno de política comercial",
          "items": [
            "Proponer ajustes locales a listas de precios, descuentos y condiciones crediticias con base en el comportamiento competitivo de su plaza.",
            "Asegurar que la política comercial aprobada quede cargada en el ERP, comunicada a la fuerza de ventas con su matriz de aprobación y distribuida oportunamente a los clientes."
          ]
        },
        {
          "proceso": "Envío de disponibilidad y oferta comercial recurrente",
          "items": [
            "Definir semanalmente el portafolio ofertado por tipología de cliente y las prioridades comerciales de rotación, arribos y lanzamientos.",
            "Garantizar la disciplina del envío regular de disponibilidad en la fecha acordada en todo el mercado local."
          ]
        },
        {
          "proceso": "Aprobación comercial del pedido",
          "items": [
            "Revisar cada pedido local verificando margen frente a lista vigente, descuento autorizado, estado de cartera y reparto equilibrado de referencias de asignación limitada.",
            "Otorgar las autorizaciones de preparación y facturación en el ERP y clasificar la prioridad de despacho bajo criterios compartidos con almacén y tráfico."
          ]
        },
        {
          "proceso": "Gestión de cuentas clave y grandes superficies (KAM)",
          "items": [
            "Aprobar antes de su firma los acuerdos anuales y calendarios comerciales con cuentas clave y grandes superficies dentro de su nivel de autoridad.",
            "Revisar trimestralmente el desempeño real de cada acuerdo clave frente a compromisos de compra, apoyos entregados y campañas ejecutadas."
          ]
        },
        {
          "proceso": "Gestión de franquicias Casio",
          "items": [
            "Decidir la calificación de prospectos de franquicia y negociar y formalizar los contratos con condiciones de royalty, compra mínima, estándar de imagen y entrega de datos de venta.",
            "Reevaluar cada franquicia al vencimiento contractual para decidir su renovación o cierre con base en resultados y cumplimiento de marca."
          ]
        },
        {
          "proceso": "Cobranza comercial y conciliación multi-instrumento",
          "items": [
            "Revisar semanalmente la cartera por cobrar con el equipo comercial y decidir la suspensión de crédito de clientes con morosidad o incumplimiento reiterado.",
            "Aprobar las solicitudes locales de devoluciones comerciales verificando motivo, respaldo e impacto antes de su recepción logística y emisión de nota de crédito."
          ]
        },
        {
          "proceso": "Cálculo, aprobación y pago de comisiones",
          "items": [
            "Aplicar la tabla vigente de comisiones sobre las facturas confirmadas como cobradas por Administración y consolidar el reporte mensual del equipo comercial para validación y pago."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Aprobar cotizaciones de venta corporativa dentro de su umbral y autorizar el alta de clientes nuevos en el ERP con la lista de precios y condición crediticia asignadas.",
            "Enviar el reporte semanal de desempeño, proyección de cierre y temas pendientes a la Gerencia Corporativa Comercial.",
            "Dirigir, desarrollar y evaluar al Supervisor Comercial y al Coordinador Comercial del país."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Mercadeo, Comercio Internacional o carrera afín, y posgrado (especialización o maestría) en Dirección Comercial, Mercadeo o Gerencia.",
        "experiencia": "De 10 a 15 años en ventas B2B, distribución mayorista y gestión de cuentas clave, incluyendo 5 años o más dirigiendo equipos comerciales de país en empresas de distribución o electrónica.",
        "habilidades": [
          "Gestión comercial mayorista, negociación con cuentas clave, franquicias y grandes superficies",
          "Control de márgenes, políticas de precios, crédito, cobranza comercial y esquemas de comisiones",
          "Planificación de cuotas, análisis de sell-out y seguimiento de cartera en ERP",
          "Excel intermedio",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a análisis de cartera y desempeño comercial: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos responsables de un subproceso",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia Corporativa Comercial y Gerencia País (donde exista)",
          "Supervisión Comercial y Coordinación Comercial del canal mayorista",
          "Gerencias país de Administración y Finanzas, Tesorería, Operaciones y Logística y Mercadeo",
          "Coordinación de Visual Merchandising país y Postventa"
        ],
        "externas": [
          "Propietarios y gerentes de compra de distribuidores mayoristas, cadenas y grandes superficies",
          "Franquiciados de marca representada y prospectos comerciales del país",
          "Clientes corporativos de alto volumen"
        ]
      },
      "marco_normativo": [
        "Políticas comerciales, listas de precios, matriz de descuentos, crédito y comisiones de Grupo Kenex",
        "Normativa mercantil, de facturación, protección al consumidor y contratos de franquicia vigente en el país",
        "Lineamientos internos de control crediticio, devoluciones y confidencialidad comercial"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel y desplazamientos urbanos a clientes.",
        "Psicosociales": "Alta responsabilidad por cumplimiento de cuotas y recaudo del país, jornadas extendidas, negociaciones comerciales exigentes y viajes locales.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantalla y traslados frecuentes en vehículo."
      },
      "notas": [
        "Comparte la denominación literal «Gerente Comercial» en el catálogo V6 con el código 5011 (Gerencia Corporativa); este código (4510) corresponde al nivel Gerencia País de Ventas al Mayor.",
        "En el manual To-Be (Macro 8 y Macro 2) corresponde al rol de «Gerente Comercial (País / Canal)» en el canal mayorista."
      ]
    },
    "supervisor-comercial": {
      "denominacion": "Supervisor(a) Comercial",
      "nombre_v6": "Supervisor Comercial",
      "codigo": "4010",
      "escalon": "Supervisor(a)",
      "apellido": "País",
      "familias": [
        "Comercial (Mayoreo / KAM / Cubitt)"
      ],
      "unidad": "Ventas al Mayor · supervisión comercial país",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente Comercial",
      "supervisa_a": [
        "Ejecutivo(a) Comercial II",
        "Ejecutivo(a) Comercial",
        "Promotor(a) de Ventas"
      ],
      "objetivo": "Supervisar la ejecución operativa en campo y en cartera de los ejecutivos comerciales y promotores de ventas del canal mayorista en el país, asegurando el cumplimiento de rutas, la disciplina en la carga de pedidos y preventas en el ERP, la activación efectiva en puntos de venta, el seguimiento de cobranza y el logro de metas individuales del equipo.",
      "responsabilidades": [
        {
          "proceso": "Envío de disponibilidad y oferta comercial recurrente",
          "items": [
            "Supervisar que todos los ejecutivos envíen en la fecha establecida la disponibilidad vigente a sus clientes activos según las prioridades definidas por la Gerencia Comercial.",
            "Verificar el registro sistemático de los motivos de no compra para alimentar el diagnóstico semanal de precios, surtido y demanda."
          ]
        },
        {
          "proceso": "Toma y montaje del pedido en Odoo",
          "items": [
            "Supervisar la conversión inmediata de presupuestos en órdenes de venta para proteger la reserva de inventario y evitar pérdidas de venta por demoras administrativas.",
            "Verificar la correcta gestión y documentación de remanentes, preventas contra tránsito y solicitudes de demanda no atendida."
          ]
        },
        {
          "proceso": "Gestión de cuentas clave y grandes superficies (KAM)",
          "items": [
            "Supervisar el cumplimiento de las frecuencias de visita por tipología de cuenta y la revisión semanal de sell-out y cobertura de inventario en los puntos clave.",
            "Verificar que la asignación de promotores en punto de venta corresponda a tiendas con existencia activa y campañas vigentes."
          ]
        },
        {
          "proceso": "Prospección y apertura de nuevo cliente",
          "items": [
            "Monitorear el embudo de prospección y reactivación de clientes dormidos, acompañando en campo la calificación y negociación de cuentas prioritarias.",
            "Verificar la ejecución del plan de expansión en puntos de venta de clientes recién incorporados tras el cierre del primer pedido."
          ]
        },
        {
          "proceso": "Gestión de mobiliario, POP y activaciones en punto de venta",
          "items": [
            "Verificar en campo la instalación y mantenimiento adecuado de exhibidores, mobiliario y material POP en clientes mayoristas y cadenas.",
            "Supervisar la ejecución de activaciones promocionales por parte de los promotores y reportar desviaciones de exhibición o faltantes."
          ]
        },
        {
          "proceso": "Cobranza comercial y conciliación multi-instrumento",
          "items": [
            "Dar seguimiento diario a la gestión de cobros de cada ejecutivo y verificar la carga oportuna de comprobantes de pago en el ERP.",
            "Preparar y consolidar los casos de cartera vencida o pedidos retenidos para la sesión semanal de revisión con la Gerencia Comercial."
          ]
        },
        {
          "proceso": "Reportería comercial y toma de decisión basada en data",
          "items": [
            "Revisar semanalmente el tablero de cumplimiento de cuota, conversión, cartera y cobertura de cada ejecutivo y promotor, aplicando acciones correctivas operativas inmediatas."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Asignar zonas, carteras y rutas semanales, equilibrando la carga operativa entre ejecutivos comerciales y promotores de ventas.",
            "Acompañar visitas en campo, capacitar en producto y técnicas de venta consultiva y evaluar el desempeño del personal a su cargo."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Mercadeo, Comercio o carrera afín, y especialización o certificación en Dirección de Fuerza de Ventas, Trade Marketing o Gestión Comercial.",
        "experiencia": "De 7 a 10 años en ventas consultivas B2B, distribución mayorista o cuentas clave, incluyendo 3 años o más conduciendo equipos comerciales en campo y promotores.",
        "habilidades": [
          "Supervisión de fuerza de ventas B2B, gestión de rutas, cuotas e indicadores comerciales",
          "Técnicas de venta consultiva, negociación en campo, trade marketing y control de exhibición",
          "Control operativo de pedidos, preventas, crédito y seguimiento de cobranza",
          "Excel intermedio",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a seguimiento comercial: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un equipo responsable de una función",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia Comercial país",
          "Ejecutivos Comerciales II, Ejecutivos Comerciales y Promotores de Ventas",
          "Coordinación Comercial del canal mayorista",
          "Equipos locales de Logística y Bodega, Administración y Cobranzas, Visual Merchandising y Postventa"
        ],
        "externas": [
          "Compradores, encargados de piso y gerentes de clientes mayoristas y cadenas",
          "Prospectos comerciales durante visitas conjuntas en campo"
        ]
      },
      "marco_normativo": [
        "Políticas comerciales, listas de precios, condiciones de crédito y protocolo de atención B2B de Grupo Kenex",
        "Normas de seguridad vial y lineamientos operativos de acceso a puntos de venta de terceros",
        "Políticas internas de conducta comercial, uso de herramientas digitales y confidencialidad"
      ],
      "riesgos_laborales": {
        "Físicos": "Desplazamientos frecuentes en calle y tránsito vehicular, cambios de temperatura, iluminación inadecuada en oficina y caídas al mismo nivel en visitas a clientes.",
        "Psicosociales": "Presión por metas mensuales de venta y recaudo del equipo, manejo de objeciones de clientes y jornadas variables por visitas en campo.",
        "Disergonómicos": "Traslados prolongados en vehículo, bipedestación durante recorridos comerciales y uso continuo de computadora y dispositivos móviles."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Supervisor Comercial» (código 4010, escalón Supervisor(a)). Se aplica la forma inclusiva «Supervisor(a) Comercial».",
        "En el manual To-Be (Macro 8) las funciones de supervisión diaria de la fuerza de ventas aparecen consolidadas en «Gerente Comercial (País / Canal)» y «Líder de Punto de Venta»; esta descripción separa la supervisión operativa en campo para que la Gerencia Comercial concentre gobierno de márgenes, aprobaciones y acuerdos estratégicos."
      ]
    },
    "coordinador-comercial": {
      "denominacion": "Coordinador(a) Comercial",
      "nombre_v6": "Coordinador Comercial",
      "codigo": "3510",
      "escalon": "Coordinador(a) I",
      "apellido": "País",
      "familias": [
        "Comercial (Mayoreo / KAM / Cubitt)",
        "E-commerce y Ventas Web"
      ],
      "unidad": "Comercial (Mayoreo / KAM / Cubitt) · E-commerce y Ventas Web",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Según unidad (ver matices)",
      "reporta_por_unidad": {
        "Comercial (Mayoreo / KAM / Cubitt)": "Gerente Comercial",
        "E-commerce y Ventas Web": "Gerente de E-Commerce"
      },
      "supervisa_a": [
        "Asistente Comercial"
      ],
      "objetivo": "Coordinar los procesos operativos, administrativos y de soporte comercial de su canal en el país, asegurando la correcta ejecución de campañas, la trazabilidad de pedidos, la calidad de los registros en los sistemas del grupo, la articulación con áreas internas y la conducción diaria del equipo de apoyo comercial para sostener la continuidad y los resultados de venta.",
      "responsabilidades": [
        {
          "proceso": "Planificación del calendario promocional y de campañas comerciales",
          "items": [
            "Coordinar operativamente la preparación y puesta en marcha de las promociones y campañas aprobadas en su canal, verificando vigencia de precios, disponibilidad de surtido y piezas requeridas.",
            "Recopilar y entregar a la gerencia los indicadores operativos de desempeño al cierre de cada campaña para evaluar su efectividad."
          ]
        },
        {
          "proceso": "Inteligencia de mercado y análisis competitivo",
          "items": [
            "Consolidar periódicamente la información de precios de la competencia, sell-out y comportamiento de demanda levantada en su canal para alimentar el análisis comercial.",
            "Alertar a la gerencia sobre brechas de disponibilidad, quiebres recurrentes o movimientos promocionales relevantes del mercado."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Planificar, asignar y verificar las actividades diarias de los Asistentes Comerciales a su cargo, formando y evaluando su desempeño operativo.",
            "Articular con Operaciones y Logística, Administración, Sistemas y Mercadeo la resolución oportuna de incidencias de pedidos, entregas, precios o catálogos.",
            "Velar por la exactitud, actualización y resguardo de la información comercial registrada en Odoo, Lark y tableros operativos."
          ]
        }
      ],
      "matices": [
        {
          "unidad": "Comercial (Mayoreo / KAM / Cubitt)",
          "codigo": "3510",
          "reporta_a": "Gerente Comercial",
          "responsabilidades": [
            {
              "proceso": "Gestión de franquicias Casio",
              "items": [
                "Captar prospectos de franquicia, abrir expedientes y evaluarlos contra los criterios de ubicación, superficie, inversión y capacidad operativa exigidos por la marca.",
                "Entregar el paquete de activación, coordinar el montaje de imagen con Visual Merchandising, formar al personal del franquiciado en producto y gestionar solicitudes de apoyo ante la marca.",
                "Sostener el ciclo periódico de seguimiento, recepción de ventas y reposición de franquicias activas, y ejecutar el cierre formal y recuperación de material de marca cuando un punto no renueva."
              ]
            },
            {
              "proceso": "Gestión de preventa contra tránsito y demanda no cumplida",
              "items": [
                "Coordinar con Logística el estatus actualizado de contenedores en tránsito para respaldar las fechas comprometidas en preventas del canal mayorista.",
                "Consolidar y auditar el registro de solicitudes de demanda no atendida para remitirlo a la planificación de compras."
              ]
            },
            {
              "proceso": "Gestión de mobiliario, POP y activaciones en punto de venta",
              "items": [
                "Gestionar los expedientes de solicitud de mobiliario y material POP entre fuerza de ventas, Administración y Visual Merchandising, controlando plazos de producción e instalación."
              ]
            },
            {
              "proceso": "Reportería comercial y toma de decisión basada en data",
              "items": [
                "Consolidar semanalmente los reportes operativos de pedidos, entregas, devoluciones y cartera del canal mayorista como insumo para la gestión de la Gerencia Comercial."
              ]
            }
          ]
        },
        {
          "unidad": "E-commerce y Ventas Web",
          "codigo": "3510",
          "reporta_a": "Gerente de E-Commerce",
          "responsabilidades": [
            {
              "proceso": "Gestión operativa de sitios propios Shopify",
              "items": [
                "Coordinar la carga y actualización de catálogo, precios, disponibilidad, banners de campaña y reglas de envío en los sitios web propios verificando consistencia con el ERP.",
                "Reportar a Sistemas incidencias técnicas de pasarelas de pago o integraciones logísticas que afecten la conversión en línea."
              ]
            },
            {
              "proceso": "Gestión operativa de marketplaces LATAM",
              "items": [
                "Coordinar la gestión diaria de órdenes entrantes en marketplaces, verificando el cruce contra Odoo para descartar cancelaciones y asegurar el cumplimiento de tiempos de respuesta.",
                "Ejecutar operativamente la participación aprobada en campañas promocionales y fechas especiales de cada marketplace."
              ]
            },
            {
              "proceso": "Venta asistida por chat multiplataforma",
              "items": [
                "Supervisar la atención comercial en canales de mensajería y redes sociales, verificando uso de listas vigentes, registro de pedidos en Odoo y tasas de conversión del equipo."
              ]
            },
            {
              "proceso": "Servicio al cliente digital pre y postventa",
              "items": [
                "Coordinar la respuesta oportuna de consultas pre y postventa, actualizar plantillas y criterios de uso de herramientas de IA y asegurar el escalamiento de garantías técnicas a Postventa."
              ]
            },
            {
              "proceso": "Planificación de temporadas altas y capacidad operativa",
              "items": [
                "Coordinar turnos, refuerzos temporales de chat y soporte administrativo de pedidos durante campañas masivas y temporadas de alta demanda digital."
              ]
            }
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Mercadeo, Comercio Internacional, Comunicación o carrera afín.",
        "experiencia": "De 5 a 7 años en coordinación comercial, operaciones de ventas B2B, franquicias o gestión de comercio electrónico, incluyendo 1 a 2 años conduciendo equipos de apoyo comercial.",
        "habilidades": [
          "Gestión operativa comercial, control de pedidos, campañas, catálogos y seguimiento de indicadores",
          "Administración de franquicias, material POP y soporte a fuerza de ventas (en canal Mayoreo)",
          "Gestión operativa de tiendas web (Shopify), marketplaces y CRM de chats (en canal E-commerce)",
          "Excel intermedio",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a análisis comercial y servicio digital: intermedio",
          "Inglés: intermedio (en Mayoreo) o básico deseable (en E-commerce)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un equipo responsable de una función",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia Comercial país o Gerencia de E-Commerce (según unidad)",
          "Asistentes Comerciales y, según canal, Supervisión Comercial o Asesores de Ventas Web",
          "Equipos de Operaciones y Logística, Visual Merchandising, Mercadeo, Administración, Tesorería, Postventa y Sistemas"
        ],
        "externas": [
          "Franquiciados, prospectos de franquicia y clientes mayoristas (en Mayoreo)",
          "Operadores de marketplaces, plataformas digitales y clientes finales en casos escalados (en E-commerce)"
        ]
      },
      "marco_normativo": [
        "Políticas comerciales, de precios, promociones, franquicias y servicio al cliente de Grupo Kenex",
        "Términos de servicio, estándares de desempeño y políticas comerciales de marketplaces y marcas representadas",
        "Normativa de protección al consumidor, comercio electrónico y protección de datos vigente en cada país"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel y desplazamientos ocasionales a puntos de venta o bodega.",
        "Psicosociales": "Carga mental por cumplimiento de plazos comerciales, campañas masivas, tiempos de respuesta en plataformas digitales y atención de incidencias simultáneas.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado, pantalla y dispositivos móviles, y traslados eventuales."
      },
      "riesgos_nota": "En «Comercial (Mayoreo / KAM / Cubitt)» el rol incluye visitas ocasionales a puntos de venta y franquicias; en «E-commerce y Ventas Web» predomina el trabajo intensivo en oficina frente a pantalla con picos de presión durante temporadas comerciales altas.",
      "notas": [
        "Cargo compartido del catálogo V6 (código 3510, nombre literal «Coordinador Comercial») entre «Comercial (Mayoreo / KAM / Cubitt)» y «E-commerce y Ventas Web». Ambos matices quedan incorporados en esta ficha.",
        "En Mayoreo asume el rol dueño del proceso «Gestión de franquicias Casio» (Macro 8) y la coordinación operativa de soporte comercial. En E-commerce asume la coordinación comercial de tiendas web, marketplaces y chat; validar con el equipo la frontera operativa exacta frente a «Supervisor(a) de Operaciones» (4011) en bodega web y última milla.",
        "En E-commerce los Asesores de Ventas Web (1010) reportan también a este cargo según la línea de reporte compartida; validar si `supervisa_a` debe diferenciarse por unidad en el aplicativo."
      ]
    },
    "ejecutivo-comercial-ii": {
      "denominacion": "Ejecutivo(a) Comercial II",
      "nombre_v6": "Ejecutivo Comercial II",
      "codigo": "2511",
      "escalon": "Analista II",
      "apellido": null,
      "familias": [
        "Comercial (Mayoreo / KAM / Cubitt)"
      ],
      "unidad": "Ventas al Mayor · cuentas clave (KAM) y cartera estratégica",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Supervisor(a) Comercial",
      "supervisa_a": [],
      "objetivo": "Gestionar con autonomía la cartera de cuentas clave, grandes superficies, cadenas y clientes corporativos asignados, estructurando acuerdos comerciales anuales, planes de exhibición y propuestas de expansión basados en el análisis de sell-out, cobertura y rentabilidad para maximizar el crecimiento sostenido de las marcas de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Gestión de cuentas clave y grandes superficies (KAM)",
          "items": [
            "Tipificar la cartera de cuentas clave asignada y estructurar propuestas comerciales anuales basadas en el desempeño histórico por punto de venta, rotación y oportunidades de portafolio.",
            "Negociar acuerdos comerciales anuales, calendarios de campañas y entrega periódica de data de venta e inventario para aprobación de la Gerencia Comercial.",
            "Analizar semanalmente el sell-out, inventario y semanas de cobertura punto por punto, gestionando reposiciones, rebalanceos entre tiendas de la cadena y venta cruzada.",
            "Desplegar en coordinación con Visual Merchandising y promotoría los planes mensuales de campaña y exhibición en puntos con existencia confirmada."
          ]
        },
        {
          "proceso": "Gestión de venta corporativa",
          "items": [
            "Atender solicitudes de clientes corporativos recurrentes o nuevos y estructurar cotizaciones fuera de lista sobre precio de referencia para aprobación gerencial.",
            "Coordinar el seguimiento de aprobaciones de arte de marcas participantes, personalización con proveedores y facturación hasta la entrega final al cliente corporativo."
          ]
        },
        {
          "proceso": "Gestión de mobiliario, POP y activaciones en punto de venta",
          "items": [
            "Elaborar solicitudes de mobiliario, material POP o activaciones respaldadas en planes de venta y retorno proyectado, renegociando alcances o cofinanciamiento cuando se requiera.",
            "Medir el rendimiento de ventas posterior a la instalación del mobiliario o activación para validar el retorno de la inversión comercial."
          ]
        },
        {
          "proceso": "Planificación comercial anual y trimestral",
          "items": [
            "Analizar la tendencia de compra, estacionalidad y oportunidades abiertas de sus cuentas estratégicas para aportar proyecciones detalladas al forecast comercial del país."
          ]
        },
        {
          "proceso": "Prospección y apertura de nuevo cliente",
          "items": [
            "Identificar, calificar y negociar la apertura de grandes superficies, cadenas y cuentas de alto potencial, diseñando el plan de expansión hacia el resto de sus tiendas tras el primer pedido."
          ]
        },
        {
          "proceso": "Cobranza comercial y conciliación multi-instrumento",
          "items": [
            "Dar seguimiento a la cartera de sus cuentas clave y corporativas, gestionar la resolución de diferencias comerciales y cargar oportunamente los soportes de pago en el ERP."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Levantar y reportar sistemáticamente el sell-out y los precios y promociones de la competencia observados en las cadenas y puntos de venta atendidos.",
            "Orientar técnicamente a los Ejecutivos Comerciales I en el análisis de cartera, preparación de propuestas y negociación consultiva, sin supervisión formal."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Mercadeo, Comercio Internacional, Economía o carrera afín.",
        "experiencia": "De 2 a 4 años en gestión de cuentas clave (KAM), ventas B2B consultivas, negociación con cadenas o grandes superficies y análisis de sell-out.",
        "habilidades": [
          "Gestión de cuentas clave (KAM), negociación de acuerdos anuales y venta corporativa",
          "Análisis de sell-out, cobertura de inventario, rotación por punto de venta y retorno de trade marketing",
          "Gestión de crédito comercial, cobranza B2B y manejo de portafolio de electrónica o consumo masivo",
          "Excel intermedio (tablas dinámicas, análisis de cobertura y presentaciones comerciales)",
          "Odoo (ERP): intermedio",
          "Lark y tableros de gestión (Power BI): básico (lectura de indicadores)",
          "Herramientas de IA aplicadas a análisis comercial y propuestas: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Supervisión Comercial y Gerencia Comercial país",
          "Ejecutivos Comerciales, Promotores de Ventas y Coordinación Comercial",
          "Equipos de Visual Merchandising, Mercadeo (Trade), Creatividad, Administración y Logística"
        ],
        "externas": [
          "Compradores, gerentes de categoría y administradores de grandes superficies y cadenas clave",
          "Responsables de compras de clientes corporativos y proveedores de personalización"
        ]
      },
      "marco_normativo": [
        "Políticas comerciales, listas de precios, matriz de descuentos y condiciones de crédito de Grupo Kenex",
        "Acuerdos comerciales, guías de uso de marca y condiciones de exhibición pactadas con cuentas clave",
        "Normativa mercantil, de facturación y protección al consumidor vigente en el país"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas en oficina, caídas al mismo nivel y exposición al tránsito en desplazamientos frecuentes a oficinas y puntos de venta de clientes.",
        "Psicosociales": "Presión por metas de ventas y cobertura de cuentas clave, negociaciones exigentes y jornadas variables por visitas comerciales.",
        "Disergonómicos": "Posturas sedentarias prolongadas en oficina y vehículo, uso continuo de pantalla y recorridos a pie en grandes superficies."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Ejecutivo Comercial II» (código 2511, escalón Analista II). En el manual To-Be cubre las actividades de mayor autonomía y complejidad del rol «Analista/Ejecutivo(a) Comercial» (gestión KAM, grandes superficies, venta corporativa y propuestas de mobiliario/retorno).",
        "Se diferencia de «Ejecutivo(a) Comercial» (2018, Analista I) por su autonomía en negociación de acuerdos anuales, cuentas clave, venta corporativa y análisis de sell-out por punto."
      ]
    },
    "ejecutivo-comercial": {
      "denominacion": "Ejecutivo(a) Comercial",
      "nombre_v6": "Ejecutivo Comercial",
      "codigo": "2018",
      "escalon": "Analista I",
      "apellido": null,
      "familias": [
        "Comercial (Mayoreo / KAM / Cubitt)"
      ],
      "unidad": "Ventas al Mayor · fuerza de ventas país",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Supervisor(a) Comercial",
      "supervisa_a": [],
      "objetivo": "Ejecutar el ciclo operativo de venta mayorista de su cartera asignada bajo lineamientos establecidos, asegurando el envío puntual de disponibilidad, la carga oportuna de pedidos y preventas en el ERP, la prospección de nuevos clientes, el seguimiento de cobranza y la atención diligente de devoluciones para cumplir su cuota mensual de ventas.",
      "responsabilidades": [
        {
          "proceso": "Envío de disponibilidad y oferta comercial recurrente",
          "items": [
            "Generar desde el ERP y enviar en el día fijado la disponibilidad de inventario, precios vigentes y tránsito confirmado a cada cliente de su cartera.",
            "Acompañar a los clientes durante la semana resolviendo dudas de precios, existencias y reglas de reserva, y registrar sistemáticamente los motivos cuando no se concreta compra."
          ]
        },
        {
          "proceso": "Toma y montaje del pedido en Odoo",
          "items": [
            "Cargar oportunamente las órdenes recibidas en el ERP, corregir errores de formato o datos de cliente y convertir de inmediato presupuestos en órdenes de venta para apartar inventario.",
            "Gestionar el destino de los remanentes sin existencia confirmando fechas de tránsito con Logística o cerrándolos con su motivo registrado."
          ]
        },
        {
          "proceso": "Aprobación comercial del pedido",
          "items": [
            "Solicitar la aprobación comercial del pedido indicando modalidad de pago, descuento según política e instrucciones especiales, sin intervenir en la ejecución física de almacén o despacho.",
            "Resolver con el cliente los ajustes de margen, reparto de referencias o regularización de cartera cuando un pedido es devuelto en la revisión gerencial."
          ]
        },
        {
          "proceso": "Gestión de preventa contra tránsito y demanda no cumplida",
          "items": [
            "Registrar preventas contra contenedores confirmados comprometiendo únicamente la fecha estimada del tránsito y convertirlas en órdenes de venta al arribo de la mercancía.",
            "Registrar todo faltante no cubierto como solicitud de compra asociada al cliente para preservar la visibilidad de la demanda no atendida."
          ]
        },
        {
          "proceso": "Prospección y apertura de nuevo cliente",
          "items": [
            "Prospectar nuevos clientes mayoristas y reactivar clientes dormidos en su zona asignada, calificar el punto de venta y presentar el portafolio y condiciones iniciales.",
            "Documentar los motivos de no cierre con fecha de recontacto y acompañar el cierre del primer pedido una vez formalizada la evaluación crediticia y el alta en el ERP."
          ]
        },
        {
          "proceso": "Cobranza comercial y conciliación multi-instrumento",
          "items": [
            "Dar seguimiento continuo a las facturas vigentes y próximas a vencer de su cartera, emitir recordatorios al cliente y recibir comprobantes en los instrumentos habilitados.",
            "Cargar oportunamente los soportes de pago en el ERP con el detalle necesario para la conciliación contable y la liberación de crédito."
          ]
        },
        {
          "proceso": "Devoluciones y notas de crédito comerciales",
          "items": [
            "Registrar solicitudes de devolución comercial en la plataforma autorizada con detalle de factura, referencia, cantidad y motivo, dando seguimiento hasta la emisión de la nota de crédito."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título de técnico superior universitario o título universitario en Administración, Mercadeo, Comercio o carrera afín.",
        "experiencia": "De 0 a 2 años en ventas B2B, atención de cartera comercial, toma de pedidos o soporte comercial en empresas de distribución o consumo masivo.",
        "habilidades": [
          "Venta consultiva B2B, manejo de catálogos, cotizaciones y seguimiento de cartera de clientes",
          "Registro de pedidos, preventas, devoluciones y soporte de cobranza comercial",
          "Excel intermedio (manejo de listas de disponibilidad, plantillas y seguimiento de cuotas)",
          "Odoo (ERP): intermedio",
          "Lark y tableros de gestión (Power BI): básico",
          "Herramientas de IA para redacción comercial y análisis básico de cartera: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Supervisión Comercial y Gerencia Comercial país",
          "Ejecutivos Comerciales II, Coordinación Comercial y Asistentes Comerciales",
          "Equipos de Logística y Bodega (consulta de tránsitos) y Administración y Cobranzas"
        ],
        "externas": [
          "Clientes mayoristas, comercios minoristas y compradores de su cartera asignada",
          "Prospectos comerciales de su zona"
        ]
      },
      "marco_normativo": [
        "Políticas comerciales, listas de precios vigentes, matriz de descuentos y condiciones de crédito de Grupo Kenex",
        "Procedimientos internos de toma de pedidos, preventas, cobranzas y devoluciones comerciales",
        "Normativa comercial y de protección al consumidor vigente en el país"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas en oficina, caídas al mismo nivel y desplazamientos urbanos para visitas a clientes.",
        "Psicosociales": "Presión por cumplimiento de metas mensuales de venta y cobranza, atención de reclamos de clientes y trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y pantalla, y traslados en ruta comercial."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Ejecutivo Comercial» (código 2018, escalón Analista I). En el manual To-Be ejecuta el ciclo recurrente del rol «Analista/Ejecutivo(a) Comercial» (procesos 8.3 a 8.6, 8.12, 8.15 y 8.16).",
        "Se diferencia de «Ejecutivo(a) Comercial II» (2511) porque gestiona cartera mayorista regular siguiendo políticas y precios vigentes bajo guía de la Supervisión Comercial, sin negociar acuerdos anuales complejos de grandes superficies ni venta corporativa especial."
      ]
    },
    "promotor-de-ventas": {
      "denominacion": "Promotor(a) de Ventas",
      "nombre_v6": "Promotor de ventas",
      "codigo": "1020",
      "escalon": "Apoyo / Asistencial",
      "apellido": null,
      "familias": [
        "Comercial (Mayoreo / KAM / Cubitt)"
      ],
      "unidad": "Ventas al Mayor · promotoría en punto de venta",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Supervisor(a) Comercial",
      "supervisa_a": [],
      "objetivo": "Ejecutar la promotoría, asesoría al comprador y cuidado de la exhibición de las marcas de Grupo Kenex en los puntos de venta de clientes mayoristas y cadenas asignados, impulsando la rotación del producto, manteniendo los estándares de imagen y levantando información oportuna de existencias y competencia en campo.",
      "responsabilidades": [
        {
          "proceso": "Gestión de cuentas clave y grandes superficies (KAM)",
          "items": [
            "Impulsar activamente la venta en los puntos de venta asignados según ruta, abordando a los compradores y demostrando funciones, beneficios y garantías de los productos.",
            "Asesorar al personal del punto de venta del cliente sobre características clave de las colecciones vigentes y lanzamientos para fortalecer la recomendación en piso.",
            "Reportar oportunamente al Supervisor Comercial los resultados diarios de ventas impulsadas e incidencias de operación en el punto asignado."
          ]
        },
        {
          "proceso": "Gestión de mobiliario, POP y activaciones en punto de venta",
          "items": [
            "Mantener limpios, ordenados, visibles y correctamente surtidos los exhibidores, vitrinas y material POP de las marcas en cada tienda visitada.",
            "Ejecutar activaciones promocionales y demostraciones de producto conforme a las indicaciones de la campaña vigente, reportando daños o faltantes de mobiliario."
          ]
        },
        {
          "proceso": "Inteligencia de mercado y análisis competitivo",
          "items": [
            "Verificar y registrar en cada visita el inventario visible en exhibición, quiebres de stock por modelo o color y productos de baja rotación en el punto de venta.",
            "Levantar precios, promociones y exhibiciones de la competencia observados en sala para alimentar los reportes comerciales."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Cumplir estrictamente la ruta asignada, los horarios, el protocolo de imagen, el uniforme y las normas internas de los puntos de venta visitados.",
            "Cuidar los materiales demostrativos, muestras y equipos asignados y enviar evidencias fotográficas y reportes diarios por la plataforma definida."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Bachillerato completo; deseable formación técnica corta o cursos en Ventas, Atención al Cliente o Mercadeo.",
        "experiencia": "De 0 a 2 años en promotoría, impulso de ventas, merchandising en punto de venta o atención al cliente en tiendas o grandes superficies.",
        "habilidades": [
          "Atención al cliente, técnicas básicas de impulso de ventas y demostración de productos electrónicos",
          "Cuidado de exhibición, reposición de anaqueles y manejo de material POP",
          "Registro ordenado de reportes diarios, inventarios visibles y evidencias fotográficas en móvil",
          "Excel básico",
          "Lark: básico (registro de reportes de ruta e incidencias)",
          "Herramientas de IA básicas de consulta de catálogo (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Auxiliares",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "No",
        "Resguardo de documentos": "No"
      },
      "relaciones": {
        "internas": [
          "Supervisión Comercial",
          "Ejecutivos Comerciales II y Ejecutivos Comerciales de las cuentas asignadas",
          "Equipos locales de Visual Merchandising y Mercadeo (activaciones)"
        ],
        "externas": [
          "Consumidores finales y visitantes de grandes superficies y tiendas clientes",
          "Encargados de piso y personal de venta de los clientes mayoristas y cadenas"
        ]
      },
      "marco_normativo": [
        "Protocolo de atención, uso de uniforme, imagen de marca y exhibición de Grupo Kenex",
        "Reglamentos internos de acceso, seguridad y permanencia de los comercios y centros comerciales visitados",
        "Normas básicas de seguridad y salud ocupacional en punto de venta y desplazamientos"
      ],
      "riesgos_laborales": {
        "Biológicos": "Contacto continuo con público general en tiendas y grandes superficies y manipulación frecuente de productos de exhibición.",
        "Físicos": "Caídas por pisos húmedos o escaleras de exhibición, iluminación intensa, ruido ambiental y desplazamientos entre puntos de venta.",
        "Mecánicos": "Golpes y cortes menores al abrir cajas, instalar material POP o reponer exhibidores.",
        "Psicosociales": "Atención continua de público, metas diarias de impulso de ventas y adaptación a múltiples entornos de tiendas clientes.",
        "Disergonómicos": "Bipedestación prolongada durante la jornada, manipulación manual de cajas de material POP y traslados frecuentes."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Promotor de ventas» (código 1020, escalón Apoyo / Asistencial). Se normaliza a forma inclusiva «Promotor(a) de Ventas».",
        "En el manual To-Be (proceso 8.7) se refleja en la función de apoyo «Líder de Punto de Venta / Impulsadores» convocada para impulsar sell-out en cuentas clave con inventario disponible."
      ]
    },
    "asistente-comercial": {
      "denominacion": "Asistente Comercial",
      "nombre_v6": "Asistente Comercial",
      "codigo": "1011",
      "escalon": "Apoyo / Asistencial",
      "apellido": null,
      "familias": [
        "Comercial (Mayoreo / KAM / Cubitt)",
        "E-commerce y Ventas Web"
      ],
      "unidad": "Comercial (Mayoreo / KAM / Cubitt) · E-commerce y Ventas Web",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Según unidad (ver matices)",
      "reporta_por_unidad": {
        "Comercial (Mayoreo / KAM / Cubitt)": "Coordinador(a) Comercial",
        "E-commerce y Ventas Web": "Coordinador(a) Comercial"
      },
      "supervisa_a": [],
      "objetivo": "Ejecutar las tareas de apoyo operativo, documental, administrativo y de seguimiento de pedidos y registros de su canal comercial conforme a los procedimientos vigentes, asegurando la exactitud de los soportes, el orden de los expedientes y la continuidad del flujo operativo para el equipo comercial o de comercio electrónico.",
      "responsabilidades": [
        {
          "proceso": "Inteligencia de mercado y análisis competitivo",
          "items": [
            "Recopilar, transcribir y organizar en plantillas estándar listados de precios, reportes de ventas y soportes comerciales recibidos de clientes o plataformas digitales.",
            "Mantener actualizados catálogos digitales, fichas básicas de referencias y materiales de apoyo requeridos por la Coordinación Comercial."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Registrar, verificar y archivar órdenes, comprobantes, actas y expedientes comerciales en Odoo y Lark siguiendo los controles establecidos.",
            "Apoyar la coordinación administrativa de muestras, envíos internos y solicitudes hacia áreas de soporte, escalando oportunamente cualquier discrepancia de inventario, precio o plazo."
          ]
        }
      ],
      "matices": [
        {
          "unidad": "Comercial (Mayoreo / KAM / Cubitt)",
          "codigo": "1011",
          "reporta_a": "Coordinador(a) Comercial",
          "responsabilidades": [
            {
              "proceso": "Envío de disponibilidad y oferta comercial recurrente",
              "items": [
                "Apoyar la preparación y verificación de archivos de disponibilidad, imágenes de producto y listas vigentes para su envío periódico a clientes mayoristas.",
                "Consolidar el registro operativo de confirmaciones de recepción y motivos de no compra reportados por la fuerza de ventas."
              ]
            },
            {
              "proceso": "Toma y montaje del pedido en Odoo",
              "items": [
                "Verificar la integridad de formatos de pedido y datos maestros de clientes antes de su procesamiento y apoyar el seguimiento administrativo del estatus de órdenes cargadas."
              ]
            },
            {
              "proceso": "Gestión de franquicias Casio",
              "items": [
                "Organizar y actualizar los expedientes documentales de prospectos y franquiciados, registrar reportes de venta recibidos y apoyar la logística de entrega de kits de activación."
              ]
            },
            {
              "proceso": "Gestión de mobiliario, POP y activaciones en punto de venta",
              "items": [
                "Recopilar cotizaciones, actas de entrega y evidencias fotográficas de instalaciones de mobiliario y material POP para el cierre documental de cada solicitud."
              ]
            }
          ]
        },
        {
          "unidad": "E-commerce y Ventas Web",
          "codigo": "1011",
          "reporta_a": "Coordinador(a) Comercial",
          "responsabilidades": [
            {
              "proceso": "Gestión operativa de marketplaces USA",
              "items": [
                "Consolidar e imprimir las órdenes liberadas de los marketplaces conforme a las instrucciones operativas para conformar la cola diaria de preparación.",
                "Apoyar la preparación y despacho de pedidos de marketplaces verificando exactitud de referencias y etiquetas de envío."
              ]
            },
            {
              "proceso": "Preparación, embalaje y escaneo de pedidos e-commerce",
              "items": [
                "Escanear cajas y etiquetas de pedidos preparados cuando el marketplace lo exige y verificar el cumplimiento de requisitos de empaque.",
                "Enviar oportunamente la evidencia fotográfica o notificación de empaque al canal de facturación para continuar el despacho."
              ]
            },
            {
              "proceso": "Facturación fiscal del pedido web",
              "items": [
                "Recibir las facturas fiscales emitidas y enlazadas con sus guías, incorporarlas al pedido correspondiente y sellar la caja lista para despacho."
              ]
            },
            {
              "proceso": "Reposición e inventario del almacén e-commerce",
              "items": [
                "Recibir físicamente los traslados de mercancía enviados desde el almacén principal, verificar cantidades contra guía y registrar su ingreso al inventario del almacén web."
              ]
            }
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Bachillerato completo; deseable formación técnica corta o estudios en curso en Administración, Mercadeo, Comercio o Logística.",
        "experiencia": "De 0 a 2 años en apoyo administrativo comercial, registro de pedidos, manejo documental o asistencia operativa en almacén web.",
        "habilidades": [
          "Registro administrativo de pedidos, archivo documental y verificación de datos de clientes y productos",
          "Manejo operativo de empaque, etiquetado, escaneo y control de recepción de traslados (en E-commerce)",
          "Excel básico",
          "Odoo (ERP) y Lark: básico",
          "Herramientas de IA de apoyo operativo y verificación básica: básico"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Auxiliares",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "No",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Coordinación Comercial (en Mayoreo o E-commerce según unidad)",
          "Ejecutivos Comerciales y Supervisión Comercial (en Mayoreo)",
          "Asesores de Ventas Web, Supervisión de Operaciones, Facturación y Bodega (en E-commerce)"
        ],
        "externas": [
          "Clientes mayoristas y franquiciados (envío administrativo de soportes y catálogos en Mayoreo)",
          "Operadores de courier y transporte de paquetes (entrega documental/paquetes en E-commerce)"
        ]
      },
      "marco_normativo": [
        "Procedimientos internos de gestión documental, pedidos, empaque, facturación e inventarios de Grupo Kenex",
        "Estándares operativos de etiquetado y despacho exigidos por marketplaces y operadores logísticos",
        "Normas básicas de seguridad industrial, orden de archivo y confidencialidad de datos"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina; ruido y calor eventual en áreas de almacén web y despacho.",
        "Mecánicos": "Golpes o cortes menores al manipular cajas, precintos, herramientas de empaque o mercancía apilada en almacén web.",
        "Psicosociales": "Carga operativa por volumen diario de pedidos, cierres de facturación y picos de despacho en campañas comerciales.",
        "Disergonómicos": "Posturas sedentarias prolongadas y uso continuo de pantalla en oficina; levantamiento manual de paquetes y movimientos repetitivos de empaque en almacén web."
      },
      "riesgos_nota": "Los riesgos mecánicos y de manipulación física de mercancía aplican principalmente al ambiente de almacén web en «E-commerce y Ventas Web»; en «Comercial (Mayoreo / KAM / Cubitt)» predomina el ambiente administrativo de oficina.",
      "notas": [
        "Cargo compartido del catálogo V6 (código 1011, nombre literal «Asistente Comercial») entre «Comercial (Mayoreo / KAM / Cubitt)» y «E-commerce y Ventas Web». Ambos matices quedan integrados en esta ficha.",
        "En el manual To-Be de E-commerce (procesos 10.5, 10.9, 10.10 y 10.12) corresponde al rol «Asistente de E-commerce / Almacén Web». Validar si en operaciones con almacén web dedicado reporta al Coordinador Comercial (3510) o al Supervisor de Operaciones (4011)."
      ]
    },
    "gerente-de-ventas": {
      "denominacion": "Gerente de Ventas",
      "nombre_v6": "Gerente de Ventas",
      "codigo": "4521",
      "escalon": "Gerente",
      "apellido": "País",
      "familias": [
        "Retail - Tiendas"
      ],
      "unidad": "Retail · tiendas · gerencia país dentro de Ventas",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Unidad de Negocio de Retail",
      "supervisa_a": [
        "Gerente de Tienda"
      ],
      "objetivo": "Dirigir la operación comercial, el cumplimiento de metas, el abastecimiento, los estándares de exhibición y servicio, y la gestión de los equipos de todas las tiendas y kioscos propios del país, asegurando la rentabilidad por punto de venta, la confiabilidad de cierres e inventarios y la ejecución disciplinada de aperturas y remodelaciones.",
      "responsabilidades": [
        {
          "proceso": "Planificación comercial retail y forecast por tienda",
          "items": [
            "Proponer los ajustes locales al forecast regional por tienda incorporando estacionalidad, eventos del país y aperturas previstas.",
            "Comunicar oportunamente las metas mensuales aprobadas a cada Gerente de Tienda y asegurar su seguimiento continuo."
          ]
        },
        {
          "proceso": "Torre de control retail regional y consolidación de KPIs",
          "items": [
            "Verificar el registro diario oportuno de las ventas de todas las tiendas del país y analizar el tablero de desempeño frente a metas, ticket promedio y conversión.",
            "Definir e implementar planes correctivos inmediatos para cada punto de venta que presente rezago en ventas, conversión o cobertura."
          ]
        },
        {
          "proceso": "Reposición de tiendas y kioscos",
          "items": [
            "Ajustar el sugerido semanal de reposición según la capacidad física de exhibición y el patrón de demanda local de cada tienda o kiosco.",
            "Validar el pedido consolidado del país dentro de su umbral de autoridad y elevar a aprobación corporativa los volúmenes que lo superen."
          ]
        },
        {
          "proceso": "Transferencias entre tiendas dentro del país",
          "items": [
            "Autorizar y registrar en el ERP las transferencias de inventario entre tiendas del país para capturar ventas concretas y optimizar la rotación del surtido."
          ]
        },
        {
          "proceso": "Cierre de caja y consolidación diaria de ventas por tienda",
          "items": [
            "Revisar el consolidado diario de facturación y ventas de todas las tiendas del país, investigando con Sistemas cualquier discrepancia antes de aceptar el cierre.",
            "Mantener actualizado el registro histórico diario de resultados retail para el análisis comparativo de indicadores."
          ]
        },
        {
          "proceso": "Supervisión y visitas periódicas a tiendas",
          "items": [
            "Planificar y ejecutar rutas semanales de visita a todas las tiendas para verificar exhibición, protocolo de servicio, uniforme, sistemas, cámaras y estado locativo.",
            "Documentar actas de hallazgos con responsables y plazos, dar seguimiento a las autoauditorías vencidas y conducir la reunión semanal con Gerentes de Tienda."
          ]
        },
        {
          "proceso": "Apertura de tienda o kiosco propio",
          "items": [
            "Dimensionar la plantilla por turnos cumpliendo la normativa laboral y coordinar con Talento Humano la selección y capacitación inicial del equipo antes de cada apertura.",
            "Validar ventanas operativas de remodelación para minimizar pérdida de venta y recibir formalmente cada punto renovado confirmando su operatividad."
          ]
        },
        {
          "proceso": "Mantenimiento e incidencias de infraestructura de tienda",
          "items": [
            "Resolver de inmediato incidencias críticas que comprometan la seguridad u operación de una tienda mediante proveedores calificados y priorizar la cola de mantenimiento y remodelación.",
            "Clasificar y derivar incidencias técnicas a Sistemas y obligaciones económicas o de centros comerciales a Administración, confirmando el cierre efectivo de cada caso."
          ]
        },
        {
          "proceso": "Comisiones e incentivos del personal retail",
          "items": [
            "Validar mensualmente el cálculo consolidado de comisiones e incentivos de todas las tiendas del país contra metas vigentes y conversión antes de su procesamiento en nómina."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Descargar y comparar los conteos selectivos semanales contra el ERP, enviando diferencias a tienda para revisión y ajuste coordinado con Bodega.",
            "Escalar a Talento Humano con historial documentado las incidencias disciplinarias reincidentes en tienda.",
            "Dirigir, formar y evaluar el desempeño de los Gerentes de Tienda del país."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Mercadeo, Ingeniería Industrial o carrera afín, y posgrado (especialización o maestría) en Gerencia Comercial, Retail o Administración.",
        "experiencia": "De 10 a 15 años en operación de cadenas de tiendas y ventas al detal, incluyendo 5 años o más dirigiendo operaciones retail multitienda en moda, accesorios o electrónica de consumo.",
        "habilidades": [
          "Gestión integral de operaciones retail multitienda, KPIs de tienda (conversión, ticket promedio, UPT) y rentabilidad por metro cuadrado",
          "Planificación de surtido, reposición de tiendas, control de inventarios y prevención de pérdidas",
          "Visual merchandising, protocolos de servicio al cliente y gestión de contratos con centros comerciales",
          "Excel intermedio",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a análisis de desempeño retail: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos responsables de un subproceso",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa Comercial",
          "Gerentes de Tienda del país",
          "Gerencias país de Administración y Finanzas, Operaciones y Logística, Recursos Humanos, Mercadeo, Sistemas y PMO",
          "Coordinaciones locales de Visual Merchandising, Servicios Generales y Postventa"
        ],
        "externas": [
          "Administradores y gerentes operativos de centros comerciales",
          "Proveedores calificados de mantenimiento de emergencia y remodelación de tiendas",
          "Clientes en casos de escalamiento comercial de alta sensibilidad"
        ]
      },
      "marco_normativo": [
        "Políticas de operación de tiendas, inventarios, manejo de efectivo, comisiones y servicio al cliente de Grupo Kenex",
        "Reglamentos de operación, horarios, seguridad y publicidad de centros comerciales",
        "Normativa laboral (turnos y jornadas), fiscal de punto de venta, municipal y de protección al consumidor vigente en el país"
      ],
      "riesgos_laborales": {
        "Biológicos": "Contacto frecuente con público general durante visitas periódicas a tiendas y centros comerciales.",
        "Físicos": "Iluminación y temperatura inadecuadas en oficina, desplazamientos urbanos frecuentes entre tiendas y caídas al mismo nivel en locales o bodegas.",
        "Mecánicos": "Exposición eventual a golpes o cortes durante inspecciones de mobiliario, recepción de mercancía o aperturas y remodelaciones.",
        "Psicosociales": "Alta responsabilidad por metas de venta multitienda, cobertura de turnos, resolución de incidencias urgentes y jornadas extendidas en temporadas altas.",
        "Disergonómicos": "Combinación de posturas sedentarias en oficina y traslados con largos recorridos a pie en visitas a puntos de venta."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Gerente de Ventas» (código 4521, familia Retail - Tiendas). En el manual To-Be (Macro 9) figura como «Gerente de Ventas al Detal (País)».",
        "En estructura-tobe-datos.js las gerencias país de Retail dependen funcionalmente de la Gerencia de Unidad de Negocio de Retail, la cual no tiene código propio en el catálogo V6; validar si la línea de reporte definitiva permanece directa a la Dirección Corporativa Comercial o se inserta una gerencia regional de Retail."
      ]
    },
    "gerente-de-tienda": {
      "denominacion": "Gerente de Tienda",
      "nombre_v6": "Gerente de tienda",
      "codigo": "4013",
      "escalon": "Supervisor(a)",
      "apellido": null,
      "familias": [
        "Retail - Tiendas"
      ],
      "unidad": "Retail · tiendas · operación de punto de venta",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Ventas",
      "supervisa_a": [
        "Subgerente de Tienda",
        "Cajero(a)",
        "Asesor(a) de Ventas"
      ],
      "objetivo": "Supervisar la operación comercial, administrativa, de inventario, de caja y de personal del punto de venta asignado, asegurando el cumplimiento de la meta de ventas y conversión, la aplicación impecable de los estándares de marca y servicio, la custodia del efectivo y la mercancía, y la ejecución disciplinada de los controles diarios de tienda.",
      "responsabilidades": [
        {
          "proceso": "Operación diaria de tienda",
          "items": [
            "Supervisar la apertura y el cierre seguro del punto de venta, verificando actualización de sistema, exhibición, limpieza y cumplimiento integral del protocolo de servicio.",
            "Atender y resolver en primera instancia situaciones que exceden la venta corriente —reclamos, quejas, cambios o diferencias—, derivándolas al proceso formal cuando corresponda."
          ]
        },
        {
          "proceso": "Cierre de caja y consolidación diaria de ventas por tienda",
          "items": [
            "Ejecutar al cierre diario el cuadre físico de efectivo, tarjetas, transferencias y demás medios de pago contra lo facturado en el ERP.",
            "Enviar el reporte diario por línea de producto a la Gerencia de Ventas y registrar manualmente las cifras de venta, unidades y transacciones en el cuadro consolidado."
          ]
        },
        {
          "proceso": "Manejo de efectivo y depósito de ventas de tienda",
          "items": [
            "Segregar y resguardar bajo medidas de seguridad el efectivo recaudado frente a los demás medios de pago al cierre de cada jornada.",
            "Efectuar el depósito bancario dentro del centro comercial cuando exista sucursal o entregar la recaudación al servicio autorizado de traslado de valores conforme a la frecuencia establecida."
          ]
        },
        {
          "proceso": "Reposición de tiendas y kioscos",
          "items": [
            "Validar la necesidad real de surtido del punto sobre el sugerido semanal reportando faltantes por Lark, recibir físicamente la mercancía y confirmar su ingreso al inventario en el ERP.",
            "Gestionar solicitudes y recepciones de transferencias entre tiendas cercanas para atender pedidos específicos de clientes."
          ]
        },
        {
          "proceso": "Inventarios selectivos y general de tienda",
          "items": [
            "Ejecutar semanalmente conteos selectivos de líneas de producto mediante el dispositivo móvil conectado al sistema, revisar las diferencias señaladas y participar en conteos generales y de temporada."
          ]
        },
        {
          "proceso": "Garantías y servicio postventa en tienda",
          "items": [
            "Recibir reclamos de garantía presentados en tienda, determinar cambio inmediato o derivación a relojería o Servicio Técnico según criticidad y disponibilidad, y registrar cada caso y ajuste de inventario."
          ]
        },
        {
          "proceso": "Auditoría de tienda y autoauditoría del gerente",
          "items": [
            "Realizar en la fecha programada la autoauditoría del punto cargando evidencias fotográficas del estado físico y necesidades de mantenimiento, y subsanar oportunamente las observaciones de supervisión."
          ]
        },
        {
          "proceso": "Gestión operativa del personal de tiendas",
          "items": [
            "Administrar turnos, cubrir ausencias inmediatas, aprobar permisos y vacaciones resguardando la dotación mínima y notificar novedades de personal a Talento Humano.",
            "Aplicar llamados de atención verbales en primera instancia ante incumplimientos menores y validar mensualmente el cálculo de comisiones de su tienda contra metas y conversión."
          ]
        },
        {
          "proceso": "Mantenimiento e incidencias de infraestructura de tienda",
          "items": [
            "Reportar con evidencia a la Gerencia de Ventas toda falla técnica, locativa o de seguridad y trasladar de inmediato las notificaciones, cuotas u órdenes recibidas del centro comercial."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Dirigir, motivar, formar en conocimiento de producto y protocolo de atención, y evaluar el desempeño del Subgerente de Tienda, Cajeros y Asesores de Ventas."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Mercadeo o carrera afín, y especialización o certificación en Gestión de Tiendas, Ventas Retail o Liderazgo de Equipos.",
        "experiencia": "De 7 a 10 años en operación de tiendas y ventas al detal, incluyendo 3 años o más conduciendo equipos de tienda, cajas e inventarios en retail de marca.",
        "habilidades": [
          "Operación integral de tienda retail, gestión de metas, conversión, ticket promedio y experiencia del cliente",
          "Control de inventarios cíclicos, reposición, cuadre de caja y protocolos de custodia de efectivo",
          "Estándares de visual merchandising, manejo de garantías en tienda y supervisión de turnos",
          "Excel intermedio",
          "Odoo (ERP / POS / WMS móvil) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a gestión operativa y capacitación en tienda: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un equipo responsable de una función",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Ventas (Retail país)",
          "Subgerente de Tienda, Cajeros y Asesores de Ventas",
          "Equipos de Operaciones y Logística (bodega y despachos), Tesorería, Talento Humano, Visual Merchandising, Postventa y Sistemas"
        ],
        "externas": [
          "Clientes del punto de venta (atención de casos especiales, reclamos y garantías)",
          "Administración y personal de seguridad del centro comercial",
          "Empresas de traslado de valores y sucursales bancarias del centro comercial"
        ]
      },
      "marco_normativo": [
        "Manual de operación de tiendas, protocolos de servicio, exhibición, garantías y custodia de efectivo de Grupo Kenex",
        "Reglamento interno del centro comercial y horarios de operación y carga",
        "Normativa fiscal de facturación en punto de venta, cartelera fiscal, laboral y de protección al consumidor vigente"
      ],
      "riesgos_laborales": {
        "Biológicos": "Contacto continuo con el público y manipulación frecuente de productos y dinero en efectivo.",
        "Físicos": "Caídas por pisos húmedos o escaleras de exhibición, iluminación intensa y variaciones de temperatura en el local.",
        "Mecánicos": "Golpes y cortes menores al abrir cajas de reposición, reponer exhibidores o manipular mercancía en estantes altos.",
        "Psicosociales": "Atención continua de clientes y reclamos, presión por metas diarias de venta, custodia de efectivo y riesgo de robo o asalto en el local.",
        "Disergonómicos": "Bipedestación prolongada durante la jornada comercial y manipulación manual de cajas de inventario."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Gerente de tienda» (código 4013). Se normaliza capitalización a «Gerente de Tienda».",
        "Aunque mantiene la denominación comercial «Gerente de Tienda» por uso estándar del sector retail, en el catálogo V6 (serie 40xx) y la estructura patrón vigente pertenece al escalón «Supervisor(a)». Validar con Talento Humano la flexibilidad del requisito de formación universitaria + certificación según plaza."
      ]
    },
    "sub-gerente-de-tienda": {
      "denominacion": "Subgerente de Tienda",
      "nombre_v6": "Sub Gerente de Tienda",
      "codigo": "3523",
      "escalon": "Coordinador(a) I",
      "apellido": null,
      "familias": [
        "Retail - Tiendas"
      ],
      "unidad": "Retail · tiendas · operación de punto de venta",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Tienda",
      "supervisa_a": [
        "Asesor(a) de Ventas",
        "Cajero(a)"
      ],
      "objetivo": "Coordinar la operación diaria del piso de ventas durante su turno asignado, asegurando la apertura y cierre disciplinado de la tienda, la impecable presentación de vitrinas, la calidad de la atención al cliente, el control de arqueos parciales e inventarios y el respaldo operativo integral al Gerente de Tienda.",
      "responsabilidades": [
        {
          "proceso": "Operación diaria de tienda",
          "items": [
            "Ejecutar la apertura y cierre de turno verificando fecha, tasa del día en el sistema, vigencia de la cartelera fiscal, limpieza del local y precios visibles en vitrinas.",
            "Supervisar activamente en piso el cumplimiento del protocolo de servicio, uso de uniforme y carnet, disciplina operativa y aprovechamiento de oportunidades de venta por parte del equipo."
          ]
        },
        {
          "proceso": "Cierre de caja y consolidación diaria de ventas por tienda",
          "items": [
            "Verificar arqueos parciales, entregas de turno y cierres de caja contra lo facturado en el ERP, reportando cualquier diferencia de inmediato al Gerente de Tienda."
          ]
        },
        {
          "proceso": "Reposición de tiendas y kioscos",
          "items": [
            "Controlar el abastecimiento continuo de vitrinas desde el almacén interno de la tienda, apoyar la recepción física y conteo de pedidos recibidos e informar faltantes al Gerente de Tienda."
          ]
        },
        {
          "proceso": "Inventarios selectivos y general de tienda",
          "items": [
            "Coordinar en turno la preparación de anaqueles y ejecutar conteos selectivos y reconteos de verificación bajo las instrucciones del Gerente de Tienda."
          ]
        },
        {
          "proceso": "Garantías y servicio postventa en tienda",
          "items": [
            "Recibir inicialmente reclamos y solicitudes de garantía en ausencia temporal del Gerente de Tienda, documentar el caso según protocolo y canalizar cambios o derivaciones autorizadas."
          ]
        },
        {
          "proceso": "Gestión operativa del personal de tiendas",
          "items": [
            "Organizar descansos, relevos y asignación de zonas de atención en piso durante el turno, acompañando la inducción práctica de nuevos asesores y cajeros.",
            "Reportar oportunamente novedades de asistencia, desempeño o disciplina del turno al Gerente de Tienda."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Asumir la conducción operativa del punto de venta durante descansos, turnos alternos o ausencias programadas del Gerente de Tienda.",
            "Apoyar directamente la asesoría y cierre de ventas en horas pico y reportar fallas de equipos, cámaras o infraestructura detectadas durante el turno."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Mercadeo o carrera afín (o formación técnica superior complementada con experiencia comprobada en coordinación de tiendas).",
        "experiencia": "De 5 a 7 años en ventas al detal y operación de tiendas, incluyendo 1 a 2 años coordinando turnos, equipos de piso o cajas en retail.",
        "habilidades": [
          "Coordinación de piso de ventas retail, técnicas de cierre de venta y protocolo de experiencia del cliente",
          "Manejo de caja, arqueos de turno, control de inventarios en tienda y mantenimiento de exhibición",
          "Excel intermedio",
          "Odoo (ERP / POS) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura de indicadores de tienda)",
          "Herramientas de IA aplicadas a consultas de producto y apoyo operativo: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un número determinado de personas",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerente de Tienda",
          "Asesores de Ventas y Cajeros del punto de venta",
          "Equipos de Visual Merchandising, Bodega y Soporte Técnico (durante coordinación en turno)"
        ],
        "externas": [
          "Clientes del punto de venta",
          "Personal operativo y de seguridad del centro comercial"
        ]
      },
      "marco_normativo": [
        "Protocolos de operación diaria de tienda, exhibición, servicio al cliente y caja de Grupo Kenex",
        "Normas del centro comercial sobre horarios de apertura, cierre y seguridad del local",
        "Normativa de facturación en punto de venta y protección al consumidor vigente en el país"
      ],
      "riesgos_laborales": {
        "Biológicos": "Contacto continuo con el público y manipulación frecuente de productos y dinero en efectivo.",
        "Físicos": "Caídas por pisos húmedos o escaleras de exhibición, iluminación intensa y variaciones de temperatura en el local.",
        "Mecánicos": "Golpes y cortes menores al abrir cajas de reposición y reacomodar vitrinas o mercancía en estantes altos.",
        "Psicosociales": "Atención continua de clientes, cumplimiento de metas de venta por turno y riesgo de robo o asalto en el local.",
        "Disergonómicos": "Bipedestación prolongada durante la jornada y manipulación manual de cajas de inventario."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Sub Gerente de Tienda» (código 3523, escalón Coordinador(a) I). Se normaliza ortografía a «Subgerente de Tienda».",
        "En el manual To-Be (proceso 9.6) cubre las tareas de «Encargado(a) de Tienda» en apertura y operación de turno, diferenciándose del Gerente de Tienda (4013) que retiene la responsabilidad integral del punto, permisos, autoauditoría, comisiones y gestión ante el centro comercial.",
        "Validar con Talento Humano la flexibilidad del nivel educativo formal para este escalón en el contexto de retail."
      ]
    },
    "cajero": {
      "denominacion": "Cajero(a)",
      "nombre_v6": "Cajero",
      "codigo": "1017",
      "escalon": "Apoyo / Asistencial",
      "apellido": null,
      "familias": [
        "Retail - Tiendas"
      ],
      "unidad": "Retail · tiendas · caja y punto de venta",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Tienda",
      "supervisa_a": [],
      "objetivo": "Ejecutar con exactitud, agilidad y cortesía el cobro, la facturación fiscal, la entrega empacada de productos con su garantía y el cuadre diario de caja en el punto de venta, asegurando la integridad de los valores recaudados, el orden de los comprobantes y una experiencia positiva en el cierre de compra del cliente.",
      "responsabilidades": [
        {
          "proceso": "Operación diaria de tienda",
          "items": [
            "Registrar correctamente los productos vendidos en el sistema de punto de venta, cobrar en los medios de pago autorizados y emitir la factura fiscal correspondiente.",
            "Entregar al cliente el producto verificado y debidamente empacado junto con su certificado de garantía y comprobante, aplicando el protocolo de cortesía de la marca."
          ]
        },
        {
          "proceso": "Cierre de caja y consolidación diaria de ventas por tienda",
          "items": [
            "Verificar el fondo fijo al inicio del turno, controlar comprobantes de punto de venta, transferencias y efectivo durante la jornada y cuadrar la caja contra lo facturado en el ERP al cierre.",
            "Reportar de inmediato al Gerente o Subgerente de Tienda cualquier diferencia de caja, anulación requerida o falla en terminales de pago."
          ]
        },
        {
          "proceso": "Manejo de efectivo y depósito de ventas de tienda",
          "items": [
            "Aplicar los controles de verificación de billetes y confirmación de pagos electrónicos, resguardando los valores recaudados bajo las normas de seguridad de caja.",
            "Separar el efectivo por moneda y medio de pago y entregar el recaudo junto con los soportes ordenados al Gerente de Tienda para su depósito o traslado de valores."
          ]
        },
        {
          "proceso": "Garantías y servicio postventa en tienda",
          "items": [
            "Procesar en el sistema de punto de venta cambios, devoluciones o notas de crédito únicamente cuando cuenten con autorización expresa del Gerente de Tienda, archivando sus soportes."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Mantener limpia, ordenada y abastecida la estación de caja con bolsas, empaques, rollos fiscales y papelería necesaria para operar sin demoras.",
            "Cumplir estrictamente las normas de uso de uniforme, confidencialidad de datos de pago y seguridad del punto de venta."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Bachillerato completo; deseable formación técnica corta en Caja, Facturación o Atención al Cliente.",
        "experiencia": "De 0 a 2 años en manejo de caja, terminales de pago, facturación en punto de venta y atención al público en tiendas o comercios.",
        "habilidades": [
          "Manejo de caja registradora, terminales de punto de venta (POS), cobros multimoneda y detección de billetes falsos",
          "Facturación fiscal, arqueo de caja y organización de comprobantes de pago",
          "Excel básico",
          "Odoo (módulo POS) y Lark: básico",
          "Herramientas de IA de consulta operativa básica: básico"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Auxiliares",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "No",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerente de Tienda y Subgerente de Tienda",
          "Asesores de Ventas del punto de venta",
          "Soporte Técnico (reporte de incidencias de POS o impresora fiscal a través de la tienda)"
        ],
        "externas": [
          "Clientes del punto de venta en el proceso de pago y entrega de compra"
        ]
      },
      "marco_normativo": [
        "Procedimientos internos de manejo de caja, arqueos, custodia de efectivo, devoluciones y facturación de Grupo Kenex",
        "Normativa fiscal de emisión de facturas y comprobantes en punto de venta vigente en el país",
        "Normas de seguridad en manejo de valores y protección al consumidor"
      ],
      "riesgos_laborales": {
        "Biológicos": "Contacto continuo con público general y manipulación constante de efectivo, tarjetas y empaques.",
        "Físicos": "Iluminación intensa, temperatura del local, cableado de equipos de punto de venta y caídas al mismo nivel.",
        "Mecánicos": "Cortes menores con papelería, empaques o gavetas de caja.",
        "Psicosociales": "Atención rápida de clientes en filas y horas pico, responsabilidad por cuadre exacto de efectivo y riesgo de robo o asalto en el punto de venta.",
        "Disergonómicos": "Bipedestación o sedestación estática prolongada en el puesto de caja y movimientos repetitivos de manos y muñecas al cobrar y empacar."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Cajero» (código 1017, escalón Apoyo / Asistencial). Se adopta la forma inclusiva «Cajero(a)».",
        "En el manual To-Be (proceso 9.6) se precisa que en puntos pequeños el cobro lo ejecuta el Asesor de Ventas, mientras que en tiendas de alto tráfico existe la posición dedicada de Cajero(a). Reporta al Gerente de Tienda y recibe supervisión operativa en turno del Subgerente de Tienda."
      ]
    },
    "asesor-de-ventas": {
      "denominacion": "Asesor(a) de Ventas",
      "nombre_v6": "Asesor de ventas",
      "codigo": "1010",
      "escalon": "Apoyo / Asistencial",
      "apellido": null,
      "familias": [
        "E-commerce y Ventas Web",
        "Retail - Tiendas"
      ],
      "unidad": "Retail - Tiendas · E-commerce y Ventas Web",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Según unidad (ver matices)",
      "reporta_por_unidad": {
        "Retail - Tiendas": "Gerente de Tienda",
        "E-commerce y Ventas Web": "Coordinador(a) Comercial"
      },
      "supervisa_a": [],
      "objetivo": "Atender y asesorar a los clientes de forma presencial en tienda o a través de canales digitales de Grupo Kenex, identificando sus necesidades, presentando las características y beneficios del portafolio, resolviendo objeciones, concretando la venta y registrando oportunamente la demanda no atendida conforme a los estándares de servicio de la marca.",
      "responsabilidades": [
        {
          "proceso": null,
          "titulo": "Responsabilidades comunes de asesoría y venta",
          "items": [
            "Atender a cada cliente aplicando con cortesía y oportunidad el protocolo de servicio, imagen y comunicación de las marcas del grupo.",
            "Indagar las necesidades de uso, estilo y presupuesto del cliente para recomendar el modelo adecuado, explicando funciones, diferencias, cuidados y condiciones de garantía.",
            "Resolver objeciones de compra y ofrecer alternativas equivalentes o productos complementarios cuando la referencia solicitada no se encuentre disponible.",
            "Registrar sistemáticamente los motivos cuando un cliente no concreta la compra para retroalimentar el análisis de surtido y reposición.",
            "Cumplir las metas individuales de venta, conversión y calidad de atención, escalando oportunamente reclamos, garantías o excepciones que excedan su alcance."
          ]
        }
      ],
      "matices": [
        {
          "unidad": "Retail - Tiendas",
          "codigo": "1010",
          "reporta_a": "Gerente de Tienda",
          "responsabilidades": [
            {
              "proceso": "Operación diaria de tienda",
              "items": [
                "Verificar diariamente antes y durante la jornada que las vitrinas estén limpias, organizadas por línea de producto y con precios visibles conforme al estándar de exhibición.",
                "Acompañar al cliente en sala durante la demostración física del producto y cerrar la venta; en puntos sin cajero dedicado, cobrar por el medio autorizado, emitir la factura y entregar el producto empacado con su garantía."
              ]
            },
            {
              "proceso": "Reposición de tiendas y kioscos",
              "items": [
                "Reponer de inmediato en vitrina los productos vendidos desde el almacén interno de la tienda y alertar al Gerente o Subgerente sobre modelos, colores o tallas agotados."
              ]
            },
            {
              "proceso": "Inventarios selectivos y general de tienda",
              "items": [
                "Apoyar el ordenamiento de la mercancía y la ejecución de conteos selectivos y generales bajo las indicaciones del Gerente o Subgerente de Tienda."
              ]
            }
          ]
        },
        {
          "unidad": "E-commerce y Ventas Web",
          "codigo": "1010",
          "reporta_a": "Coordinador(a) Comercial",
          "responsabilidades": [
            {
              "proceso": "Venta asistida por chat multiplataforma",
              "items": [
                "Atender consultas comerciales por mensajería instantánea y redes sociales, registrando el perfil de interesados minoristas cuando corresponda y cotizando con la lista de precios vigente en el CRM.",
                "Montar el pedido directamente en Odoo sin perder al cliente durante el cierre y confirmar la promesa de entrega una vez validado el pago."
              ]
            },
            {
              "proceso": "Gestión operativa de marketplaces LATAM",
              "items": [
                "Monitorear continuamente los pedidos entrantes de los marketplaces asignados, registrarlos en la base operativa del canal y cruzarlos contra Odoo para depurar cancelaciones."
              ]
            },
            {
              "proceso": "Toma y montaje del pedido en Odoo/WMS",
              "items": [
                "Ingresar cada pedido en el ERP con el origen exacto del canal, asignar la modalidad de entrega acordada y enviar la orden de preparación al almacén web tras la confirmación del cobro."
              ]
            },
            {
              "proceso": "Validación de pagos y conciliación multi-instrumento",
              "items": [
                "Remitir el número de pedido y comprobante enviado por el cliente al grupo de notificación de pagos para verificación por Tesorería, sin ejecutar validación propia de cobros."
              ]
            },
            {
              "proceso": "Facturación fiscal del pedido web",
              "items": [
                "Enlazar la factura fiscal emitida con la guía de despacho en los marketplaces que lo exigen para habilitar la salida oportuna del paquete."
              ]
            },
            {
              "proceso": "Servicio al cliente digital pre y postventa",
              "items": [
                "Atender consultas de preventa y seguimiento del estado de despacho utilizando plantillas aprobadas o apoyo de herramientas de IA, derivando casos de garantía técnica a Postventa."
              ]
            }
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Bachillerato completo; deseable formación técnica corta o cursos en Ventas, Atención al Cliente o Comercio Electrónico.",
        "experiencia": "De 0 a 2 años en ventas presenciales en tiendas retail o atención comercial digital por chat y marketplaces.",
        "habilidades": [
          "Asesoría comercial, técnicas de venta, conocimiento de portafolio de relojería y audio y servicio al cliente",
          "Manejo básico de exhibición, inventario de tienda y cobro en POS (en Retail - Tiendas)",
          "Redacción ágil, atención por WhatsApp Business, CRM de chats y operación de marketplaces (en E-commerce)",
          "Excel básico",
          "Odoo (ERP / POS) y Lark: básico",
          "Herramientas de IA para redacción asistida de respuestas y consulta de catálogo: básico"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Auxiliares",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "No",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerente de Tienda, Subgerente de Tienda y Cajeros (en Retail - Tiendas)",
          "Coordinación Comercial, Asistentes Comerciales, Almacén Web, Tesorería, Facturación y Postventa (en E-commerce y Ventas Web)"
        ],
        "externas": [
          "Clientes presenciales en tienda y consumidores finales en canales digitales y marketplaces"
        ]
      },
      "marco_normativo": [
        "Protocolos de atención al cliente, normas de imagen, exhibición, uso de celular y ventas de Grupo Kenex",
        "Políticas de garantía, cambios, precios vigentes y seguridad en medios de pago",
        "Normativa de protección al consumidor y privacidad de datos de clientes vigente en cada país"
      ],
      "riesgos_laborales": {
        "Biológicos": "Contacto continuo con el público y manipulación frecuente de productos y dinero en puntos de venta presenciales.",
        "Físicos": "Caídas por pisos húmedos o escaleras de exhibición e iluminación intensa en tienda; uso prolongado de audífonos y equipos eléctricos en oficina digital.",
        "Mecánicos": "Golpes y cortes menores al abrir cajas o reponer vitrinas en tienda.",
        "Psicosociales": "Atención continua de clientes y reclamos, cumplimiento de metas de venta y tiempos de respuesta en chat, y riesgo de robo o asalto en locales comerciales.",
        "Disergonómicos": "Bipedestación prolongada y manipulación de cajas en tienda; posturas sedentarias prolongadas y uso continuo de teclado y pantalla en oficina digital."
      },
      "riesgos_nota": "Los riesgos biológicos, mecánicos, de bipedestación prolongada y de asalto en local aplican al ambiente presencial de «Retail - Tiendas»; en «E-commerce y Ventas Web» predominan los riesgos de oficina de atención al cliente (pantalla, teclado, audífonos y metas de tiempo de respuesta).",
      "notas": [
        "Cargo compartido del catálogo V6 (código 1010, nombre literal «Asesor de ventas») entre «Retail - Tiendas» y «E-commerce y Ventas Web». Se adopta la forma inclusiva «Asesor(a) de Ventas» y se incorporan ambos matices.",
        "En el manual To-Be integra los roles de «Asesor(a) de Ventas - Tienda» (Macro 9) y «Asesor(a) de Ventas Web» (Macro 10). En Retail recibe además supervisión operativa en turno del Subgerente de Tienda.",
        "En el catálogo V6 actual todos los asesores web y de tienda se unifican en el escalón «Apoyo / Asistencial» (1010); validar si a futuro se requiere diferenciar un escalón Analista I para asesoría web especializada en cuentas o marketplaces complejos."
      ]
    },
    "gerente-ecommerce": {
      "denominacion": "Gerente de E-Commerce",
      "nombre_v6": "Gerente de E-Commerce",
      "codigo": "4520",
      "escalon": "Gerente",
      "apellido": "País",
      "familias": [
        "E-commerce y Ventas Web"
      ],
      "unidad": "E-commerce · gerencia país dentro de Ventas",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Unidad de Negocio de E-commerce y Growth",
      "supervisa_a": [
        "Supervisor(a) de Operaciones",
        "Coordinador(a) Comercial"
      ],
      "objetivo": "Dirigir la operación integral del canal de comercio electrónico, sitios propios, marketplaces y ventas asistidas por chat en su país de responsabilidad, asegurando el cumplimiento de metas digitales, la fluidez desde el pago hasta la última milla, la disponibilidad del almacén web y la rentabilidad de campañas y temporadas altas.",
      "responsabilidades": [
        {
          "proceso": "Planificación comercial de e-commerce y forecast por canal",
          "items": [
            "Construir el forecast de ventas digitales del país por canal con base en históricos de venta y chats, y sustentar su validación presupuestaria y aprobación en el Comité Comercial.",
            "Coordinar la sincronización entre la pauta de performance digital y las campañas de marca de Mercadeo, y desplegar las metas aprobadas al equipo del país."
          ]
        },
        {
          "proceso": "Onboarding y expansión de marketplaces",
          "items": [
            "Identificar oportunidades de incorporación de nuevos marketplaces o reactivación de cuentas y gestionar la postulación tras aprobación corporativa.",
            "Ejecutar pruebas integrales de flujo de catálogo, pagos y despacho antes de habilitar operativamente cada nuevo marketplace."
          ]
        },
        {
          "proceso": "Gestión operativa de sitios propios Shopify",
          "items": [
            "Monitorear continuamente la disponibilidad de catálogo, exactitud de precios, vigencia de promociones y reglas de envío en los sitios propios del país.",
            "Priorizar mejoras de conversión y experiencia de compra en coordinación con Sistemas, PMO y los lineamientos corporativos de E-commerce y Growth."
          ]
        },
        {
          "proceso": "Gestión operativa de marketplaces LATAM",
          "items": [
            "Evaluar la conveniencia comercial y margen de participar en promociones estructurales anunciadas por los marketplaces de la región.",
            "Asegurar el cumplimiento de los niveles de servicio, reputación y tiempos de respuesta exigidos por cada plataforma."
          ]
        },
        {
          "proceso": "Gestión operativa de marketplaces USA",
          "items": [
            "Supervisar diariamente la liberación de órdenes pagadas, la atención de servicio al cliente y el control inmediato de productos agotados en los marketplaces de Estados Unidos cuando estén bajo su alcance.",
            "Planificar y autorizar envíos periódicos de reposición hacia centros logísticos de terceros (FBA) con base en analítica de rotación y demanda."
          ]
        },
        {
          "proceso": "Validación de pagos y conciliación multi-instrumento",
          "items": [
            "Confirmar que cada pedido cuente con validación externa de cobro antes de liberar preparación y hacer seguimiento activo a la cola de pagos pendientes escalando retrasos ante Tesorería sin validar cobros propios.",
            "Vigilar la cola de pedidos empacados pendientes de facturación fiscal y destrabar cuellos de botella con Administración para sostener la promesa de entrega."
          ]
        },
        {
          "proceso": "Reposición e inventario del almacén e-commerce",
          "items": [
            "Cruzar diariamente el inventario del almacén web frente al almacén principal en el ERP para emitir sugeridos proactivos de reposición ante alta rotación o campañas próximas.",
            "Dirigir el inventario mensual de ajuste del almacén web para asegurar exactitud de existencias publicadas en línea."
          ]
        },
        {
          "proceso": "Devoluciones y logística inversa e-commerce",
          "items": [
            "Decidir el destino operativo de la mercancía devuelta —rehabilitación, reposición, descarte o reporte a fábrica— en coordinación con Postventa y Operaciones.",
            "Gestionar formalmente los reclamos ante operadores logísticos y couriers por pérdidas o daños ocurridos durante el tránsito de pedidos."
          ]
        },
        {
          "proceso": "Planificación de temporadas altas y capacidad operativa",
          "items": [
            "Determinar con anticipación el refuerzo temporal de personal para chat y almacén web ante picos de demanda, sincronizando el calendario con Mercadeo y el presupuesto con Administración.",
            "Adecuar la capacidad física y operativa del almacén web antes de campañas masivas y temporadas pico."
          ]
        },
        {
          "proceso": "Reportería y KPIs de e-commerce",
          "items": [
            "Consolidar y presentar mensualmente los indicadores de venta por canal digital, conversión, inversión en pauta de performance y tiempos de respuesta, liderando acciones correctivas."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Ejecutar en el país la línea corporativa de E-commerce y Growth en conversión (CRO), CRM, recompra y pauta digital de performance.",
            "Dirigir, formar y evaluar el desempeño del Supervisor de Operaciones y del Coordinador Comercial de E-commerce."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Mercadeo, Administración, Comunicación, Ingeniería o carrera afín, y posgrado (especialización o maestría) en Comercio Electrónico, Marketing Digital o Gerencia.",
        "experiencia": "De 10 a 15 años en comercio electrónico, canales digitales y operación de marketplaces, incluyendo 5 años o más dirigiendo unidades de e-commerce, logística web y equipos comerciales digitales.",
        "habilidades": [
          "Gestión integral de comercio electrónico (Shopify, marketplaces regionales y estadounidenses, venta por chat)",
          "Optimización de conversión (CRO), CRM, pauta digital de performance y analítica web",
          "Operación de almacén web (fulfillment), última milla, logística inversa y planificación de picos de demanda",
          "Excel intermedio",
          "Odoo (ERP / WMS) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a proyección de demanda, servicio digital y análisis comercial: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos responsables de un subproceso",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa Comercial y Comité Comercial",
          "Supervisión de Operaciones y Coordinación Comercial de E-commerce",
          "Gerencias país de Administración y Finanzas, Tesorería, Operaciones y Logística, Mercadeo, Recursos Humanos, Postventa, Sistemas y PMO",
          "Dirección de Innovación y Desarrollo de Productos (diseño UX/UI web)"
        ],
        "externas": [
          "Ejecutivos de cuenta de marketplaces locales, regionales y de Estados Unidos",
          "Proveedores de pasarelas de pago, operadores de última milla, couriers nacionales y agencias especializadas de pauta o analítica",
          "Clientes digitales en casos de escalamiento de alta complejidad"
        ]
      },
      "marco_normativo": [
        "Políticas comerciales, de precios, validación de pagos, devoluciones y servicio digital de Grupo Kenex",
        "Términos, acuerdos de nivel de servicio y normativas de marketplaces y pasarelas de pago",
        "Normativa de comercio electrónico, facturación fiscal digital, protección al consumidor y protección de datos personales vigente en cada país"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel y visitas operativas ocasionales al almacén web.",
        "Psicosociales": "Alta responsabilidad por metas digitales, presión continua por tiempos de respuesta de marketplaces, coordinación de picos estacionales y trabajo prolongado frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, y fatiga visual."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Gerente de E-Commerce» (código 4520). En el manual To-Be (Macro 10) corresponde a «Gerente de E-commerce / Ventas Web» (país y operación USA).",
        "En estructura-tobe-datos.js las gerencias país de E-commerce reportan funcionalmente a la Gerencia de Unidad de Negocio de E-commerce y Growth, que no cuenta con código propio en V6; validar la línea de reporte definitiva hacia Dirección Comercial o una futura gerencia corporativa digital."
      ]
    },
    "supervisor-operaciones": {
      "denominacion": "Supervisor(a) de Operaciones",
      "nombre_v6": "Supervisor de Operaciones",
      "codigo": "4011",
      "escalon": "Supervisor(a)",
      "apellido": null,
      "familias": [
        "E-commerce y Ventas Web",
        "Logística, Bodega y Abastecimiento"
      ],
      "unidad": "Operaciones y Logística · E-commerce y Ventas Web (cargo compartido)",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Según unidad (ver matices)",
      "reporta_por_unidad": {
        "Logística, Bodega y Abastecimiento": "Gerente de Operaciones y Logística",
        "E-commerce y Ventas Web": "Gerente de E-Commerce"
      },
      "supervisa_a": [
        "Ayudante de Almacén",
        "Chofer"
      ],
      "objetivo": "Supervisar la ejecución diaria de los flujos operativos de preparación de pedidos, despacho, última milla y devoluciones en el frente logístico o de comercio electrónico asignado, asegurando el cumplimiento de los tiempos de entrega, la trazabilidad en los sistemas, la calidad del empaque y el desempeño ordenado del equipo operativo de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Supervisar el flujo diario de preparación, empaque, facturación y salida de pedidos en su frente operativo, equilibrando cargas de trabajo para cumplir los acuerdos de nivel de servicio.",
            "Asignar turnos, distribuir rutas o estaciones, capacitar en procedimientos vigentes y evaluar el desempeño de los ayudantes de almacén y choferes bajo su supervisión.",
            "Verificar la integridad física de la mercancía, el registro oportuno de movimientos en ERP y WMS y el resguardo ordenado de guías, actas y constancias de entrega.",
            "Hacer cumplir las normas de seguridad industrial, uso de equipo de protección personal (EPP) y controles de acceso y custodia en áreas de almacenamiento y despacho.",
            "Monitorear los indicadores diarios de cumplimiento de entrega, tiempos de preparación e incidencias de transporte, aplicando correctivos inmediatos y escalando cuellos de botella a su gerencia.",
            "Coordinar con las áreas de Facturación, Ventas, Servicio al Cliente y Postventa la resolución ágil de pedidos retenidos, cambios de entrega o novedades con clientes."
          ]
        }
      ],
      "matices": [
        {
          "unidad": "Logística, Bodega y Abastecimiento",
          "codigo": "4011",
          "reporta_a": "Gerente de Operaciones y Logística",
          "responsabilidades": [
            {
              "proceso": "Despacho y última milla",
              "items": [
                "Coordinar la programación operativa diaria de despachos por flota propia, agencias de envío y retiros directos, asegurando el cumplimiento de ventanas horarias y prioridades de ruta.",
                "Supervisar el seguimiento de guías activas, resolver desviaciones o incidencias reportadas en ruta y verificar el cierre documental completo al retorno de cada unidad.",
                "Controlar la puntualidad y calidad de servicio de las agencias de envío y transportistas externos que operan despachos del país."
              ]
            },
            {
              "proceso": "Facturación logística y transferencia a despacho",
              "items": [
                "Asegurar la continuidad del traspaso entre las estaciones de embalaje, facturación y despacho, gestionando el destrabe de pedidos retenidos por documentación, crédito o permisología de ruta.",
                "Verificar que cada despacho cuente con factura, guía y soportes exigidos antes de autorizar su carga y salida física."
              ]
            },
            {
              "proceso": "Gestión de logística inversa (garantías y devoluciones de cliente)",
              "items": [
                "Supervisar la recepción física, el registro por caso y el almacenamiento segregado de mercancía devuelta en la bodega de garantías o de desecho.",
                "Coordinar la entrega oportuna de unidades de reemplazo o reparadas al canal correspondiente, manteniendo trazabilidad de cada movimiento."
              ]
            },
            {
              "proceso": "Mensajería, correspondencia y transporte administrativo",
              "items": [
                "Supervisar el cumplimiento de la recolección y entrega de valijas administrativas y soportes de tiendas integrados a las rutas programadas de reparto."
              ]
            },
            {
              "proceso": "Gobierno logístico, KPIs y excelencia operativa",
              "items": [
                "Consolidar novedades diarias de cumplimiento de entrega, tiempos de ciclo y rechazos en ruta para alimentar el tablero logístico y ejecutar acciones de mejora en su frente."
              ]
            }
          ]
        },
        {
          "unidad": "E-commerce y Ventas Web",
          "codigo": "4011",
          "reporta_a": "Gerente de E-Commerce",
          "responsabilidades": [
            {
              "proceso": "Gestión operativa de marketplaces LATAM",
              "items": [
                "Monitorear diariamente el cumplimiento de los indicadores de tiempo de respuesta y plazo de despacho exigidos por los marketplaces, previniendo penalizaciones o bloqueos de cuenta.",
                "Supervisar la depuración oportuna de pedidos cancelados o modificados entre las bases operativas y el ERP antes de iniciar su preparación."
              ]
            },
            {
              "proceso": "Preparación, embalaje y escaneo de pedidos e-commerce",
              "items": [
                "Recibir en el WMS los pedidos web liberados y asignarlos a los preparadores con registro de trazabilidad del almacenista y vendedor responsables.",
                "Supervisar el escaneo unidad por unidad, la verificación contra lista de empaque, la adecuación del embalaje según modalidad de entrega y el envío de evidencias para facturación fiscal.",
                "Monitorear la cola de pedidos empacados pendientes de factura o etiqueta y coordinar su destrabe oportuno para evitar retrasos en el corte de despacho."
              ]
            },
            {
              "proceso": "Despacho, retiro en tienda y última milla e-commerce",
              "items": [
                "Definir y coordinar la modalidad de salida de cada pedido web —delivery propio, flota de terceros, courier nacional o retiro en punto de operación— según promesa de entrega.",
                "Contabilizar los paquetes entregados a motorizados y agencias de envío, verificar las firmas de recepción y dar seguimiento a la entrega efectiva al cliente final."
              ]
            },
            {
              "proceso": "Devoluciones y logística inversa e-commerce",
              "items": [
                "Recibir físicamente las devoluciones remitidas por clientes o couriers y clasificar el motivo entre daño en tránsito, cambio sin defecto, retracto o garantía técnica.",
                "Derivar los casos de garantía técnica a Postventa y supervisar el reingreso al inventario del almacén web con marcación clara de estado del producto."
              ]
            },
            {
              "proceso": "Reportería y KPIs de e-commerce",
              "items": [
                "Alimentar periódicamente los tableros operativos de cumplimiento de pedidos web, tiempos de preparación, incidencias de última milla y desempeño de canales digitales."
              ]
            }
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Logística, Ingeniería Industrial, Administración o carrera afín, y especialización o certificación en gestión de operaciones, almacenes o comercio electrónico.",
        "experiencia": "De 7 a 10 años en supervisión de operaciones logísticas, despacho, última milla o cumplimiento de pedidos e-commerce, incluyendo 3 años o más conduciendo equipos operativos.",
        "habilidades": [
          "Supervisión de operaciones de cumplimiento de pedidos (fulfillment), despacho y última milla",
          "Control de inventarios, logística inversa y gestión de niveles de servicio con couriers y marketplaces",
          "Manejo de sistemas de gestión de almacén (WMS), terminales de lectura y plataformas de comercio electrónico",
          "Excel avanzado",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a seguimiento operativo y reportes: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un número determinado de personas",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Operaciones y Logística o Gerencia de E-Commerce (según unidad de adscripción)",
          "Coordinación de Operaciones, Supervisión de Bodega y Analistas de Logística y Tráfico",
          "Ayudantes de Almacén y Choferes asignados al frente operativo",
          "Asesores de Ventas Web, Facturación, Tesorería, Postventa y Servicio al Cliente"
        ],
        "externas": [
          "Agencias de envío, couriers nacionales y flotas de última milla de terceros",
          "Plataformas de marketplaces (seguimiento de acuerdos de nivel de servicio de despacho)",
          "Clientes finales o comerciales en retiros presenciales y coordinación de entregas"
        ]
      },
      "marco_normativo": [
        "Normativa de seguridad y salud ocupacional, manejo de cargas y seguridad vial vigente en el país",
        "Normativa de protección al consumidor, comercio electrónico, facturación y devoluciones aplicable",
        "Políticas operativas de despacho, cumplimiento de pedidos web, logística inversa y estándares de marketplaces de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Ruido, calor en bodegas y zonas de despacho, caídas al mismo o distinto nivel en estanterías y rampas; iluminación y trabajo con pantallas en oficina operativa.",
        "Mecánicos": "Tránsito de transpaletas, montacargas y vehículos de reparto en zonas de carga, caída de mercancía apilada y cortes leves en embalaje.",
        "Psicosociales": "Picos de volumen por campañas digitales, temporadas altas y cierres horarios de couriers y marketplaces; presión por tiempos de entrega y turnos extendidos.",
        "Disergonómicos": "Alternancia entre trabajo de pie en piso de operación, manipulación eventual de paquetes y uso continuo de pantallas, tablets y terminales."
      },
      "riesgos_nota": "En la unidad de Logística, Bodega y Abastecimiento predominan los riesgos físicos y mecánicos propios de bodega y muelles de despacho; en E-commerce y Ventas Web se combina el ambiente de almacén web con gestión continua en pantalla y seguimiento de tiempos de respuesta en marketplaces.",
      "notas": [
        "Cargo compartido del catálogo V6 (código 4011, «Supervisor de Operaciones») entre las familias «Logística, Bodega y Abastecimiento» y «E-commerce y Ventas Web». Se redactan ambos matices con sus respectivas líneas de reporte.",
        "En Logística, Bodega y Abastecimiento, validar la frontera práctica con «Supervisor(a) de Bodega» (4014): 4014 concentra la operación interna del almacén principal (recepción, ubicación, picking y carga en muelle), mientras 4011 cubre la supervisión de despacho, última milla, logística inversa o frentes operativos diferenciados.",
        "En E-commerce y Ventas Web, el rol integra actividades del manual To-Be descritas bajo «Supervisor(a) de Operaciones E-commerce» (10.4, 10.16) y «Supervisor(a) de Bodega / Despacho» del almacén web (10.9, 10.11, 10.14)."
      ]
    },
    "director-mercadeo": {
      "denominacion": "Director(a) de Mercadeo",
      "nombre_v6": "Director de Mercadeo",
      "codigo": "6017",
      "escalon": "Director(a)",
      "apellido": "Corporativo",
      "familias": [
        "Marketing y Contenido"
      ],
      "unidad": "Dirección de Mercadeo (Mercadeo Corporativo en la estructura To-Be)",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Presidente(a) · CEO",
      "supervisa_a": [
        "Gerente Corporativo(a) de Visual Merchandising",
        "Gerente de Unidad de Negocio de Activación y Contenido",
        "Gerente de Unidad de Negocio de Insights y ROI",
        "Gerente de Mercadeo"
      ],
      "objetivo": "Dirigir la estrategia corporativa de mercadeo, conocimiento del consumidor, inversión publicitaria y posicionamiento comercial de las marcas de Grupo Kenex en todos los países donde opera, asegurando la coherencia del calendario anual de campañas y lanzamientos, la disciplina presupuestaria y la maximización del retorno incremental y la salud de marca para respaldar el crecimiento sostenible del negocio.",
      "responsabilidades": [
        {
          "proceso": "Planificación del plan anual de mercadeo y del presupuesto",
          "items": [
            "Estructurar el calendario anual de mercadeo por marca y país —gestionando directamente Cubitt y articulando Casio con la Gerencia de Marca Casio— para evitar solapamientos entre lanzamientos y temporadas clave.",
            "Consolidar el plan anual y el presupuesto corporativo de inversión por marca, país, rubro y canal con su retorno esperado, defendiéndolo ante la Junta Directiva para su aprobación.",
            "Publicar el plan aprobado en las bases corporativas y revisar trimestralmente su desempeño contra los objetivos para reasignar la inversión hacia los países, canales y productos de mayor retorno."
          ]
        },
        {
          "proceso": "Desarrollo y ejecución de campañas",
          "items": [
            "Aprobar el brief de negocio de campañas y lanzamientos regionales, verificando que el concepto creativo y la ejecución cumplan los objetivos comerciales y el presupuesto asignado.",
            "Presentar a la Junta Directiva las campañas de alto alcance y lanzamientos estratégicos de Cubitt y asegurar la distribución oportuna del paquete regional a los equipos de cada país.",
            "Evaluar el cierre de cada campaña contra sus metas de venta, alcance, tráfico e incrementalidad, registrando aprendizajes corporativos para optimizar los ciclos siguientes."
          ]
        },
        {
          "proceso": "Gestión de la identidad y del sistema de marca",
          "items": [
            "Entregar a la Dirección de Diseño y Estrategia de Marca la lectura estratégica del consumidor y del mercado para definir el público objetivo y la promesa de cada marca.",
            "Construir junto con la Dirección de Diseño y Estrategia de Marca el posicionamiento de cada marca y país para someterlo a la aprobación de la Presidencia.",
            "Asegurar que los briefs de productos nuevos y las iniciativas de comunicación reflejen de forma consistente el posicionamiento y los atributos diferenciadores de cada marca."
          ]
        },
        {
          "proceso": "Reportería de mercadeo y medición del desempeño de marca",
          "items": [
            "Integrar y presentar mensualmente ante la Junta Directiva el tablero consolidado de marca e inversión, contrastando resultados frente a presupuesto, forecast y objetivos por marca y país.",
            "Dirigir la medición periódica de la salud de marca —reconocimiento, consideración y recompra— y del retorno incremental de la inversión publicitaria y de lanzamientos.",
            "Traducir las decisiones directivas y hallazgos del tablero mensual en ajustes de prioridades, presupuesto y foco comercial para los equipos regionales y locales."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Suscribir la decisión de aprobación o descarte de cada lanzamiento de producto nuevo junto con Innovación y Desarrollo de Productos, Comercial y Finanzas a partir del brief de consumidor.",
            "Integrar el Comité Comercial como miembro principal y participar en los comités ampliados de Calidad y Mejora Continua y Cultura Organizacional.",
            "Conducir el desarrollo y la evaluación de desempeño de las gerencias de Mercadeo y de Visual Merchandising, asegurando la coordinación entre pauta de marca y pauta de desempeño con E-commerce y Growth."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Mercadeo, Administración, Comunicación Social, Publicidad o carrera afín, y maestría en Mercadeo, Dirección Comercial o Administración de Empresas (MBA).",
        "experiencia": "Más de 15 años en gestión estratégica de mercadeo, construcción de marcas, investigación de consumidor y retorno de inversión publicitaria, incluyendo 5 años o más dirigiendo áreas de mercadeo en empresas comerciales, retail o grupos multipaís.",
        "habilidades": [
          "Estrategia de mercadeo multipaís, arquitectura de portafolio y posicionamiento de marca",
          "Planificación y control de presupuestos de mercadeo, medición de ROI e incrementalidad",
          "Investigación de consumidor, salud de marca, medios de alcance y trade marketing",
          "Articulación de ecosistemas omnicanal (retail físico, mayorista y comercio electrónico)",
          "Excel intermedio",
          "Lark: intermedio",
          "Odoo (ERP): básico (consulta ejecutiva)",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación estratégica)",
          "Herramientas de IA aplicadas a análisis de mercado, consumidor y estrategia: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Excepcional",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Presidencia y Junta Directiva",
          "Comité Comercial, Comité de Calidad y Mejora Continua y Comité de Cultura Organizacional",
          "Dirección de Diseño y Estrategia de Marca y Dirección de Innovación y Desarrollo de Productos",
          "Dirección Comercial (Ventas, E-commerce y Growth, Marca Casio y Planificación de la Demanda)",
          "Dirección de Finanzas, PMO y Gerencias País",
          "Gerencias de Mercadeo y Gerencia Corporativa de Visual Merchandising"
        ],
        "externas": [
          "Casa matriz y representantes regionales de marcas representadas (Casio)",
          "Agencias de medios, investigación de mercados, relaciones públicas y consultoras de marca",
          "Embajadores de alto perfil, aliados estratégicos y socios comerciales regionales"
        ]
      },
      "marco_normativo": [
        "Normativa de publicidad, promociones comerciales, protección al consumidor y privacidad de datos vigente en los países donde opera Grupo Kenex",
        "Lineamientos contractuales y estándares de marca de casas matrices de marcas representadas",
        "Políticas corporativas de gobierno, matriz de aprobación presupuestaria, compras y confidencialidad de la información"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por retorno de inversión y resultados de marca del grupo, carga mental por lanzamientos y cierres, jornadas extendidas y viajes frecuentes entre países.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantalla y traslados largos."
      },
      "notas": [
        "Colisión de código en el catálogo V6: el código 6017 figura asignado tanto a «Director de Mercadeo» como a «CEO»; se conserva para trazabilidad y se señala para depuración del catálogo.",
        "En estructura-tobe-datos.js, Mercadeo corporativo opera como una gerencia corporativa dentro de la Dirección Comercial (agrupando Insights y ROI, Social y Contenido, Cuentas Clave y Trade, y Visual Merchandising), mientras que el catálogo V6 lo ubica como Dirección Corporativa (6017) reportando a Presidencia · CEO; validar escalón y línea de reporte definitivos.",
        "Cargo sin ocupantes hoy (0 ocupantes en el catálogo V6). En el manual de procesos To-Be (Macro 16) sus responsabilidades aparecen bajo el rol «Gerente Corporativo(a) de Mercadeo»."
      ]
    },
    "director-diseno-y-estrategia-de-marca": {
      "denominacion": "Director(a) Corporativo(a) de Diseño y Estrategia de Marca",
      "nombre_v6": "Director de Diseño y Estrategia de Marca",
      "codigo": "6013",
      "escalon": "Director(a)",
      "apellido": "Corporativo",
      "familias": [
        "Marketing y Contenido"
      ],
      "unidad": "Dirección de Diseño y Estrategia de Marca",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Presidente(a) · CEO",
      "supervisa_a": [
        "Gerente Corporativo(a) de Diseño y Creatividad"
      ],
      "objetivo": "Dirigir la estrategia creativa, la identidad visual y el sistema de marca de Grupo Kenex en todos los canales físicos, digitales y presenciales, custodiando la calidad estética, el manual de marca y el modelo de producción creativa interna y externa para asegurar una expresión coherente, distintiva y consistente de cada marca en todos los mercados.",
      "responsabilidades": [
        {
          "proceso": "Gestión de la identidad y del sistema de marca",
          "items": [
            "Construir junto con Mercadeo el posicionamiento de cada marca y traducirlo en identidad, personalidad, tono, territorio visual y principios de diseño para aprobación de la Presidencia.",
            "Aprobar la emisión oficial y cada revisión posterior del manual de marca y del sistema de diseño, garantizando su vigencia como fuente única para equipos internos, proveedores y socios.",
            "Dirigir las auditorías semestrales de coherencia de marca en piezas, plataformas digitales, empaques y puntos de venta, presentando resultados y acciones correctivas a la dirección."
          ]
        },
        {
          "proceso": "Planificación del plan anual de mercadeo y del presupuesto",
          "items": [
            "Estimar los costos de producción creativa y de diseño, la capacidad del equipo interno y los requerimientos de talento externo para el calendario anual de campañas y lanzamientos.",
            "Definir qué capacidades creativas y audiovisuales se internalizan y cuáles se contratan bajo un modelo mixto con freelancers y productoras externas.",
            "Validar la factibilidad de fechas de entrega dentro del calendario corporativo y proponer reprogramaciones o refuerzos de capacidad cuando la demanda exceda los recursos aprobados."
          ]
        },
        {
          "proceso": "Desarrollo y ejecución de campañas",
          "items": [
            "Dirigir la traducción de los briefs aprobados por Mercadeo en conceptos creativos, territorios visuales, contenidos audiovisuales y piezas de campaña de alto estándar.",
            "Aprobar la calidad estética y la fidelidad al sistema de marca de las piezas clave antes de su publicación, respetando el concepto de negocio previamente validado.",
            "Asegurar el gobierno del flujo de tráfico creativo y la administración de la biblioteca corporativa de activos con control de versiones y derechos de uso."
          ]
        },
        {
          "proceso": "Producción central de contenido visual",
          "items": [
            "Aprobar el plan y el presupuesto de producción central de fotografía, video corporativo, animación y piezas tridimensionales dentro del marco presupuestario anual.",
            "Establecer los criterios de dirección creativa y calidad técnica que rigen tanto las producciones internas como las contratadas con agencias y especialistas externos.",
            "Autorizar ajustes de alcance o priorización cuando los requerimientos de producción superen el presupuesto asignado antes de comprometer contrataciones."
          ]
        },
        {
          "proceso": "Diseño de espacios comerciales y estándares de exhibición",
          "items": [
            "Aprobar que los conceptos de tiendas, remodelaciones y guías de exhibición expresen fielmente la identidad de marca y mantengan coherencia con los canales digitales y de campaña.",
            "Evaluar los hallazgos devueltos desde las auditorías en puntos de venta para aprobar actualizaciones al estándar visual y a las guías de exhibición.",
            "Alinear con Visual Merchandising y Desarrollo y Calidad de Productos la aplicación consistente del sistema de marca en espacios, empaques y exhibidores."
          ]
        },
        {
          "proceso": "Diseño de producto digital (webs, correos y app)",
          "items": [
            "Aprobar la calidad visual y la coherencia con el sistema de marca de activos digitales clave como sitios web, flujos de compra y aplicaciones de las marcas.",
            "Asegurar junto con Desarrollo y Calidad de Productos la evolución documentada y la consistencia del sistema de diseño digital en todos los puntos de contacto en línea.",
            "Alinear los estándares de diseño digital con las prioridades de experiencia de usuario y conversión definidas por E-commerce y Growth e Innovación y Desarrollo de Productos."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Integrar el Comité de Cultura Organizacional como miembro principal y participar como invitado ampliado en el Comité Comercial en definiciones de marca.",
            "Conducir la gestión, desarrollo y evaluación del equipo creativo y supervisar el cumplimiento de estándares por parte de agencias, productoras y colaboradores externos.",
            "Velar por la protección de la propiedad intelectual, el resguardo de derechos de imagen y la vigencia legal de todos los activos creativos producidos por el grupo."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Diseño Gráfico, Comunicación Visual, Publicidad, Artes Audiovisuales o carrera afín, y maestría en Dirección Creativa, Estrategia de Marca, Diseño Estratégico o Gerencia.",
        "experiencia": "Más de 15 años en dirección creativa, diseño de identidad corporativa, sistemas de marca y producción audiovisual, incluyendo 5 años o más dirigiendo áreas creativas o de marca en empresas de retail, consumo o agencias regionales.",
        "habilidades": [
          "Estrategia de marca, arquitectura de identidad visual y sistemas de diseño multicanal",
          "Dirección creativa, dirección de arte y supervisión de producción audiovisual, foto y 3D",
          "Gestión de presupuestos de producción creativa, tráfico y modelos mixtos con freelancers",
          "Diseño de experiencia física y digital (UX/UI) alineado a manuales de marca",
          "Herramientas de diseño y prototipado (Adobe Creative Cloud, Figma): intermedio-avanzado",
          "Excel y Lark: intermedio",
          "Odoo (ERP): básico (consulta)",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA generativa y flujo creativo asistido por IA: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Excepcional",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Presidencia y Junta Directiva",
          "Comité de Cultura Organizacional y Comité Comercial",
          "Dirección de Mercadeo y Gerencia Corporativa de Visual Merchandising",
          "Dirección de Innovación y Desarrollo de Productos (Diseño Industrial, Empaque y Producto Digital)",
          "Dirección Comercial (E-commerce y Growth, Retail y Marca Casio) y Dirección de Desarrollo Corporativo"
        ],
        "externas": [
          "Agencias creativas, estudios de diseño, productoras audiovisuales y agencias de arquitectura interior",
          "Freelancers especializados en dirección de arte, diseño digital, fotografía, video y animación",
          "Representantes de identidad de marca de marcas representadas y titulares de licencias"
        ]
      },
      "marco_normativo": [
        "Normativa de propiedad intelectual, derechos de autor, derechos de imagen y uso de marcas vigentes en los países de operación",
        "Regulaciones de publicidad veraz y lineamientos de marcas representadas y licenciantes",
        "Políticas corporativas de identidad de marca, contratación de proveedores creativos, presupuestos y confidencialidad"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina y locaciones de producción, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por la imagen corporativa, presión por plazos de lanzamientos simultáneos, jornadas extendidas y viajes periódicos entre países.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantalla, fatiga visual y traslados largos."
      },
      "notas": [
        "En estructura-tobe-datos.js esta dirección cuenta con dos gerencias corporativas propias —«Creatividad y Contenido Audiovisual» y «Diseño de Identidad de Marca» (que abarcan dirección creativa, dirección de arte y producción audiovisual)— aún sin código independiente en el catálogo V6; se recomienda incorporar sus posiciones al catálogo al desplegar la estructura.",
        "En estructura-tobe-datos.js, Visual Merchandising depende orgánicamente de Mercadeo (bajo Dirección Comercial) y aplica el sistema de marca que fija esta dirección; validar la línea definitiva de supervisión directa sobre la Gerencia de Visual Merchandising.",
        "Cargo sin ocupantes hoy (0 ocupantes en el catálogo V6). Código V6 6013 («Director de Diseño y Estrategia de Marca»)."
      ]
    },
    "gerente-visual-merchandising": {
      "denominacion": "Gerente Corporativo(a) de Visual Merchandising",
      "nombre_v6": "Gerente de visual merchandising",
      "codigo": "5014",
      "escalon": "Gerente de unidad de negocio",
      "apellido": "Corporativo",
      "familias": [
        "Marketing y Contenido"
      ],
      "unidad": "Mercadeo · Gerencia de Visual Merchandising",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) de Mercadeo",
      "supervisa_a": [
        "Ejecutivo(a) de Visual Merchandising"
      ],
      "objetivo": "Dirigir la estrategia, los estándares de exhibición, el diseño de espacios comerciales y la producción central de fotografía, animación y piezas tridimensionales de Grupo Kenex en todos los países, asegurando una ejecución homogénea y rentable de la imagen de marca en tiendas propias, clientes mayoristas, eventos y activos visuales de campaña.",
      "responsabilidades": [
        {
          "proceso": "Visual merchandising y ejecución de la imagen en punto de venta",
          "items": [
            "Establecer la metodología común de montaje, mantenimiento y auditoría visual para tiendas propias, clientes mayoristas, eventos y pop-ups en todos los mercados del grupo.",
            "Planificar junto con Retail y la PMO el mobiliario, los montajes y el calendario de aperturas y remodelaciones a partir de los conceptos de espacio aprobados.",
            "Aprobar presupuestos de producción gráfica, material POP y mobiliario dentro de su nivel de autoridad, asegurando el cumplimiento de la política corporativa de compras.",
            "Consolidar mensualmente los indicadores de ejecución, gasto real y cumplimiento del estándar en puntos de venta, compartiendo hallazgos con Diseño y Estrategia de Marca."
          ]
        },
        {
          "proceso": "Diseño de espacios comerciales y estándares de exhibición",
          "items": [
            "Levantar el brief de nuevos espacios, remodelaciones o guías de exhibición integrando objetivo comercial, tráfico, surtido, medidas reales y restricciones de cada local.",
            "Conducir el desarrollo conceptual de interiores con agencias externas y definir mobiliario tipo, material POP, señalética y planogramas por canal en coherencia con el sistema de marca.",
            "Validar nuevos conceptos de exhibición mediante pilotos en tienda junto con Retail antes de extenderlos y publicar los estándares aprobados en la biblioteca corporativa de activos."
          ]
        },
        {
          "proceso": "Producción central de contenido visual",
          "items": [
            "Planificar la producción central de fotografía de campaña y producto, animación y piezas tridimensionales definiendo qué se ejecuta internamente y qué mediante freelancers o productoras.",
            "Gestionar presupuestos, cotizaciones, calendario de sesiones y reserva documentada de muestras con Logística, ajustando alcances cuando un plan exceda el presupuesto aprobado.",
            "Verificar la fidelidad de los entregables visuales contra el brief y la ficha técnica del producto, archivar las versiones finales con sus derechos vigentes y cerrar el costo real contra presupuesto."
          ]
        },
        {
          "proceso": "Desarrollo y ejecución de campañas",
          "items": [
            "Recibir la pieza principal y la guía de exhibición de cada campaña aprobada para programar su bajada al punto de venta en todos los países.",
            "Coordinar la producción y distribución oportuna del material de exhibición para asegurar su instalación en tiendas y clientes mayoristas el día de lanzamiento.",
            "Alinear las prioridades de exhibición de lanzamientos y campañas promocionales con Retail, Ventas al Mayor y Cuentas Clave y Trade."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Conducir la formación y evaluación de desempeño del equipo de Visual Merchandising y brindar lineamiento técnico a los encargados de montaje en los distintos países.",
            "Administrar el presupuesto del estudio de producción y de la operación visual controlando proveedores calificados, plazos y calidad de materiales.",
            "Velar por el cumplimiento de normas de seguridad laboral durante los montajes en tiendas y clientes y por la custodia de muestras de producto y activos del estudio."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Diseño Industrial, Arquitectura, Diseño de Interiores, Mercadeo, Publicidad o carrera afín, y posgrado (especialización o maestría) en Visual Merchandising, Retail Design, Mercadeo o Gerencia.",
        "experiencia": "De 8 a 12 años en visual merchandising, diseño de espacios comerciales, producción gráfica y dirección de producción visual en retail o marcas de consumo con operación en más de un país.",
        "habilidades": [
          "Visual merchandising, arquitectura comercial, planogramas y experiencia en punto de venta",
          "Producción de material POP, mobiliario comercial, exhibidores y trade marketing",
          "Gestión de estudio de producción fotográfica, animación (motion) y modelado 3D",
          "Administración presupuestaria, negociación con proveedores gráficos y control de costos",
          "Herramientas de diseño y lectura de planos (Adobe Creative Cloud, AutoCAD/SketchUp): intermedio",
          "Excel y Lark: intermedio",
          "Odoo (ERP): básico (consulta)",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a visualización y flujos de producción: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección de Mercadeo y Dirección de Diseño y Estrategia de Marca",
          "Gerencias de Mercadeo país y Ejecutivos de Visual Merchandising",
          "Gerencias de Retail, Ventas al Mayor, Cuentas Clave y Trade y PMO (aperturas y remodelaciones)",
          "Dirección de Compras (Compras Internas · Procura) y Operaciones y Logística (traslados de muestras)"
        ],
        "externas": [
          "Agencias de diseño de interiores y arquitectura comercial",
          "Proveedores de mobiliario, producción gráfica, material POP e instalación",
          "Fotógrafos, productoras y freelancers de 3D y animación"
        ]
      },
      "marco_normativo": [
        "Normas de seguridad y salud ocupacional para trabajos de montaje, instalaciones en locales y uso de herramientas",
        "Reglamentos operativos de centros comerciales, permisos de instalación y normas de exhibición de marcas representadas",
        "Políticas corporativas de identidad de marca, compras, proveedores calificados, presupuestos y derechos de imagen"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, estudio y locales en montaje, caídas al mismo nivel o por inspección en obra.",
        "Mecánicos": "Contacto eventual con herramientas de montaje, cortes o golpes durante supervisión de instalaciones de exhibidores y mobiliario.",
        "Psicosociales": "Alta responsabilidad por aperturas y lanzamientos simultáneos, jornadas extendidas, montajes fuera de horario comercial y viajes frecuentes entre países.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantalla, recorridos extensos en tienda y traslados largos."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Gerente de visual merchandising» (código 5014). Se normaliza a «Gerente Corporativo(a) de Visual Merchandising» (escalón Gerente de unidad de negocio, apellido Corporativo) por su alcance multipaís.",
        "En el catálogo V6 no existe un cargo separado de Coordinador(a) de Visual Merchandising país; este cargo supervisa directamente al Ejecutivo(a) de Visual Merchandising (2019) y articula funcionalmente los montajes con Mercadeo país.",
        "En estructura-tobe-datos.js y el manual To-Be (16.10), esta gerencia lleva además el estudio central de producción de fotografía, motion y 3D y la biblioteca de piezas aprobadas; validar si mantiene ese alcance bajo Mercadeo o si se articula orgánicamente con Diseño y Estrategia de Marca."
      ]
    },
    "gerente-mercadeo": {
      "denominacion": "Gerente de Mercadeo",
      "nombre_v6": "Gerente de Mercadeo",
      "codigo": "4512",
      "escalon": "Gerente",
      "apellido": "País",
      "familias": [
        "Marketing y Contenido"
      ],
      "unidad": "Mercadeo · gerencia país",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) de Mercadeo",
      "supervisa_a": [
        "Coordinador(a) de Mercadeo",
        "Especialista de Mercadeo"
      ],
      "objetivo": "Dirigir la planificación, adaptación y ejecución del plan de mercadeo de las marcas de Grupo Kenex en su país, asegurando la disciplina presupuestaria local, el despliegue oportuno de campañas, contenido, influencers, trade y activaciones, y la entrega de resultados medibles en ventas y posicionamiento alineados a los lineamientos corporativos.",
      "responsabilidades": [
        {
          "proceso": "Planificación del plan anual de mercadeo y del presupuesto",
          "items": [
            "Proponer el plan anual de mercadeo del país sobre el calendario regional, detallando acciones mensuales, eventos, activaciones, influencers, trade y montajes con presupuesto y objetivo medible por rubro.",
            "Controlar mensualmente la ejecución del presupuesto local por rubro y justificar ante la Dirección de Mercadeo cualquier solicitud de reasignación.",
            "Rendir al cierre de cada ciclo el balance completo entre la inversión ejecutada en el país y los resultados comerciales y de marca producidos."
          ]
        },
        {
          "proceso": "Adaptación local y despliegue por país de la comunicación regional",
          "items": [
            "Aprobar las piezas adaptadas a moneda, precios, idioma local y formatos de los canales del país, velando por el cumplimiento estricto del manual de marca.",
            "Confirmar antes de fijar la salida de promociones o descuentos locales que cuenten con aprobación comercial y permisos regulatorios vigentes.",
            "Alinear con las gerencias locales de Retail, E-commerce y Ventas al Mayor la activación sincronizada de lanzamientos y campañas en todos los canales del país."
          ]
        },
        {
          "proceso": "Gestión de contenido, redes sociales y comunidad",
          "items": [
            "Entregar cada mes al equipo de contenido el balance de ventas, referencias de baja rotación, lanzamientos, promociones y fechas locales para orientar el calendario editorial.",
            "Activar y dirigir el protocolo de crisis ante reclamos públicos críticos o incidentes de seguridad de producto, coordinando con Postventa y la Dirección de Mercadeo la respuesta de fondo.",
            "Revisar el reporte mensual de desempeño de redes cruzándolo con la venta del país para definir ajustes de contenidos, formatos y frecuencias en el ciclo siguiente."
          ]
        },
        {
          "proceso": "Gestión de influencers, embajadores y alianzas de marca",
          "items": [
            "Definir las necesidades de embajadores, influencers de campaña, atletas y alianzas de marca del país con objetivos concretos y asignación presupuestaria.",
            "Aprobar los acuerdos de influencers de campaña e intercambios dentro del presupuesto local, priorizando con Comercial referencias de baja rotación cuando exista contraprestación en especie.",
            "Elevar a la Dirección de Mercadeo y a la Junta Directiva las propuestas de embajadores de alto perfil y alianzas de marca estratégicas para su autorización.",
            "Decidir al vencimiento de cada acuerdo su renovación o cierre con base en los resultados medidos y asegurar la comunicación oportuna al creador."
          ]
        },
        {
          "proceso": "Reportería de mercadeo y medición del desempeño de marca",
          "items": [
            "Consolidar mensualmente campañas, eventos, activaciones, acciones con clientes clave y colaboraciones con creadores del país contrastando inversión real contra objetivo.",
            "Asegurar la entrega del informe de resultados y aprendizajes de cada evento o activación dentro de las dos semanas posteriores a su realización.",
            "Aportar al tablero regional de marca e inversión los insumos locales, desviaciones detectadas y propuestas de ajuste para el mes siguiente."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Conducir el desarrollo y la evaluación de desempeño del Coordinador(a) de Mercadeo y del Especialista de Mercadeo, fortaleciendo las capacidades técnicas y operativas del equipo local.",
            "Asegurar que las contrataciones de agencias, eventos, producción local y medios cumplan la política de compras y proveedores calificados del grupo.",
            "Participar en la planificación comercial mensual del país junto con Gerencia País, Retail, Ventas al Mayor y E-commerce para sincronizar acciones de demanda y exhibición."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Mercadeo, Comunicación Social, Publicidad, Administración o carrera afín, y posgrado (especialización o maestría) en Mercadeo, Mercadeo Digital o Gerencia.",
        "experiencia": "De 10 a 15 años en gestión de mercadeo, marcas, campañas, trade marketing y activaciones, incluyendo 5 años o más dirigiendo áreas de mercadeo en empresas de retail, consumo masivo o comercio electrónico.",
        "habilidades": [
          "Planificación y ejecución de mercadeo local, gestión de marca y lanzamientos",
          "Trade marketing, activaciones presenciales, eventos y gestión de influencers",
          "Administración presupuestaria por rubro y análisis de retorno de campañas",
          "Gestión de protocolos de crisis reputacional y normativa publicitaria local",
          "Excel y Lark: intermedio",
          "Odoo (ERP): básico (consulta)",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a mercadeo y productividad: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos responsables de un subproceso",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección de Mercadeo y Gerencia Corporativa de Visual Merchandising",
          "Gerente País y Gerencias país de Retail, E-commerce, Ventas al Mayor, Postventa y Administración y Finanzas",
          "Gerencia de Marca Casio y Cuentas Clave y Trade",
          "Coordinación de Mercadeo y Especialista de Mercadeo"
        ],
        "externas": [
          "Agencias locales de medios, eventos, relaciones públicas y producción",
          "Influencers, creadores de contenido, atletas y socios de alianzas locales",
          "Clientes mayoristas (acciones de trade y coinversión) y autoridades locales de publicidad o protección al consumidor"
        ]
      },
      "marco_normativo": [
        "Normativa local de publicidad, sorteos, promociones comerciales, protección al consumidor y privacidad de datos",
        "Lineamientos de marca de Cubitt y normas de gestión regional de Casio",
        "Políticas internas de presupuesto, compras locales, contratación de creadores y manejo de crisis reputacional de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación, cableado y equipos de producción en oficina y recintos de eventos, caídas al mismo nivel en montajes de activaciones.",
        "Psicosociales": "Presión por plazos de lanzamientos y campañas, atención de crisis reputacionales y asistencia a eventos o activaciones fuera del horario habitual.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso intensivo de pantalla y desplazamientos locales frecuentes."
      },
      "notas": [
        "Corresponde al código V6 4512 («Gerente de Mercadeo», escalón Gerente, apellido País) y a la gerencia país de Mercadeo en estructura-tobe-datos.js.",
        "En el manual To-Be (Macro 16) conduce la ejecución local del plan de Cubitt y la ejecución en el país del plan anual de Casio (siguiendo los lineamientos de la Gerencia de Marca Casio).",
        "En mercados donde opera la figura de Gerente País, coordina localmente presupuestos de eventos, planificación mensual comercial y validación de requisitos locales de promociones."
      ]
    },
    "especialista-mercadeo": {
      "denominacion": "Especialista de Mercadeo",
      "nombre_v6": "Especialista de Mercadeo",
      "codigo": "3518",
      "escalon": "Especialista",
      "apellido": null,
      "familias": [
        "Marketing y Contenido"
      ],
      "unidad": "Mercadeo · especialidad técnica (Pauta de Marca, Insights y ROI)",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Mercadeo",
      "supervisa_a": [],
      "objetivo": "Diseñar y optimizar técnicamente la pauta digital de marca, los estudios de consumidor y los modelos de retorno de inversión de mercadeo en su ámbito de operación, asegurando la precisión de la atribución, la eficiencia del gasto publicitario y la generación de insumos analíticos confiables para las decisiones comerciales y de marca.",
      "responsabilidades": [
        {
          "proceso": "Desarrollo y ejecución de campañas",
          "items": [
            "Configurar y activar la pauta digital de marca en plataformas publicitarias con registro completo en Lark de textos, piezas, páginas de destino, presupuestos y vigencias.",
            "Verificar el funcionamiento técnico de etiquetas, eventos de conversión y trazabilidad antes del lanzamiento de cada campaña.",
            "Analizar diariamente el rendimiento en plataformas y semanalmente por campaña para pausar anuncios de bajo desempeño, escalar los efectivos y solicitar la rotación de piezas desgastadas."
          ]
        },
        {
          "proceso": "Reportería de mercadeo y medición del desempeño de marca",
          "items": [
            "Consolidar en los primeros cinco días de cada mes la inversión publicitaria de marca y desempeño junto con indicadores de redes, correo y comunidad sin duplicar registros.",
            "Cruzar la inversión de mercadeo contra los datos de venta por país, canal, producto y promoción para evaluar la rentabilidad de cada campaña.",
            "Calcular el retorno y la venta incremental de campañas principales mediante pruebas de grupo de control y ejecutar el seguimiento semestral de salud de marca."
          ]
        },
        {
          "proceso": "Planificación del plan anual de mercadeo y del presupuesto",
          "items": [
            "Elaborar análisis históricos de desempeño por canal, estacionalidad, competencia y precios para sustentar técnicamente las proyecciones del plan anual y los briefs de consumidor.",
            "Articular técnicamente con E-commerce y Growth la delimitación entre pauta de marca y pauta de desempeño evitando superposición de audiencias o conteo doble de presupuesto.",
            "Estimar metas de alcance, frecuencia, costo por resultado y retorno esperado para respaldar las decisiones de asignación y reasignación presupuestaria."
          ]
        },
        {
          "proceso": "Gestión de influencers, embajadores y alianzas de marca",
          "items": [
            "Evaluar técnicamente métricas de audiencia, afinidad, alcance real y desempeño de creadores candidatos para orientar la selección de perfiles con mayor impacto.",
            "Establecer parámetros de trazabilidad, enlaces medibles y criterios técnicos de evaluación de retorno para campañas con influencers y alianzas de marca.",
            "Analizar el desempeño acumulado de los acuerdos vigentes para emitir recomendaciones objetivas de optimización, renovación o cierre ante la Gerencia."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Estandarizar metodologías de etiquetado de campañas, atribución, encuestas de consumidor y tableros técnicos de mercadeo en coordinación con el gobierno de datos.",
            "Asesorar técnicamente a la Gerencia y a la Coordinación de Mercadeo en buenas prácticas de medios pagos, analítica y lectura del consumidor sin ejercer supervisión de personal.",
            "Velar por el cumplimiento de las políticas publicitarias de plataformas digitales y de las normas de privacidad en el manejo de audiencias y datos de clientes."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Mercadeo, Publicidad, Estadística, Economía, Ingeniería Industrial o carrera afín.",
        "experiencia": "De 5 a 7 años en gestión y optimización de medios digitales (paid media), analítica de mercadeo, medición de ROI e investigación de consumidor en retail o comercio electrónico.",
        "habilidades": [
          "Planificación, compra y optimización de medios digitales (Meta Ads, Google Ads y plataformas afines)",
          "Analítica web y de campañas, atribución, pruebas de incrementalidad y grupos de control",
          "Investigación de consumidor, análisis de competencia, precios y estudios de salud de marca",
          "Excel avanzado (modelado de datos, cruces y análisis estadístico aplicado)",
          "Tableros de gestión (Power BI / Looker Studio): intermedio-avanzado",
          "Lark: intermedio y Odoo (ERP): básico (consulta)",
          "Herramientas de IA aplicadas a análisis de datos, segmentación y pruebas creativas: intermedio",
          "Inglés: intermedio (lectura de documentación técnica y plataformas publicitarias)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Mercadeo y Dirección de Mercadeo",
          "Coordinación de Mercadeo y Analista de Contenido y Diseño",
          "Equipos de E-commerce y Growth (coordinación de pauta de marca y desempeño)",
          "Analistas de Datos / Inteligencia de Negocio y Dirección de Diseño y Estrategia de Marca"
        ],
        "externas": [
          "Soporte técnico de plataformas publicitarias digitales y herramientas de analítica",
          "Proveedores de estudios de mercado, encuestas y paneles de consumidor",
          "Agencias digitales especializadas en pauta o medición (intercambio técnico)"
        ]
      },
      "marco_normativo": [
        "Normativa vigente de protección de datos personales, privacidad digital y publicidad en línea",
        "Políticas publicitarias y términos de uso de plataformas digitales de medios",
        "Lineamientos corporativos de gobierno del dato, presupuesto de medios y confidencialidad de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Carga mental por monitoreo continuo de campañas activas, cierres mensuales de reportería y presión por optimización de resultados; trabajo prolongado frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, fatiga visual."
      },
      "notas": [
        "Corresponde al código V6 3518 («Especialista de Mercadeo», escalón Especialista: trayectoria técnica sin personas a cargo, equivalente en grado a Coordinador(a) I pero bajo el nivel de competencias «Analistas y especialistas»).",
        "Agrupa en el catálogo V6 los roles especializados del manual To-Be (Macro 16): «Trafficker de campañas (Mercadeo)» (16.2) y «Analista de Insights y ROI» (16.8 y 16.9), junto con el soporte analítico a la evaluación de influencers (16.6).",
        "Validar con el equipo si este rol se ubica en cada país o si una parte de sus funciones (Insights y ROI / Trafficker regional) se centraliza bajo la Dirección de Mercadeo."
      ]
    },
    "coordinador-mercadeo": {
      "denominacion": "Coordinador(a) de Mercadeo",
      "nombre_v6": "Coordinador de Mercadeo",
      "codigo": "3513",
      "escalon": "Coordinador(a) I",
      "apellido": "País",
      "familias": [
        "Marketing y Contenido"
      ],
      "unidad": "Mercadeo · coordinación país",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Mercadeo",
      "supervisa_a": [
        "Analista de Contenido y Diseño",
        "Asistente de Mercadeo"
      ],
      "objetivo": "Coordinar y supervisar la ejecución operativa de las campañas locales, el calendario de contenido en redes sociales, la gestión de influencers y las activaciones de trade marketing del país, asegurando el cumplimiento de plazos, trámites regulatorios, estándares de marca y calidad de entregables del equipo operativo bajo su cargo.",
      "responsabilidades": [
        {
          "proceso": "Adaptación local y despliegue por país de la comunicación regional",
          "items": [
            "Identificar los ajustes locales necesarios en cada campaña regional —tono, precios, moneda, impuestos, vigencias y formatos de canales— y registrar la solicitud en Lark.",
            "Tramitar con anticipación los permisos ante autoridades de protección al consumidor o municipales requeridos para promociones y publicidad local.",
            "Coordinar la activación oportuna de campañas y promociones en redes sociales, plataformas web, tiendas y clientes mayoristas, reportando las evidencias de despliegue y cargando nuevos materiales a la biblioteca de activos."
          ]
        },
        {
          "proceso": "Gestión de contenido, redes sociales y comunidad",
          "items": [
            "Construir con quince días de anticipación el calendario editorial mensual del país por marca, integrando la línea regional y las prioridades comerciales entregadas por la Gerencia.",
            "Solicitar las artes derivadas del concepto central al área de diseño y asignar las producciones ágiles al equipo de contenido con formato, idea, textos y fecha de entrega.",
            "Aprobar el contenido orgánico cotidiano, programar publicaciones en horarios de mejor desempeño, supervisar la atención a la comunidad y preparar el reporte mensual de desempeño de redes."
          ]
        },
        {
          "proceso": "Gestión de influencers, embajadores y alianzas de marca",
          "items": [
            "Coordinar la búsqueda, verificación de reputación, negociación operativa y formalización de acuerdos con influencers locales sobre la plantilla vigente y con revisión legal cuando corresponda.",
            "Integrar las publicaciones de creadores y aliados al calendario editorial del país, verificando la entrega del brief, la identificación publicitaria obligatoria y la cesión de derechos.",
            "Supervisar el seguimiento mensual de entregables, alcance e interacción en la base de influencers para sustentar las decisiones de renovación de la Gerencia."
          ]
        },
        {
          "proceso": "Gestión de solicitudes y tráfico creativo",
          "items": [
            "Canalizar por el formulario único las solicitudes locales de artes y piezas gráficas asegurando información completa de objetivos, medidas, textos y fechas reales.",
            "Confirmar por escrito precios, vigencias, condiciones y unidades ofertadas de cada promoción durante la revisión de piezas antes de autorizar su cierre.",
            "Controlar el cumplimiento de plazos del flujo creativo y distribuir los enlaces de archivos finales aprobados a los canales y proveedores responsables de publicación o producción."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Planificar la carga de trabajo y supervisar la formación y el desempeño del Analista de Contenido y Diseño y del Asistente de Mercadeo.",
            "Coordinar la producción y ejecución en campo de eventos presenciales, activaciones de marca y acciones de trade marketing con clientes del país.",
            "Verificar cotizaciones, cumplimiento de proveedores locales y soportes de ejecución de gasto conforme a la política de compras y el presupuesto asignado por la Gerencia."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Mercadeo, Comunicación Social, Publicidad, Diseño o carrera afín.",
        "experiencia": "De 5 a 7 años en ejecución de campañas de mercadeo, gestión de redes sociales, contenido, trade marketing o activaciones, incluyendo 1 a 2 años conduciendo equipos.",
        "habilidades": [
          "Coordinación de campañas multicanal, calendarios editoriales y gestión de comunidades digitales",
          "Ejecución de eventos, activaciones presenciales, trade marketing y gestión de influencers",
          "Trámite de permisos promocionales y verificación de estándares de identidad de marca",
          "Excel y Lark: intermedio",
          "Odoo (ERP): básico (consulta de precios y productos)",
          "Tableros de gestión (Power BI) y herramientas de analítica de redes: intermedio",
          "Herramientas de IA aplicadas a redacción, planificación editorial y control operativo: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un equipo responsable de una función",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Mercadeo del país",
          "Analista de Contenido y Diseño y Asistente de Mercadeo",
          "Especialista de Mercadeo y Ejecutivo(a) de Visual Merchandising",
          "Equipos locales de E-commerce, Retail, Ventas al Mayor, Servicio al Cliente y Logística",
          "Equipo de Diseño y Estrategia de Marca (tráfico creativo)"
        ],
        "externas": [
          "Influencers, creadores de contenido y agencias locales de representación",
          "Proveedores de eventos, producción de activaciones, impresión y medios locales",
          "Entes municipales o autoridades de protección al consumidor (trámite de permisos promocionales)"
        ]
      },
      "marco_normativo": [
        "Normativa local de promociones comerciales, identificación de publicidad pagada, protección al consumidor y permisos municipales",
        "Manuales de marca de Cubitt, lineamientos de Casio y manual regional de respuestas de atención al cliente",
        "Políticas internas de compras locales, manejo de crisis en redes y control documental de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación, cableado y equipos de producción en oficina y recintos de eventos, caídas al mismo nivel durante montajes y activaciones.",
        "Psicosociales": "Presión por plazos de campañas, cierres editoriales, atención de incidencias en eventos y actividades fuera de horario habitual.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso intensivo de pantalla y jornadas de pie durante eventos o activaciones."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Coordinador de Mercadeo» (código 3513, escalón Coordinador(a) I, apellido País).",
        "Agrupa en el catálogo V6 las coordinaciones país de Mercadeo definidas en estructura-tobe-datos.js y el manual To-Be (Macro 16): Marca Cubitt, Marca Casio (ejecución local), Social y Contenido (16.5) y Trade y Activaciones.",
        "Se distingue del Especialista de Mercadeo (3518) por dirigir directamente al equipo operativo local y coordinar la ejecución integral de campañas, contenido y activaciones en el país."
      ]
    },
    "ejecutivo-visual-merchandising": {
      "denominacion": "Ejecutivo(a) de Visual Merchandising",
      "nombre_v6": "Ejecutivo de Visual Merchandising",
      "codigo": "2019",
      "escalon": "Analista I",
      "apellido": null,
      "familias": [
        "Marketing y Contenido"
      ],
      "unidad": "Mercadeo · Visual Merchandising (operación en punto de venta)",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente Corporativo(a) de Visual Merchandising",
      "supervisa_a": [],
      "objetivo": "Ejecutar el montaje, mantenimiento y auditoría del material de exhibición, mobiliario y comunicación visual en tiendas propias, clientes mayoristas y eventos según los estándares y planogramas vigentes, asegurando una presentación impecable de las marcas de Grupo Kenex, la vigencia de precios y promociones, y el registro oportuno de evidencias en campo.",
      "responsabilidades": [
        {
          "proceso": "Visual merchandising y ejecución de la imagen en punto de venta",
          "items": [
            "Relevar en campo medidas reales, espacios disponibles y condiciones técnicas de tiendas propias y clientes mayoristas para documentar cada solicitud en Lark.",
            "Instalar mobiliario, exhibidores, señalética, vitrinas y material POP conforme a la guía de exhibición y el manual de marca, retirando oportunamente el material vencido o deteriorado.",
            "Auditar cada punto de venta visitado contra el planograma vigente —orden de exhibición, iluminación, precio visible y material activo— registrando fotografías fechadas del antes y del después en Lark.",
            "Verificar la calidad física y fidelidad de color del material gráfico o mobiliario entregado por proveedores antes de su instalación, reportando desviaciones a la Gerencia."
          ]
        },
        {
          "proceso": "Adaptación local y despliegue por país de la comunicación regional",
          "items": [
            "Ejecutar la instalación del material visual de cada campaña o promoción en tiendas propias y clientes mayoristas dentro de las fechas de lanzamiento acordadas.",
            "Confirmar que los precios promocionales estén cargados en el ERP antes de que el punto de venta imprima y exhiba las etiquetas o habladores de campaña.",
            "Remitir los registros fotográficos y constancias de instalación que acreditan el cumplimiento del despliegue visual en cada punto de venta."
          ]
        },
        {
          "proceso": "Diseño de espacios comerciales y estándares de exhibición",
          "items": [
            "Ejecutar en tienda las pruebas piloto de nuevos formatos de exhibición, mobiliario o señalética recopilando observaciones prácticas sobre instalación y respuesta operativa.",
            "Reportar a la Gerencia de Visual Merchandising restricciones físicas de locales o aspectos del estándar que dificulten el montaje o su mantenimiento cotidiano.",
            "Orientar operativamente al personal de tiendas sobre el cuidado diario y la correcta reposición de producto sobre los exhibidores instalados."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Registrar comprobantes de entrega, traslados de material POP y soportes de gasto operativo asociados a cada montaje y ruta de visitas.",
            "Cuidar las herramientas de instalación, muestras de exhibición y materiales promocionales asignados aplicando las normas de seguridad laboral en cada punto de venta.",
            "Cumplir el cronograma de rutas de mantenimiento y montajes programados, incluyendo jornadas coordinadas fuera del horario comercial en aperturas o cambios de campaña."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título de técnico superior universitario o título universitario en Diseño Industrial, Diseño de Interiores, Diseño Gráfico, Mercadeo, Publicidad o carrera afín.",
        "experiencia": "De 0 a 2 años en visual merchandising, montaje de exhibiciones comerciales, producción gráfica o ambientación de puntos de venta en retail.",
        "habilidades": [
          "Interpretación de planogramas, guías de exhibición, planos básicos y toma de medidas en campo",
          "Técnicas de montaje de material POP, vinilos, exhibidores, iluminación y mobiliario comercial",
          "Control básico de calidad de impresión, acabados gráficos y mantenimiento de exhibiciones",
          "Excel intermedio y Lark básico (registro de auditorías y evidencias)",
          "Odoo (ERP): básico (consulta de precios y surtido)",
          "Herramientas básicas de edición visual y fotografía de registro con móvil",
          "Herramientas de IA de apoyo operativo: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "No",
        "Resguardo de documentos": "No"
      },
      "relaciones": {
        "internas": [
          "Gerencia Corporativa de Visual Merchandising",
          "Gerencia y Coordinación de Mercadeo del país",
          "Gerentes de Tienda y equipos de Retail",
          "Ejecutivos Comerciales de Ventas al Mayor y personal de Bodega (despacho de material POP)"
        ],
        "externas": [
          "Encargados y personal operativo de clientes mayoristas y cadenas (coordinación de exhibición)",
          "Proveedores de impresión gráfica, mobiliario e instaladores externos",
          "Administraciones de centros comerciales (permisos operativos de montaje)"
        ]
      },
      "marco_normativo": [
        "Normas de seguridad y salud ocupacional en trabajos de montaje, uso de escaleras y manipulación de cargas y herramientas",
        "Reglamentos internos de montaje y horarios de centros comerciales y clientes mayoristas",
        "Manual de marca, guías de exhibición y procedimientos de control de precios y material POP de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Trabajo en altura sobre escaleras, caídas al mismo o distinto nivel, iluminación de montaje y desplazamiento constante entre puntos de venta.",
        "Mecánicos": "Uso de herramientas manuales de montaje, cortes con material gráfico o embalajes, golpes y atrapamientos con exhibidores y mobiliario.",
        "Psicosociales": "Montajes nocturnos o fuera de horario comercial, plazos ajustados de aperturas y cambios simultáneos de campaña.",
        "Disergonómicos": "Traslado y levantamiento de exhibidores y cajas de material POP, posturas forzadas y trabajo prolongado de pie."
      },
      "notas": [
        "Corresponde al código V6 2019 («Ejecutivo de Visual Merchandising», escalón Analista I).",
        "En el manual To-Be (16.7 y 16.4) ejecuta la instalación y auditoría en punto de venta del «Ejecutivo(a) de Visual Merchandising»; en países sin coordinación visual propia, apoya además el relevamiento de medidas y seguimiento de producción gráfica bajo guía de la Gerencia.",
        "Aunque reporta a la Gerencia Corporativa de Visual Merchandising (5014), articula diariamente accesos a tiendas, lanzamientos y prioridades locales con la Gerencia de Mercadeo país, Retail y Ventas al Mayor."
      ]
    },
    "analista-contenido-y-diseno": {
      "denominacion": "Analista de Contenido y Diseño",
      "nombre_v6": "Analista de Contenido y Diseño",
      "codigo": "2011",
      "escalon": "Analista I",
      "apellido": null,
      "familias": [
        "Marketing y Contenido"
      ],
      "unidad": "Mercadeo · Contenido, Redes y Diseño Local",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Coordinador(a) de Mercadeo",
      "supervisa_a": [],
      "objetivo": "Ejecutar la producción de contenido ágil para redes sociales, la adaptación gráfica local de piezas de campaña y la atención diaria de la comunidad digital bajo los lineamientos del manual de marca y el calendario editorial, asegurando calidad visual, oportunidad en las publicaciones y una respuesta precisa a las interacciones de los usuarios.",
      "responsabilidades": [
        {
          "proceso": "Gestión de contenido, redes sociales y comunidad",
          "items": [
            "Producir contenido ágil —fotografías, videos cortos, piezas editadas y coberturas en sesiones o activaciones— alineado con la estética de marca y entregarlo a revisión con textos y etiquetas propuestos.",
            "Atender mensajes y comentarios en redes sociales aplicando las respuestas oficiales del manual de atención y derivar con datos completos las consultas de compra a ventas y los casos de garantía a servicio al cliente.",
            "Escalar en menos de una hora a la Coordinación y Gerencia cualquier reclamo público que escale o involucre seguridad o fallas de producto, pausando inmediatamente publicaciones sobre la referencia afectada."
          ]
        },
        {
          "proceso": "Adaptación local y despliegue por país de la comunicación regional",
          "items": [
            "Adaptar las piezas madre de campañas regionales a formatos locales —banners web, marketplaces, pauta en redes, material impreso y vallas— sin salirse del manual de marca.",
            "Incorporar precios, monedas, impuestos y vigencias locales verificadas en cada pieza promocional y presentarla para aprobación previa a su publicación.",
            "Consultar a través de la Coordinación con Diseño y Estrategia de Marca cualquier requerimiento que implique modificar elementos del concepto o la identidad original."
          ]
        },
        {
          "proceso": "Gestión de solicitudes y tráfico creativo",
          "items": [
            "Desarrollar y ajustar piezas gráficas asignadas reutilizando plantillas y activos vigentes de la biblioteca corporativa para agilizar los tiempos de entrega.",
            "Controlar ortografía, medidas, resolución, peso de archivo, logotipos y coherencia con la ficha técnica del producto antes de presentar cada versión final.",
            "Archivar los archivos finales aprobados en la biblioteca de activos con nomenclatura estandarizada, campaña, mercado y vigencia para su consulta y reutilización."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Recopilar métricas básicas de alcance, interacción, crecimiento de comunidad y consultas frecuentes para alimentar el reporte mensual de contenido.",
            "Mantener organizados los archivos editables, bancos de fotos locales y material audiovisual recopilado en coberturas y activaciones de marca.",
            "Apoyar la revisión técnica y visual de las piezas publicadas por creadores locales para verificar su adecuación al brief y la identificación publicitaria requerida."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título de técnico superior universitario o título universitario en Diseño Gráfico, Comunicación Social, Publicidad, Mercadeo Digital o carrera afín.",
        "experiencia": "De 0 a 2 años en diseño gráfico, creación de contenido digital, edición de fotografía y video corto o gestión de comunidades en redes sociales.",
        "habilidades": [
          "Diseño gráfico y adaptación de piezas digitales e impresas (Adobe Photoshop, Illustrator, Figma o Canva profesional)",
          "Creación y edición ágil de fotografía y video corto para redes sociales (reels, historias, coberturas)",
          "Redacción publicitaria (copywriting), gestión de comunidades y protocolos de atención en redes",
          "Lark y Excel: básico-intermedio",
          "Odoo (ERP): básico (consulta de fichas y referencias de producto)",
          "Herramientas nativas de programación y estadísticas de redes sociales (Meta Business Suite, TikTok, etc.)",
          "Herramientas de IA generativa y de apoyo para edición y redacción: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "No",
        "Resguardo de documentos": "No"
      },
      "relaciones": {
        "internas": [
          "Coordinación de Mercadeo y Gerencia de Mercadeo del país",
          "Especialista de Mercadeo y Asistente de Mercadeo",
          "Equipos de E-commerce y Servicio al Cliente / Soporte (derivación de consultas de compra y garantía)",
          "Equipo de Diseño y Estrategia de Marca (uso de biblioteca de activos y lineamientos visuales)"
        ],
        "externas": [
          "Usuarios, seguidores y clientes potenciales en canales de redes sociales",
          "Creadores de contenido y talento local en sesiones de grabación o cobertura",
          "Proveedores de impresión o producción local (entrega de artes finales)"
        ]
      },
      "marco_normativo": [
        "Manuales de identidad de marca de Cubitt, lineamientos de Casio y normas de uso de activos digitales",
        "Normativa de propiedad intelectual, derechos de imagen, privacidad de datos y publicidad en redes sociales",
        "Manual regional de respuestas de postventa y protocolo interno de escalamiento ante crisis reputacional de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos de iluminación o grabación en oficina y locaciones de cobertura, caídas al mismo nivel.",
        "Psicosociales": "Carga mental por plazos diarios de publicación, múltiples ajustes creativos, atención de comentarios críticos en redes y coberturas ocasionales fuera de horario.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso intensivo de teclado, ratón y pantalla, fatiga visual y posturas sostenidas durante grabaciones."
      },
      "notas": [
        "Corresponde al código V6 2011 («Analista de Contenido y Diseño», escalón Analista I).",
        "Integra en el catálogo V6 los roles operativos del manual To-Be (Macro 16): «Diseñador(a) creativo(a) local (Mercadeo país)» (16.4), «Creador(a) de contenido (Social y Contenido)» (16.5) y «Analista de Social y Contenido (comunidad)» (16.5), además del soporte en adaptación y archivo del tráfico creativo (16.3).",
        "Las producciones centrales de fotografía de campaña, video corporativo y 3D corresponden a Diseño y Estrategia de Marca y Visual Merchandising; este cargo atiende contenido ágil y adaptaciones locales."
      ]
    },
    "asistente-mercadeo": {
      "denominacion": "Asistente de Mercadeo",
      "nombre_v6": "Asistente de Mercadeo",
      "codigo": "1013",
      "escalon": "Apoyo / Asistencial",
      "apellido": null,
      "familias": [
        "Marketing y Contenido"
      ],
      "unidad": "Mercadeo · apoyo operativo país",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Coordinador(a) de Mercadeo",
      "supervisa_a": [],
      "objetivo": "Ejecutar las tareas de apoyo administrativo, logístico y documental del equipo de mercadeo del país conforme a los procedimientos establecidos, asegurando el registro ordenado de bases de proveedores, creadores y gastos, el seguimiento oportuno de envíos de material promocional y la recopilación completa de evidencias de campañas y activaciones.",
      "responsabilidades": [
        {
          "proceso": "Gestión de influencers, embajadores y alianzas de marca",
          "items": [
            "Registrar y actualizar en la base de Lark los datos de contacto, media kits, estatus de acuerdos y entregas comprometidas de influencers y aliados locales.",
            "Tramitar la documentación requerida para dar de alta a creadores como proveedores y coordinar con Logística los traslados documentados de producto para envíos o intercambios.",
            "Recopilar enlaces, capturas y comprobantes de las publicaciones realizadas por cada creador para mantener completo su expediente de seguimiento."
          ]
        },
        {
          "proceso": "Adaptación local y despliegue por país de la comunicación regional",
          "items": [
            "Recopilar y archivar los formularios, recaudos y acuses de recibo generados en los trámites de permisos promocionales y de publicidad local.",
            "Distribuir enlaces de piezas aprobadas, cronogramas e instructivos operativos a tiendas, áreas comerciales y proveedores según indicación de la Coordinación.",
            "Consolidar y cargar en Lark las evidencias fotográficas y digitales que acreditan el despliegue de campañas, promociones y activaciones en el país."
          ]
        },
        {
          "proceso": "Planificación del plan anual de mercadeo y del presupuesto",
          "items": [
            "Solicitar cotizaciones a proveedores calificados y preparar los expedientes administrativos de solicitudes de compra, facturas y conformidades de servicio del área.",
            "Actualizar los cuadros operativos de seguimiento de gastos ejecutados, facturas recibidas y compromisos pendientes para facilitar el control presupuestario de la Gerencia.",
            "Recopilar los soportes administrativos y de asistencia de eventos, patrocinios y activaciones para su integración en los informes mensuales del país."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Apoyar la logística operativa de eventos y activaciones presenciales en tareas de recepción de insumos, acondicionamiento básico y control de material promocional.",
            "Mantener ordenado el inventario de material promocional, muestras de producto y el archivo digital de expedientes del equipo de mercadeo.",
            "Atender solicitudes administrativas rutinarias del área y escalar de inmediato a la Coordinación cualquier retraso de proveedor, faltante o situación fuera de procedimiento."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Bachillerato completo y formación técnica corta o estudios en curso en Mercadeo, Publicidad, Comunicación Social, Administración o área afín.",
        "experiencia": "De 0 a 2 años en apoyo administrativo, logística de eventos, control documental o asistencia operativa en áreas de mercadeo o comunicaciones.",
        "habilidades": [
          "Registro ordenado de bases de datos, control de expedientes y seguimiento de cronogramas",
          "Apoyo logístico en eventos, activaciones y control básico de inventario promocional",
          "Trámite operativo de cotizaciones, órdenes de servicio y recepción de facturas",
          "Excel básico",
          "Odoo (ERP) y Lark: básico",
          "Herramientas de IA de apoyo administrativo: básico"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Auxiliares",
        "Personas": "Ninguna",
        "Atención a clientes": "Simple entrega",
        "Información confidencial": "No",
        "Resguardo de documentos": "No"
      },
      "relaciones": {
        "internas": [
          "Coordinación de Mercadeo y Gerencia de Mercadeo del país",
          "Analista de Contenido y Diseño, Especialista de Mercadeo y Ejecutivo(a) de Visual Merchandising",
          "Equipos de Bodega / Logística (traslados de muestras y material POP) y Administración y Finanzas (entrega de facturas y soportes)"
        ],
        "externas": [
          "Proveedores locales de eventos, impresión, mensajería e insumos promocionales",
          "Creadores de contenido e influencers (coordinación logística de envíos y recaudos administrativos)"
        ]
      },
      "marco_normativo": [
        "Procedimientos internos de compras locales, recepción de facturas y traslados documentados de producto de Grupo Kenex",
        "Requisitos documentales para trámites administrativos y permisos locales de promociones",
        "Normas internas de orden documental, custodia de material promocional y uso responsable de herramientas"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación, cableado y equipos de producción en oficina y recintos de eventos, caídas al mismo nivel durante apoyo en activaciones.",
        "Psicosociales": "Carga por volumen de tareas administrativas previas a campañas o eventos y apoyo ocasional en activaciones fuera de horario.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantalla y manipulación ocasional de cajas de material promocional."
      },
      "notas": [
        "Corresponde al código V6 1013 («Asistente de Mercadeo», escalón Apoyo / Asistencial conforme a la estructura patrón vigente).",
        "En el manual To-Be (Macro 16) no figura como rol independiente, sino como soporte operativo y documental a las coordinaciones de Mercadeo país en seguimiento de creadores y traslados documentados (16.6), recaudos de permisos y evidencias de despliegue (16.4) y control administrativo de cotizaciones, facturas y eventos (16.1)."
      ]
    },
    "gerente-servicio-tecnico": {
      "denominacion": "Gerente de Servicio Técnico",
      "nombre_v6": "Gerente de servicio técnico",
      "codigo": "4517",
      "escalon": "Gerente",
      "apellido": "País",
      "familias": [
        "Postventa y Servicio al Cliente"
      ],
      "unidad": "Postventa · Servicio Técnico (gerencia país dentro de la Gerencia de Unidad de Negocio de Postventa)",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Unidad de Negocio de Postventa",
      "supervisa_a": [
        "Subgerente de Servicio Técnico"
      ],
      "objetivo": "Dirigir la operación de servicio técnico, reparaciones de marca representada, diagnóstico de fallas de marca propia, abastecimiento de repuestos y disposición final de producto defectuoso en el país, asegurando el cumplimiento de los estándares técnicos, los tiempos de respuesta, el control del presupuesto del taller y la retroalimentación oportuna de calidad hacia la unidad de negocio y los fabricantes.",
      "responsabilidades": [
        {
          "proceso": "Servicio técnico y reparación de marca representada",
          "items": [
            "Definir los lineamientos operativos, niveles de servicio y estándares de calidad del taller de servicio técnico y relojería del país conforme a las directrices de la marca representada.",
            "Aprobar las tarifas de mano de obra, políticas locales de presupuesto fuera de garantía y acuerdos con proveedores técnicos especializados cuando se requiera capacidad complementaria.",
            "Asegurar la capacidad instalada del taller, el cumplimiento de los tiempos comprometidos de reparación y la trazabilidad completa de las órdenes de servicio desde la recepción hasta la devolución."
          ]
        },
        {
          "proceso": "Gestión de casos técnicos y reporte de calidad con fábrica",
          "items": [
            "Revisar los reportes consolidados de fallas por referencia, número de serie y lote para escalar oportunamente los patrones de defecto recurrente a la Gerencia de Unidad de Negocio de Postventa y a Desarrollo y Calidad de Productos.",
            "Participar en las decisiones técnicas sobre coberturas extendidas, revisiones preventivas de inventario o retiro de lotes afectados en coordinación con los fabricantes y las áreas comerciales.",
            "Asegurar la trazabilidad técnica entre los diagnósticos registrados en el país, las actualizaciones de software remitidas por fábrica y la efectividad de las acciones correctivas implementadas."
          ]
        },
        {
          "proceso": "Gestión de repuestos y accesorios de servicio",
          "items": [
            "Aprobar las solicitudes consolidadas de repuestos dentro de su umbral presupuestario y gestionar la autorización de la gerencia local cuando los pedidos superen el límite definido.",
            "Gestionar la colocación y el seguimiento de pedidos de repuestos ante la casa matriz de la marca representada o ante las fábricas de la marca propia, en coordinación con Compras.",
            "Establecer los topes de precio de venta de repuestos al cliente y aprobar planes técnicos de contingencia, incluida la recuperación controlada de piezas, para sostener la continuidad del servicio."
          ]
        },
        {
          "proceso": "Disposición final de producto defectuoso (scrap)",
          "items": [
            "Asegurar el cierre mensual y la integridad de la conciliación de productos defectuosos reemplazados entre taller, ERP, formularios de garantía y bodega.",
            "Autorizar la clasificación definitiva de los lotes destinados a desecho y validar el aprovechamiento técnico de unidades o componentes recuperables antes de su descarte.",
            "Velar por que la disposición final de productos defectuosos se ejecute mediante gestores de reciclaje certificados y cuente con respaldo documental completo para control interno."
          ]
        },
        {
          "proceso": "Medición de la experiencia del cliente y reportería de postventa",
          "items": [
            "Definir y monitorear los indicadores país de tiempos de reparación, reincidencia técnica, índice de garantías sobre ventas y costo de repuestos.",
            "Analizar las desviaciones técnicas por marca, referencia o canal y presentar planes correctivos ante la Gerencia de Unidad de Negocio de Postventa.",
            "Rendir cuentas periódicamente sobre la eficiencia operativa del taller y el impacto de las garantías técnicas en el margen del negocio."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Dirigir el desarrollo, la formación y la evaluación del desempeño del Subgerente de Servicio Técnico asegurando la actualización técnica continua del equipo de taller y soporte.",
            "Administrar el presupuesto operativo del área, incluyendo herramientas de precisión, equipos de diagnóstico, insumos técnicos y mantenimiento del taller.",
            "Velar por la homologación de los procedimientos técnicos del país con el modelo regional de Postventa y por el cumplimiento de las normas de seguridad ocupacional en el taller."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Electrónica, Ingeniería Industrial, Administración o carrera afín, y posgrado (especialización o maestría) en Gerencia de Operaciones, Calidad o Gestión Empresarial.",
        "experiencia": "De 10 a 15 años en gestión de servicio técnico, postventa, calidad de producto o talleres de electrónica y relojería, incluyendo 5 años o más dirigiendo áreas técnicas en empresas comerciales o de distribución.",
        "habilidades": [
          "Gestión de servicio técnico de relojería y electrónica, garantías y control de calidad por lote",
          "Administración de talleres de reparación, planificación de repuestos y disposición final de producto defectuoso",
          "Control presupuestario, indicadores de postventa y análisis de causa raíz de fallas",
          "Excel intermedio",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas al análisis de fallas y reportería: intermedio",
          "Inglés: intermedio (comunicación técnica con casa matriz y fábricas)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos responsables de un subproceso",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Unidad de Negocio de Postventa y Gerencia de Servicio al Cliente",
          "Subgerencia de Servicio Técnico y equipo técnico del país",
          "Gerencia de Desarrollo y Calidad de Productos y Dirección de Compras",
          "Gerencias país de Retail, Operaciones y Logística (Bodega e Inventario) y Administración y Finanzas",
          "Comité de Calidad y Mejora Continua (cuando sea convocado por temas de calidad de producto)"
        ],
        "externas": [
          "Casa matriz de la marca representada (soporte técnico y repuestos)",
          "Fábricas y agentes técnicos de la marca propia (reportes de calidad y actualizaciones)",
          "Empresas certificadas de reciclaje y disposición final de residuos electrónicos",
          "Talleres o proveedores técnicos especializados autorizados"
        ]
      },
      "marco_normativo": [
        "Políticas corporativas de garantía, servicio técnico, control de calidad y disposición de producto defectuoso de Grupo Kenex",
        "Estándares técnicos y condiciones de garantía definidos por la marca representada",
        "Normativa vigente de protección al consumidor, gestión ambiental de residuos electrónicos y seguridad y salud ocupacional en cada país"
      ],
      "riesgos_laborales": {
        "Físicos": "Exposición a iluminación o temperatura inadecuadas, equipos eléctricos, cargadores, cableado y fatiga visual durante inspecciones técnicas en taller y oficina.",
        "Químicos": "Exposición eventual a baterías de litio, solventes de limpieza electrónica, lubricantes y adhesivos durante supervisiones o validaciones en taller.",
        "Mecánicos": "Exposición eventual a herramientas manuales y de precisión durante revisiones en el taller técnico.",
        "Psicosociales": "Alta responsabilidad por resultados de calidad, control de garantías y presupuesto técnico; carga mental por fallas masivas de lote, coordinación con fabricantes y plazos de cierre.",
        "Disergonómicos": "Posturas sedentarias prolongadas en oficina, uso continuo de pantalla y desplazamientos periódicos entre taller, bodega y sedes."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Gerente de servicio técnico» (código 4517). Se normaliza la capitalización a «Gerente de Servicio Técnico».",
        "En estructura-tobe-datos.js la gerencia país de Postventa integra servicio técnico y atención al cliente bajo una sola unidad que reporta a la Gerencia de Unidad de Negocio de Postventa; el catálogo V6 separa dos gerencias país (4517 y 4516) y no asigna código propio a la Gerencia de Unidad de Negocio de Postventa. Validar esta separación y el reporte definitivo.",
        "En el manual de procesos To-Be concentra las funciones técnicas asignadas a «Gerente de Postventa (por país)» en reparación de marca representada, repuestos, calidad y cierre de disposición final."
      ]
    },
    "gerente-servicio-al-cliente": {
      "denominacion": "Gerente de Servicio al Cliente",
      "nombre_v6": "Gerente de servicio al cliente",
      "codigo": "4516",
      "escalon": "Gerente",
      "apellido": "País",
      "familias": [
        "Postventa y Servicio al Cliente"
      ],
      "unidad": "Postventa · Servicio al Cliente (gerencia país dentro de la Gerencia de Unidad de Negocio de Postventa)",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Unidad de Negocio de Postventa",
      "supervisa_a": [
        "Supervisor(a) de Servicio al Cliente",
        "Coordinador(a) de Servicio al Cliente",
        "Especialista de Servicio al Cliente"
      ],
      "objetivo": "Dirigir la operación omnicanal de atención al cliente, la gestión de garantías de marca propia, los reembolsos y el escalamiento de reclamos críticos en el país, asegurando la adopción de los estándares regionales de servicio, el cumplimiento de los tiempos de respuesta, la recuperación de clientes insatisfechos y la mejora continua de la experiencia de postventa.",
      "responsabilidades": [
        {
          "proceso": "Gestión de la atención omnicanal al cliente",
          "items": [
            "Dirigir la operación omnicanal de atención al cliente en canales digitales y presenciales del país, garantizando cobertura oportuna y coherencia con la identidad de marca.",
            "Establecer metas locales de tiempos de respuesta, resolución en primer contacto y calidad de comunicación alineadas con los lineamientos de la Gerencia de Unidad de Negocio de Postventa.",
            "Concertar con Tecnología, Retail y E-commerce ajustes operativos y de plataforma que reduzcan fricciones en la atención y mejoren la trazabilidad de cada contacto."
          ]
        },
        {
          "proceso": "Escalamiento y recuperación del cliente insatisfecho",
          "items": [
            "Intervenir directamente en la atención y resolución de casos críticos, reincidentes o de alta exposición pública en el país para proteger la relación con el cliente y la reputación de la marca.",
            "Aprobar soluciones de recuperación dentro de la política vigente y elevar a la Gerencia de Unidad de Negocio de Postventa las excepciones que impliquen cambio de generación o compensación fuera de política.",
            "Asegurar el cierre documentado de los casos escalados y el análisis de sus causas raíz junto con las áreas involucradas para evitar recurrencias."
          ]
        },
        {
          "proceso": "Gestión de reembolsos y reversos de postventa",
          "items": [
            "Validar y aprobar las solicitudes de reembolso procedentes por falta de inventario, reincidencia o política comercial antes de su remisión a Administración y Finanzas.",
            "Asegurar el cumplimiento de los acuerdos de nivel de servicio de reembolso y la integridad documental del flujo de aprobación y pago.",
            "Monitorear la evolución financiera y los motivos de los reembolsos del país para impulsar medidas preventivas con Comercial y Operaciones y Logística."
          ]
        },
        {
          "proceso": "Gobierno del modelo de servicio, estándares y base de conocimiento",
          "items": [
            "Asegurar la implantación uniforme en el país de la carta de garantía, los protocolos de atención, el guion de comunicación corporativa y la base de conocimiento vigente.",
            "Identificar y reportar a la Gerencia de Unidad de Negocio de Postventa las brechas locales de homologación en herramientas, criterios operativos o normativa de consumo.",
            "Impulsar iniciativas locales de mejora del servicio y proponer aquellas prácticas exitosas que puedan estandarizarse en los demás países del grupo."
          ]
        },
        {
          "proceso": "Medición de la experiencia del cliente y reportería de postventa",
          "items": [
            "Analizar periódicamente los tableros de satisfacción del cliente, sentimiento, tiempos de atención y volumen de garantías por canal, tienda y producto.",
            "Cruzar los hallazgos de experiencia del cliente con Retail, E-commerce, Mercadeo y Producto para impulsar planes de mejora conjuntos.",
            "Consolidar el reporte gerencial de servicio al cliente del país y presentarlo ante la Gerencia de Unidad de Negocio de Postventa."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Dirigir el desarrollo y la evaluación del desempeño de la Supervisión, la Coordinación y la Especialidad de Servicio al Cliente del país.",
            "Administrar el presupuesto operativo y planificar la capacidad del equipo de atención frente a picos comerciales, lanzamientos y temporadas altas.",
            "Representar al área de Servicio al Cliente ante las gerencias país y en la atención de requerimientos formales de entes de protección al consumidor, en coordinación con Consultoría Jurídica."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Mercadeo, Comunicación, Ingeniería Industrial o carrera afín, y posgrado (especialización o maestría) en Experiencia del Cliente, Servicio o Gerencia.",
        "experiencia": "De 10 a 15 años en gestión de servicio al cliente, centros de contacto omnicanal y experiencia de postventa, incluyendo 5 años o más dirigiendo áreas de atención al cliente en empresas de retail, consumo masivo o comercio electrónico.",
        "habilidades": [
          "Gestión de experiencia del cliente (CX), atención omnicanal y diseño de acuerdos de nivel de servicio (SLA)",
          "Políticas de garantía, manejo de crisis reputacionales, escalamiento y recuperación de clientes",
          "Normativa local de protección al consumidor y gestión de reembolsos",
          "Excel intermedio",
          "Odoo (ERP), Lark y plataformas omnicanal de atención: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a análisis de sentimiento y calidad de servicio: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos responsables de un subproceso",
        "Atención a clientes": "Excepcional",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Unidad de Negocio de Postventa y Gerencia de Servicio Técnico",
          "Supervisión, Coordinación y Especialidad de Servicio al Cliente del país",
          "Gerencias país de Retail, E-commerce, Operaciones y Logística y Administración y Finanzas",
          "Gerencia Corporativa de Tecnología, PMO y Consultoría Jurídica",
          "Gerencia de Mercadeo y Comunicación (casos con exposición pública o redes sociales)"
        ],
        "externas": [
          "Clientes finales y mayoristas en escalamientos críticos o de alta sensibilidad",
          "Entes gubernamentales de protección y defensa del consumidor (junto con Consultoría Jurídica)",
          "Proveedores de plataformas omnicanal y agentes externos de servicio en mercados remotos"
        ]
      },
      "marco_normativo": [
        "Políticas corporativas de garantía, devoluciones, reembolsos y comunicación con el cliente de Grupo Kenex",
        "Normativa de protección al consumidor, comercio electrónico y privacidad de datos personales vigente en el país",
        "Lineamientos internos de control financiero para aprobaciones de reembolsos y confidencialidad de la información"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, uso de audífonos y equipos de cómputo, cableado eléctrico en oficina y caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por metas de satisfacción y tiempos de respuesta; desgaste emocional por atención directa de reclamos críticos o crisis con clientes; carga mental por reportes y trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado, ratón y pantalla, y fatiga visual."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Gerente de servicio al cliente» (código 4516). Se normaliza la capitalización a «Gerente de Servicio al Cliente».",
        "En el catálogo V6 coexisten bajo esta gerencia los roles de Supervisor(a) de Servicio al Cliente (4012, sin ocupantes hoy), Coordinador(a) de Servicio al Cliente (3516, con ocupantes) y Especialista de Servicio al Cliente (3520, sin ocupantes hoy). Validar la estructura definitiva por país según el tamaño de la operación.",
        "En el manual To-Be cubre las responsabilidades de atención, escalamiento, reembolsos y homologación asignadas a «Gerente de Postventa (por país)»."
      ]
    },
    "subgerente-servicio-tecnico": {
      "denominacion": "Subgerente de Servicio Técnico",
      "nombre_v6": "Subgerente de servicio técnico",
      "codigo": "4015",
      "escalon": "Coordinador(a) II",
      "apellido": "País",
      "familias": [
        "Postventa y Servicio al Cliente"
      ],
      "unidad": "Postventa · Servicio Técnico (coordinación país)",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Servicio Técnico",
      "supervisa_a": [
        "Especialista de Soporte Técnico",
        "Analista de Servicio Técnico"
      ],
      "objetivo": "Coordinar y supervisar la operación diaria del taller de servicio técnico y el soporte especializado del país, asegurando el cumplimiento de los tiempos de reparación, el control de repuestos, la consolidación mensual de fallas por serial y lote para el reporte de calidad y la conciliación periódica de producto defectuoso.",
      "responsabilidades": [
        {
          "proceso": "Gestión de casos técnicos y reporte de calidad con fábrica",
          "items": [
            "Consolidar mensualmente los casos de reemplazo y diagnóstico técnico por producto, número de serie y lote de fabricación.",
            "Detectar patrones de falla recurrente en una misma referencia o lote y preparar el informe técnico de respaldo para la Gerencia de Servicio Técnico y el equipo de Producto.",
            "Supervisar el seguimiento de la tabla compartida con fábrica y el cumplimiento del plazo de espera para la recepción y aplicación de actualizaciones correctivas."
          ]
        },
        {
          "proceso": "Servicio técnico y reparación de marca representada",
          "items": [
            "Planificar la carga de trabajo del taller, asignar casos según complejidad y supervisar el cumplimiento de los tiempos de valoración técnica y reparación.",
            "Verificar la calidad de las reparaciones cerradas, la coherencia de los presupuestos fuera de garantía y el registro correcto de los repuestos utilizados en cada orden de servicio.",
            "Resolver desviaciones operativas con tiendas y logística para garantizar el traslado seguro y la devolución oportuna de los productos reparados."
          ]
        },
        {
          "proceso": "Gestión de repuestos y accesorios de servicio",
          "items": [
            "Consolidar las solicitudes de repuestos del taller y de los puntos de atención, validando que las cantidades sean razonables frente al volumen histórico de servicio.",
            "Supervisar la recepción, el registro en el sistema y el control físico del inventario de repuestos y accesorios de servicio.",
            "Evaluar alternativas técnicas de contingencia, como la recuperación controlada de piezas de unidades reemplazadas, cuando existan demoras de suministro del fabricante."
          ]
        },
        {
          "proceso": "Disposición final de producto defectuoso (scrap)",
          "items": [
            "Conciliar mensualmente el registro de traslados de garantía extraído del ERP contra los formularios de garantía cargados y el inventario físico en bodega.",
            "Supervisar la segunda revisión técnica del lote acumulado para identificar unidades o partes recuperables antes de clasificarlo como desecho definitivo.",
            "Entregar a la Gerencia de Servicio Técnico el expediente de conciliación mensual cerrado y coordinar con Bodega la preparación del lote para su retiro por el gestor certificado."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Planificar la carga de trabajo y evaluar el desempeño de los Especialistas de Soporte Técnico y Analistas de Servicio Técnico a su cargo.",
            "Asegurar el mantenimiento preventivo, la calibración y el resguardo de herramientas de precisión, equipos de diagnóstico y materiales del taller.",
            "Monitorear los indicadores operativos de productividad del taller, tiempos de reparación y reincidencia técnica, proponiendo ajustes operativos a la Gerencia."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Electrónica, Ingeniería Industrial, Administración o carrera afín, con especialización o certificación en gestión de servicio técnico, calidad o electrónica aplicada.",
        "experiencia": "De 7 a 10 años en operación de talleres de servicio técnico, diagnóstico electrónico o relojería y control de garantías, incluyendo 3 años o más conduciendo equipos técnicos.",
        "habilidades": [
          "Supervisión de talleres de servicio técnico de relojería y electrónica y control de órdenes de servicio",
          "Análisis de fallas por serial y lote, control de inventarios de repuestos y conciliación de producto defectuoso",
          "Gestión de garantías técnicas y coordinación con fábricas y bodegas",
          "Excel intermedio (tablas dinámicas y cruces de conciliación)",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a consolidación técnica y análisis de fallas: intermedio",
          "Inglés: básico (deseable para documentación técnica)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un equipo responsable de una función",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Servicio Técnico y Gerencia de Servicio al Cliente",
          "Especialistas de Soporte Técnico y Analistas de Servicio Técnico",
          "Supervisión y Coordinación de Bodega y Despacho (traslados de garantía y disposición final)",
          "Gerentes de Tienda y Coordinación de Servicio al Cliente",
          "Especialista de Producto (reportes de fallas recurrentes y actualizaciones de fábrica)"
        ],
        "externas": [
          "Agentes técnicos de fábrica (seguimiento de casos técnicos y actualizaciones)",
          "Proveedores de repuestos, herramientas e insumos técnicos",
          "Empresas de reciclaje certificadas (coordinación operativa de retiros con Bodega)"
        ]
      },
      "marco_normativo": [
        "Políticas internas de garantía, servicio técnico, control de inventarios de repuestos y disposición final de Grupo Kenex",
        "Procedimientos técnicos de reparación de la marca representada y protocolos de pruebas de calidad de marca propia",
        "Normativa de seguridad y salud ocupacional y manejo seguro de baterías y residuos electrónicos vigente en el país"
      ],
      "riesgos_laborales": {
        "Físicos": "Fatiga visual por revisión de trabajos de precisión con lupa y pantallas, exposición a equipos eléctricos, cargadores y cableado en taller y oficina.",
        "Químicos": "Contacto con baterías de litio, solventes de limpieza, lubricantes y adhesivos utilizados en la reparación de dispositivos y relojes.",
        "Mecánicos": "Manipulación de herramientas manuales y de precisión con riesgo de cortes o punzadas leves.",
        "Psicosociales": "Carga mental por cumplimiento de plazos de reparación, cierres mensuales de conciliación, seguimiento de fallas con fábrica y coordinación de equipo.",
        "Disergonómicos": "Posturas estáticas prolongadas en escritorio y banco de trabajo, y movimientos finos repetitivos de manos y muñecas."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Subgerente de servicio técnico» (código 4015). Se normaliza la capitalización y se mantiene la denominación para trazabilidad con el V6 y el manual To-Be; validar con el equipo de talento si conviene renombrarlo como «Coordinador(a) II de Servicio Técnico» para alinearlo con la nomenclatura de la estructura patrón.",
        "Mapea al rol «Subgerente de Servicio Técnico» definido en la gobernanza y el proceso de gestión de casos técnicos del Macro 11."
      ]
    },
    "supervisor-servicio-al-cliente": {
      "denominacion": "Supervisor(a) de Servicio al Cliente",
      "nombre_v6": "Supervisor de Servicio al Cliente",
      "codigo": "4012",
      "escalon": "Supervisor(a)",
      "apellido": "País",
      "familias": [
        "Postventa y Servicio al Cliente"
      ],
      "unidad": "Postventa · Servicio al Cliente (supervisión país)",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Gerente de Servicio al Cliente",
      "supervisa_a": [
        "Analista de Servicio al Cliente",
        "Asistente de Servicio al Cliente"
      ],
      "objetivo": "Supervisar la operación en tiempo real de los canales, turnos y puntos de atención al cliente del país, asegurando el cumplimiento de los acuerdos de nivel de servicio, la calidad de la comunicación corporativa, la contención oportuna de casos en escalamiento y la ejecución ordenada de garantías y reembolsos.",
      "responsabilidades": [
        {
          "proceso": "Gestión de la atención omnicanal al cliente",
          "items": [
            "Supervisar en tiempo real el centro de mando omnicanal para controlar tiempos de espera, cumplimiento de acuerdos de nivel de servicio y calidad de redacción en todos los canales y turnos.",
            "Intervenir de manera oportuna cuando un caso se acerque al límite del tiempo de respuesta o el cliente eleve su tono, asegurando contención y resolución efectiva.",
            "Auditar diariamente el apego al guion de comunicación corporativo, la clasificación correcta de contactos y el cierre completo de interacciones en la plataforma.",
            "Programar turnos, cubrir ausencias y redistribuir la capacidad operativa del equipo ante picos de demanda comercial o lanzamientos."
          ]
        },
        {
          "proceso": "Gestión de garantías y reemplazo de producto de marca propia",
          "items": [
            "Supervisar que los criterios de elegibilidad de la carta de garantía se apliquen de manera consistente en todos los canales y turnos de atención.",
            "Verificar el cumplimiento oportuno de los traslados de producto defectuoso en el ERP hacia la bodega de desecho y el registro sin rezagos en el formulario de garantías.",
            "Destrabar incidencias operativas con Bodega y Tiendas cuando se presenten demoras en la validación de productos dañados o en la liberación de unidades de reemplazo."
          ]
        },
        {
          "proceso": "Escalamiento y recuperación del cliente insatisfecho",
          "items": [
            "Atender en segunda línea operativa los casos de clientes molestos, reclamos complejos o productos con reincidencia escalados durante la jornada.",
            "Revisar el historial completo del cliente y del producto antes de contactar al cliente para ofrecer alternativas claras dentro de la política vigente.",
            "Escalar de forma documentada a la Gerencia de Servicio al Cliente los casos de alta exposición pública o que requieran soluciones fuera de política."
          ]
        },
        {
          "proceso": "Gestión de reembolsos y reversos de postventa",
          "items": [
            "Verificar en la operación diaria que las solicitudes de reembolso incluyan el respaldo completo antes de pasar a validación gerencial.",
            "Monitorear el cumplimiento de los plazos comprometidos desde la aprobación del reembolso hasta la confirmación final al cliente.",
            "Gestionar alertas operativas ante retrasos en la ejecución de pagos con Administración y Finanzas para evitar incumplimientos de nivel de servicio."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Supervisar el desempeño diario, la disciplina operativa y el acompañamiento en tiempo real de Analistas y Asistentes de Servicio al Cliente.",
            "Emitir reportes operativos diarios y semanales de productividad, cumplimiento de tiempos de atención y causas de escalamiento por canal y turno.",
            "Reforzar en el equipo los protocolos vigentes y las actualizaciones de producto o campaña al inicio de cada jornada operativa."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Comunicación, Mercadeo o carrera afín, con especialización o certificación en supervisión de centros de contacto, servicio al cliente o calidad operativa.",
        "experiencia": "De 7 a 10 años en operaciones de atención al cliente omnicanal, centros de contacto o servicio postventa en retail y comercio electrónico, incluyendo 3 años o más supervisando equipos y turnos operativos.",
        "habilidades": [
          "Supervisión operativa de centros de atención omnicanal, gestión de colas y control de acuerdos de nivel de servicio (SLA)",
          "Manejo de objeciones, contención de clientes insatisfechos y auditoría de calidad de redacción y atención",
          "Gestión operativa de garantías, devoluciones y programación de turnos",
          "Excel intermedio",
          "Odoo (ERP), Lark y plataformas de atención omnicanal: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas al monitoreo de calidad y productividad operativa: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un equipo responsable de una función",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Servicio al Cliente y Especialista de Servicio al Cliente",
          "Coordinación de Servicio al Cliente (alineación de cargas y criterios operativos)",
          "Analistas y Asistentes de Servicio al Cliente",
          "Gerentes de Tienda, Supervisión de Bodega y Despacho y Subgerencia de Servicio Técnico",
          "Coordinación de Administración y Finanzas (seguimiento de plazos de reembolsos)"
        ],
        "externas": [
          "Clientes finales en atención de segunda línea y contención de reclamos",
          "Agentes externos de servicio en mercados sin operación propia (seguimiento operativo)"
        ]
      },
      "marco_normativo": [
        "Carta de garantía, políticas de atención omnicanal, devoluciones y reembolsos de Grupo Kenex",
        "Normativa de protección al consumidor y privacidad de datos personales vigente en el país",
        "Normas internas de seguridad de la información, calidad de servicio y horarios laborales"
      ],
      "riesgos_laborales": {
        "Físicos": "Uso prolongado de audífonos o diadema, iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina y caídas al mismo nivel.",
        "Psicosociales": "Atención frecuente de clientes molestos o reclamos escalados, presión constante por tiempos de respuesta en tiempo real y supervisión de varios turnos o canales.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado, ratón y pantalla, y fatiga visual."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Supervisor de Servicio al Cliente» (código 4012). Se adopta la forma inclusiva «Supervisor(a) de Servicio al Cliente».",
        "Cargo sin ocupantes hoy en el catálogo V6 (0 ocupantes). Equivalente al escalón Coordinador(a) II con foco en supervisión operativa de turnos, colas y múltiples canales.",
        "Coexiste en el catálogo V6 con Coordinador(a) de Servicio al Cliente (3516, con ocupantes), al cual reportan hoy los Analistas (2014) y Asistentes (1015). Validar con el equipo si al activarse 4012 en países de mayor volumen supervisará directamente a 2014/1015 en sustitución de 3516 o en paralelo por turnos/canales."
      ]
    },
    "especialista-soporte-tecnico": {
      "denominacion": "Especialista de Soporte Técnico",
      "nombre_v6": "Especialista Soporte Técnico",
      "codigo": "3522",
      "escalon": "Especialista",
      "apellido": null,
      "familias": [
        "Postventa y Servicio al Cliente"
      ],
      "unidad": "Postventa · Servicio Técnico",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Subgerente de Servicio Técnico",
      "supervisa_a": [],
      "objetivo": "Ejecutar diagnósticos técnicos especializados, reparaciones de alta precisión en productos de marca representada y análisis de fallas complejas de software y hardware en marca propia, fijando criterios técnicos de evaluación, documentando causas raíz y colaborando con fábrica y Producto para resolver incidencias críticas sin ejercer supervisión de personal.",
      "responsabilidades": [
        {
          "proceso": "Servicio técnico y reparación de marca representada",
          "items": [
            "Realizar valoraciones técnicas especializadas de relojería y electrónica en productos de la marca representada para determinar si la falla está cubierta por garantía o requiere presupuesto.",
            "Ejecutar reparaciones de precisión, reemplazo de componentes, calibraciones y pruebas funcionales completas asegurando el cumplimiento de los estándares de la marca antes del cierre de la orden.",
            "Emitir dictámenes técnicos especializados en casos complejos o de duda sobre daños por mal uso para respaldar la respuesta al cliente.",
            "Registrar el detalle técnico de la intervención y los repuestos utilizados en cada orden de servicio para asegurar trazabilidad y control de calidad."
          ]
        },
        {
          "proceso": "Gestión de casos técnicos y reporte de calidad con fábrica",
          "items": [
            "Diagnosticar casos complejos de falla de software o hardware en productos de marca propia que exceden el primer nivel de verificación.",
            "Coordinar técnicamente con los agentes de fábrica y con el equipo de Desarrollo y Calidad de Productos el análisis de archivos de diagnóstico y la validación de actualizaciones correctivas.",
            "Ejecutar inspecciones técnicas preventivas y pruebas certificadas sobre lotes de inventario cuando se detectan fallas recurrentes en una referencia.",
            "Documentar causas raíz técnicas de defectos repetitivos para alimentar el reporte mensual de calidad hacia fábrica."
          ]
        },
        {
          "proceso": "Gestión de repuestos y accesorios de servicio",
          "items": [
            "Especificar técnicamente los códigos, referencias y compatibilidades de los repuestos necesarios durante las valoraciones y reparaciones especializadas.",
            "Evaluar la viabilidad técnica de recuperar y reutilizar componentes provenientes de unidades reemplazadas bajo protocolos de seguridad y calidad.",
            "Recomendar requerimientos técnicos de herramientas de precisión, instrumentación y consumibles necesarios para sostener la capacidad del taller."
          ]
        },
        {
          "proceso": "Gestión de garantías en mercados sin operación propia",
          "items": [
            "Brindar soporte técnico especializado de segundo nivel a los agentes externos en mercados sin operación propia para validar diagnósticos realizados a distancia.",
            "Confirmar técnicamente la procedencia de reemplazos internacionales cuando los casos presenten dudas sobre fallas de hardware o software.",
            "Elaborar guías técnicas de diagnóstico remoto que faciliten la evaluación consistente en puntos de servicio externos."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Estandarizar métodos de diagnóstico, listas de verificación técnica y protocolos de prueba de productos junto con la Subgerencia de Servicio Técnico.",
            "Orientar técnicamente a los Analistas de Servicio Técnico y al personal de tiendas en la identificación de fallas y manejo correcto de dispositivos, sin ejercer mando jerárquico.",
            "Cumplir rigurosamente las normas de seguridad ocupacional en el uso de herramientas de precisión, baterías de litio y productos químicos de taller."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Electrónica, Telecomunicaciones, Tecnología Electrónica o carrera afín (o formación técnica superior especializada con certificaciones comprobables en relojería y electrónica de precisión).",
        "experiencia": "De 5 a 7 años en diagnóstico electrónico, soporte técnico especializado o reparación de relojería y dispositivos inteligentes, resolviendo casos complejos con autonomía técnica.",
        "habilidades": [
          "Reparación y diagnóstico técnico especializado en relojería y electrónica de consumo (sensores, firmware, hardware)",
          "Uso de instrumentación de precisión, estaciones de prueba, lupa y herramientas de relojería",
          "Análisis de archivos de diagnóstico, pruebas de calidad por lote y documentación técnica",
          "Excel intermedio",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): básico (lectura)",
          "Herramientas de IA aplicadas a diagnóstico y documentación técnica: intermedio",
          "Inglés: básico (lectura de manuales técnicos e intercambio con fábrica)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Subgerencia y Gerencia de Servicio Técnico",
          "Analistas de Servicio Técnico (orientación técnica sin supervisión)",
          "Especialista de Producto (análisis de fallas de software, pruebas de lote y calidad)",
          "Coordinación y Analistas de Servicio al Cliente y Gerentes de Tienda (consultas técnicas)"
        ],
        "externas": [
          "Agentes técnicos de fábricas de marca propia y soporte técnico de la marca representada",
          "Agentes externos de servicio en mercados sin operación propia (soporte de segundo nivel)"
        ]
      },
      "marco_normativo": [
        "Manuales técnicos y estándares de reparación de la marca representada y protocolos de calidad de marca propia",
        "Políticas internas de garantía, custodia de productos de clientes y control de repuestos de Grupo Kenex",
        "Normativa de seguridad y salud ocupacional para talleres electrónicos y manejo de baterías de litio"
      ],
      "riesgos_laborales": {
        "Físicos": "Fatiga visual por trabajo de precisión con lupa y microcomponentes, exposición a equipos eléctricos, fuentes de alimentación y cargadores.",
        "Químicos": "Manipulación directa de baterías de litio, solventes de limpieza electrónica, lubricantes y adhesivos de reparación.",
        "Mecánicos": "Uso frecuente de herramientas de precisión (destornilladores, pinzas, abrecajas) con riesgo de cortes y punzadas.",
        "Psicosociales": "Carga mental por resolución de fallas complejas, exigencia de exactitud técnica y tiempos comprometidos de diagnóstico y reparación.",
        "Disergonómicos": "Posturas estáticas prolongadas sentado en banco de taller y movimientos finos repetitivos de manos, dedos y muñecas."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Especialista Soporte Técnico» (código 3522). Se normaliza a «Especialista de Soporte Técnico».",
        "Escalón «Especialista» (equivalente a Coordinador I en trayectoria técnica, nivel de competencias «Analistas y especialistas», sin personas a cargo).",
        "En el catálogo V6 este código agrupa 16 ocupantes actuales e integra tanto al rol de «Técnico(a) de Servicio / Relojero(a)» (reparación de marca representada) como al soporte técnico avanzado de marca propia del manual To-Be. Validar con el equipo si los técnicos de taller de menor complejidad se mantendrán en 3522 o se diferenciarán en un cargo técnico base."
      ]
    },
    "especialista-servicio-al-cliente": {
      "denominacion": "Especialista de Servicio al Cliente",
      "nombre_v6": "Especialista de servicio al cliente",
      "codigo": "3520",
      "escalon": "Especialista",
      "apellido": null,
      "familias": [
        "Postventa y Servicio al Cliente"
      ],
      "unidad": "Postventa · Servicio al Cliente",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Gerente de Servicio al Cliente",
      "supervisa_a": [],
      "objetivo": "Diseñar y estandarizar los protocolos de atención, la base de conocimiento, la evaluación de calidad de las interacciones y el análisis de experiencia del cliente en el país, resolviendo técnicamente casos de alta complejidad comunicacional o normativa y proponiendo mejoras de procesos y herramientas sin ejercer supervisión de personal.",
      "responsabilidades": [
        {
          "proceso": "Gobierno del modelo de servicio, estándares y base de conocimiento",
          "items": [
            "Diseñar y mantener actualizados los artículos de la base de conocimiento, las preguntas de filtrado inicial, los árboles de decisión de garantía y las plantillas de respuesta alineadas con el estándar regional.",
            "Traducir lanzamientos de productos, nuevas promociones y actualizaciones de políticas en instructivos claros y utilizables por todos los puntos de atención.",
            "Elaborar rúbricas y metodologías de evaluación de calidad para chats, correos y llamadas en coordinación con la Gerencia de Servicio al Cliente.",
            "Documentar requerimientos funcionales para parametrización y automatización de la plataforma omnicanal y los formularios de garantía junto con Tecnología y PMO."
          ]
        },
        {
          "proceso": "Medición de la experiencia del cliente y reportería de postventa",
          "items": [
            "Auditar muestras periódicas de interacciones en los distintos canales para medir redacción, empatía, apego al guion corporativo y calidad de resolución.",
            "Analizar indicadores de satisfacción, sentimiento del cliente, tiempos de atención y motivos de garantía para detectar causas raíz de insatisfacción.",
            "Elaborar informes analíticos y recomendaciones de mejora de experiencia del cliente para respaldar la toma de decisiones de la Gerencia de Servicio al Cliente.",
            "Compartir hallazgos recurrentes de fricción con Retail, E-commerce, Mercadeo y Desarrollo y Calidad de Productos para acciones preventivas."
          ]
        },
        {
          "proceso": "Escalamiento y recuperación del cliente insatisfecho",
          "items": [
            "Analizar casos atípicos, reincidentes o de alta sensibilidad normativa y estructurar propuestas fundamentadas de solución y recuperación para aprobación gerencial.",
            "Sistematizar lecciones aprendidas de los reclamos críticos resueltos para actualizar guiones, alertas tempranas y criterios de prevención.",
            "Asesorar técnicamente a Coordinadores, Supervisores y Analistas en la redacción y abordaje de casos complejos o reclamos formales, sin ejercer mando jerárquico."
          ]
        },
        {
          "proceso": "Gestión de la atención omnicanal al cliente",
          "items": [
            "Evaluar la eficacia de los flujos de clasificación y derivación entre rutas comerciales y de soporte en la plataforma omnicanal.",
            "Verificar que las respuestas automatizadas y los mensajes predefinidos mantengan consistencia con el tono de voz de cada marca.",
            "Acompañar desde la perspectiva de experiencia de usuario la habilitación de nuevos canales o mejoras de atención digital."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Desarrollar contenidos formativos y sesiones de calibración de calidad de atención en coordinación con Formación Corporativa.",
            "Participar en pruebas de validación de nuevas herramientas de omnicanalidad, encuestas de satisfacción y trazabilidad de casos.",
            "Resguardar la confidencialidad de los datos personales y del historial de reclamos analizados conforme a las políticas de protección de datos."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Comunicación Social, Mercadeo, Psicología Organizacional o carrera afín.",
        "experiencia": "De 5 a 7 años en aseguramiento de calidad de servicio al cliente, diseño de experiencia (CX), gestión del conocimiento o analítica de postventa en entornos omnicanal.",
        "habilidades": [
          "Diseño de protocolos de atención, gestión del conocimiento (wiki), rúbricas de calidad y mapeo de experiencia del cliente (CX)",
          "Analítica de satisfacción (CSAT/NPS), análisis de sentimiento, tiempos de atención (SLA) y causa raíz de reclamos",
          "Redacción corporativa avanzada, comunicación empática y normativa de protección al consumidor",
          "Excel intermedio (análisis de tendencias y cruces de datos)",
          "Odoo (ERP), Lark y plataformas omnicanal de atención: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a auditoría de calidad, síntesis de reclamos y base de conocimiento: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Servicio al Cliente y Gerencia de Unidad de Negocio de Postventa",
          "Supervisión y Coordinación de Servicio al Cliente (calibración de calidad y protocolos)",
          "Formación Corporativa (diseño de contenidos de capacitación en servicio)",
          "Tecnología, Gobierno de IA y PMO (parametrización omnicanal, tableros y automatizaciones)",
          "Equipos de Mercadeo, E-commerce, Retail y Producto (retroalimentación de voz del cliente)"
        ],
        "externas": [
          "Proveedores de herramientas omnicanal o encuestas de satisfacción (soporte funcional)",
          "Clientes en investigaciones puntuales de satisfacción o seguimiento de casos complejos"
        ]
      },
      "marco_normativo": [
        "Políticas corporativas de atención al cliente, garantías, comunicación y experiencia de marca de Grupo Kenex",
        "Normativa de protección al consumidor, comercio electrónico y privacidad de datos vigente en el país",
        "Lineamientos internos de gobierno del dato, uso responsable de IA y confidencialidad"
      ],
      "riesgos_laborales": {
        "Físicos": "Uso prolongado de audífonos, iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina y caídas al mismo nivel.",
        "Psicosociales": "Carga mental por análisis continuo de reclamos, auditoría de calidad, plazos de informes y exposición a casos sensibles de clientes insatisfechos.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado, ratón y pantalla, y fatiga visual."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Especialista de servicio al cliente» (código 3520). Se normaliza la capitalización a «Especialista de Servicio al Cliente».",
        "Cargo sin ocupantes hoy en el catálogo V6 (0 ocupantes). Escalón «Especialista» (trayectoria técnica sin personal a cargo, nivel de competencias «Analistas y especialistas»), diferenciado del Coordinador(a) I (3516) y del Supervisor(a) (4012) por su foco en calidad, estándares, base de conocimiento y analítica CX."
      ]
    },
    "coordinador-servicio-al-cliente": {
      "denominacion": "Coordinador(a) de Servicio al Cliente",
      "nombre_v6": "Coordinador de Servicio al Cliente",
      "codigo": "3516",
      "escalon": "Coordinador(a) I",
      "apellido": "País",
      "familias": [
        "Postventa y Servicio al Cliente"
      ],
      "unidad": "Postventa · Servicio al Cliente (coordinación país)",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Servicio al Cliente",
      "supervisa_a": [
        "Analista de Servicio al Cliente",
        "Asistente de Servicio al Cliente"
      ],
      "objetivo": "Coordinar y verificar la ejecución diaria del equipo de atención al cliente del país en la gestión omnicanal de contactos, garantías de marca propia, reembolsos y atención a mercados sin operación propia, asegurando el cumplimiento de los procedimientos vigentes, la calidad de los registros y el desarrollo operativo del equipo a su cargo.",
      "responsabilidades": [
        {
          "proceso": "Gestión de la atención omnicanal al cliente",
          "items": [
            "Planificar y distribuir diariamente la carga de casos entre los Analistas y Asistentes de Servicio al Cliente para sostener los tiempos de respuesta comprometidos.",
            "Verificar la correcta clasificación de contactos entre ruta comercial y ruta de soporte, así como el registro completo del cierre de cada interacción en la plataforma.",
            "Coordinar con las tiendas físicas la derivación oportuna y el seguimiento de aquellos casos que no puedan resolverse a distancia."
          ]
        },
        {
          "proceso": "Gestión de garantías y reemplazo de producto de marca propia",
          "items": [
            "Controlar que el equipo aplique rigurosamente la verificación de factura, serial y condiciones de la carta de garantía antes de aprobar un reemplazo.",
            "Revisar la calidad, completitud y oportunidad de los traslados de producto dañado en el ERP y de los registros cargados en el formulario de garantías.",
            "Coordinar con Bodega y Tiendas la disponibilidad de inventario de reposición y el respaldo físico de las unidades reemplazadas."
          ]
        },
        {
          "proceso": "Gestión de garantías en mercados sin operación propia",
          "items": [
            "Coordinar la gestión de reclamos de garantía provenientes de clientes en mercados sin operación propia junto con los agentes externos del país correspondiente.",
            "Gestionar con Coordinación de Logística y Bodega el despacho internacional de reemplazos por courier cuando el agente remoto no disponga de stock suficiente.",
            "Monitorear el cierre efectivo de la entrega al cliente remoto y el control periódico de reposición del inventario asignado a cada agente."
          ]
        },
        {
          "proceso": "Gestión de reembolsos y reversos de postventa",
          "items": [
            "Revisar que cada solicitud de reembolso levantada por los Analistas cuente con sustento completo y cumpla los criterios vigentes antes de enviarla a aprobación gerencial.",
            "Hacer seguimiento a las solicitudes aprobadas con Administración y Finanzas hasta confirmar su ejecución dentro del tiempo acordado.",
            "Verificar que la confirmación al cliente y el cierre definitivo del reembolso queden registrados en el historial correspondiente."
          ]
        },
        {
          "proceso": "Gobierno del modelo de servicio, estándares y base de conocimiento",
          "items": [
            "Inducir a los nuevos Analistas y Asistentes en los estándares de atención, el guion de comunicación corporativa y las herramientas de postventa antes de atender casos reales.",
            "Verificar la aplicación diaria de las actualizaciones de políticas y guías de la base de conocimiento en el equipo a su cargo.",
            "Reportar a la Gerencia de Servicio al Cliente y al Especialista las dudas recurrentes, vacíos de criterio o mejoras operativas identificadas en la rutina diaria."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Acompañar el desarrollo operativo, retroalimentar y evaluar el desempeño de los Analistas y Asistentes de Servicio al Cliente a su cargo.",
            "Consolidar reportes operativos periódicos de volumen de casos atendidos, garantías procesadas, casos pendientes y cumplimiento de metas del equipo.",
            "Coordinar con Servicio Técnico el flujo de presupuestos fuera de garantía y el seguimiento conjunto de casos mixtos de reparación y atención."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Comunicación, Mercadeo o carrera afín.",
        "experiencia": "De 5 a 7 años en servicio al cliente, gestión de garantías y atención omnicanal, incluyendo 1 a 2 años conduciendo equipos de atención.",
        "habilidades": [
          "Coordinación de equipos de atención al cliente omnicanal y gestión operativa de garantías y reembolsos",
          "Seguimiento de indicadores operativos (SLA, resolución, backlog) y control de calidad de registros",
          "Redacción profesional, resolución de reclamos y coordinación interáreas con tiendas, logística y taller",
          "Excel intermedio",
          "Odoo (ERP), Lark y plataformas omnicanal de atención: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a seguimiento operativo y redacción: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un equipo responsable de una función",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Servicio al Cliente, Supervisión y Especialista de Servicio al Cliente",
          "Analistas y Asistentes de Servicio al Cliente",
          "Coordinación de Logística y Bodega (despachos internacionales y stock de reemplazo)",
          "Subgerencia de Servicio Técnico y Gerentes de Tienda",
          "Coordinación de Administración y Finanzas (trámite de reembolsos)"
        ],
        "externas": [
          "Clientes finales en atención de reclamos o validaciones de garantía",
          "Agentes externos de servicio en mercados sin operación propia"
        ]
      },
      "marco_normativo": [
        "Carta de garantía, políticas de atención omnicanal, devoluciones y reembolsos de Grupo Kenex",
        "Normativa de protección al consumidor y privacidad de datos personales vigente en el país",
        "Procedimientos internos de control documental de garantías y flujos de aprobación"
      ],
      "riesgos_laborales": {
        "Físicos": "Uso prolongado de audífonos, iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina y caídas al mismo nivel.",
        "Psicosociales": "Carga mental por seguimiento de metas de tiempo de respuesta, atención de clientes molestos o reclamos y coordinación de equipo operativo.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado, ratón y pantalla, y fatiga visual."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Coordinador de Servicio al Cliente» (código 3516). Se adopta la forma inclusiva «Coordinador(a) de Servicio al Cliente».",
        "COLISIÓN DE CÓDIGO V6: el código 3516 figura duplicado en el catálogo V6 tanto en «Coordinador de Servicio al Cliente» (Postventa y Servicio al Cliente) como en «Coordinador de sistemas» (Sistemas, Tecnología y Datos). Se conserva el código asignado y se marca para depuración y reasignación de uno de los dos códigos.",
        "Actualmente recibe el reporte directo de Analistas (2014) y Asistentes (1015) de Servicio al Cliente; validar la distribución de alcance frente al cargo «Supervisor(a) de Servicio al Cliente» (4012, sin ocupantes hoy) en operaciones de mayor escala."
      ]
    },
    "analista-servicio-tecnico": {
      "denominacion": "Analista de Servicio Técnico",
      "nombre_v6": "Analista de servicio técnico",
      "codigo": "2016",
      "escalon": "Analista I",
      "apellido": null,
      "familias": [
        "Postventa y Servicio al Cliente"
      ],
      "unidad": "Postventa · Servicio Técnico (operación país)",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Subgerente de Servicio Técnico",
      "supervisa_a": [],
      "objetivo": "Ejecutar diagnósticos técnicos de primer nivel, pruebas estandarizadas de dispositivos, registro de órdenes de servicio, gestión operativa de casos de software con fábrica y control de movimientos de repuestos bajo lineamientos establecidos, asegurando la trazabilidad exacta de los casos técnicos y el respaldo documental de las garantías del país.",
      "responsabilidades": [
        {
          "proceso": "Gestión de garantías y reemplazo de producto de marca propia",
          "items": [
            "Ejecutar pruebas diagnósticas estandarizadas de primer nivel —reinicio forzoso, prueba de carga en hub y verificación básica de hardware— en productos de marca propia reclamados en garantía.",
            "Clasificar la falla conforme al protocolo vigente como reemplazo directo por hardware o como caso de software a derivar al flujo técnico con fábrica.",
            "Registrar en el ERP los traslados de productos dañados hacia la bodega de desecho y completar el formulario de garantías con número de serie, motivo, subcategoría y resolución."
          ]
        },
        {
          "proceso": "Gestión de casos técnicos y reporte de calidad con fábrica",
          "items": [
            "Cargar en la tabla compartida con fábrica los casos diagnosticados como falla de software adjuntando el archivo de diagnóstico extraído del dispositivo.",
            "Custodiar el producto durante el plazo de espera definido, aplicar la actualización correctiva enviada por fábrica y realizar pruebas de verificación antes de devolverlo al cliente.",
            "Compilar y verificar los registros diarios de fallas por referencia, serial y lote para entregar bases depuradas a la Subgerencia en la consolidación mensual de calidad."
          ]
        },
        {
          "proceso": "Servicio técnico y reparación de marca representada",
          "items": [
            "Abrir y mantener actualizadas las órdenes de servicio de productos de marca representada con los datos completos del cliente, referencia, serial y comprobante de compra.",
            "Apoyar el seguimiento administrativo de las reparaciones en taller, registrando los repuestos consumidos y verificando el cierre correcto de cada orden de servicio.",
            "Coordinar con tiendas y Servicio al Cliente el aviso de disponibilidad y el despacho ordenado de los productos reparados."
          ]
        },
        {
          "proceso": "Gestión de repuestos y accesorios de servicio",
          "items": [
            "Registrar en el sistema las entradas, salidas y consumos de repuestos y accesorios asociados a cada intervención técnica.",
            "Alertar oportunamente a la Subgerencia cuando las existencias de repuestos de alta rotación alcancen el mínimo definido para activar la reposición.",
            "Participar en los conteos físicos periódicos del inventario de taller y en la clasificación ordenada de piezas recuperadas."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Mantener completos y ordenados los expedientes técnicos, evidencias de diagnóstico y respaldos de traslado requeridos para las conciliaciones mensuales.",
            "Escalar al Especialista de Soporte Técnico o a la Subgerencia las fallas atípicas o cualquier indicio de defecto repetitivo en un mismo lote.",
            "Cumplir las normas de orden, limpieza y seguridad ocupacional en el manejo de dispositivos electrónicos, baterías de litio y herramientas básicas del taller."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título de técnico superior universitario o título universitario en Electrónica, Informática, Ingeniería Industrial o carrera afín.",
        "experiencia": "De 0 a 2 años en soporte técnico de primer nivel, diagnóstico de dispositivos electrónicos, gestión de garantías o control operativo de taller.",
        "habilidades": [
          "Diagnóstico básico de electrónica de consumo, pruebas de hardware y aplicación de actualizaciones de software",
          "Registro de órdenes de servicio, control de inventarios de repuestos y documentación de garantías",
          "Excel intermedio (registro estructurado y tablas básicas)",
          "Odoo (ERP): intermedio",
          "Lark y tableros de gestión (Power BI): básico",
          "Herramientas de IA para apoyo en registro y clasificación técnica: intermedio",
          "Inglés: básico (deseable para lectura de guías técnicas)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "No",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Subgerencia de Servicio Técnico y Especialistas de Soporte Técnico",
          "Analistas y Coordinación de Servicio al Cliente",
          "Personal de Bodega y Despacho (traslados de garantías y recepción de repuestos)",
          "Gerentes de Tienda (seguimiento de órdenes de servicio y devoluciones)"
        ],
        "externas": [
          "Clientes finales (entrega técnica básica o verificación inicial cuando aplica atención presencial)"
        ]
      },
      "marco_normativo": [
        "Procedimientos internos de diagnóstico de primer nivel, carta de garantía y control de taller de Grupo Kenex",
        "Protocolos de manejo seguro de dispositivos con baterías de litio y orden en el puesto de trabajo",
        "Lineamientos de resguardo documental y custodia de productos de clientes"
      ],
      "riesgos_laborales": {
        "Físicos": "Fatiga visual por revisión de dispositivos y pantallas, exposición a equipos eléctricos, hubs de carga y cableado en taller y oficina.",
        "Químicos": "Exposición ocasional a baterías de litio y productos de limpieza electrónica en el área de taller.",
        "Mecánicos": "Uso de herramientas manuales básicas de apertura y verificación con riesgo de cortes o punzadas leves.",
        "Psicosociales": "Carga mental por volumen de diagnósticos diarios, cumplimiento de plazos de espera de fábrica y trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas estáticas prolongadas sentado y movimientos repetitivos de manos en pruebas de dispositivos y digitación."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Analista de servicio técnico» (código 2016). Se normaliza la capitalización a «Analista de Servicio Técnico».",
        "Escalón Analista I: ejecuta diagnósticos de primer nivel, pruebas estandarizadas, carga de casos de software y control de registros bajo lineamientos de la Subgerencia, distinguiéndose del Especialista de Soporte Técnico (3522) que asume reparaciones complejas y criterio técnico."
      ]
    },
    "analista-servicio-al-cliente": {
      "denominacion": "Analista de Servicio al Cliente",
      "nombre_v6": "Analista de Servicio al Cliente",
      "codigo": "2014",
      "escalon": "Analista I",
      "apellido": null,
      "familias": [
        "Postventa y Servicio al Cliente"
      ],
      "unidad": "Postventa · Servicio al Cliente (operación país)",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Coordinador(a) de Servicio al Cliente",
      "supervisa_a": [],
      "objetivo": "Atender y resolver de extremo a extremo los contactos omnicanal de clientes, solicitudes de garantía de marca propia, trámites de presupuestos de reparación y solicitudes de reembolso conforme a los protocolos vigentes, asegurando una comunicación empática, el registro completo de cada caso y el escalamiento oportuno de situaciones críticas.",
      "responsabilidades": [
        {
          "proceso": "Gestión de la atención omnicanal al cliente",
          "items": [
            "Atender los contactos de clientes recibidos por WhatsApp, correo, chat web, mensajes directos y canal presencial a través de la plataforma omnicanal aplicando el guion de comunicación corporativo.",
            "Clasificar cada contacto entre ruta comercial y ruta de soporte, verificando el registro del cliente y del producto cuando corresponda.",
            "Resolver las consultas dentro de su alcance o derivar el caso a la tienda física más cercana cuando el canal digital no permita solucionarlo a distancia.",
            "Cerrar cada interacción en la plataforma registrando de forma exacta la tipificación, la solución aplicada y el tiempo de respuesta."
          ]
        },
        {
          "proceso": "Gestión de garantías y reemplazo de producto de marca propia",
          "items": [
            "Recibir reclamos de garantía de marca propia y verificar la elegibilidad mediante factura de compra, número de serie y vigencia bajo las condiciones de la carta de garantía.",
            "Aplicar verificaciones básicas guiadas con el cliente y derivar al área de Servicio Técnico los casos que requieran diagnóstico especializado o corrección de software.",
            "Abrir el traslado del producto defectuoso en el ERP hacia la bodega de desecho y asegurar la retención física de la unidad dañada como respaldo del cambio.",
            "Gestionar la entrega del producto nuevo al cliente y cargar la información completa del caso en el formulario de garantías."
          ]
        },
        {
          "proceso": "Servicio técnico y reparación de marca representada",
          "items": [
            "Comunicar al cliente el presupuesto de reparación emitido por el taller cuando el producto de marca representada se encuentre fuera de garantía.",
            "Gestionar la aceptación del presupuesto y confirmar el cobro correspondiente antes de habilitar la ejecución de la reparación.",
            "Informar al cliente el estado de su orden de servicio y coordinar la devolución del producto reparado en tienda o mediante envío."
          ]
        },
        {
          "proceso": "Gestión de reembolsos y reversos de postventa",
          "items": [
            "Acordar con el cliente la procedencia del reembolso dentro de los supuestos vigentes y recopilar los soportes necesarios para iniciar el flujo de aprobación.",
            "Cargar la solicitud de reembolso en el flujo correspondiente y dar seguimiento hasta su aprobación y ejecución por Administración y Finanzas.",
            "Confirmar al cliente la realización efectiva del reembolso dentro del plazo comprometido y documentar el cierre del caso."
          ]
        },
        {
          "proceso": "Escalamiento y recuperación del cliente insatisfecho",
          "items": [
            "Identificar oportunamente casos críticos por reincidencia de falla, molestia manifiesta del cliente o posible exposición pública y clasificarlos según el nivel de escalamiento.",
            "Documentar de forma objetiva el historial completo del cliente y del producto antes de trasladar el caso a la Coordinación o Supervisión.",
            "Cerrar el caso una vez aprobada la solución y registrar en el historial del cliente cualquier acuerdo excepcional otorgado."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Recibir reclamos de garantía provenientes de mercados sin operación propia y canalizarlos a la Coordinación o al agente externo conforme al procedimiento.",
            "Mantener actualizados y resguardados los datos personales y el historial de cada cliente cumpliendo las políticas de privacidad.",
            "Reportar a la Coordinación fallas reiteradas de producto, errores de información comercial o incidencias de despacho detectadas en la atención diaria."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título de técnico superior universitario o título universitario en Administración, Comunicación, Mercadeo o carrera afín.",
        "experiencia": "De 0 a 2 años en atención al cliente omnicanal, gestión de reclamos, garantías o soporte de postventa en retail o comercio electrónico.",
        "habilidades": [
          "Atención omnicanal al cliente, redacción corporativa empática y manejo de objeciones",
          "Aplicación de políticas de garantía, devoluciones, presupuestos de servicio y trámites de reembolso",
          "Excel intermedio",
          "Odoo (ERP) y plataformas omnicanal de atención: intermedio",
          "Lark y tableros de gestión (Power BI): básico",
          "Herramientas de IA para apoyo en redacción y consulta de base de conocimiento: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Coordinación y Supervisión de Servicio al Cliente",
          "Asistentes de Servicio al Cliente y Analistas de Servicio Técnico",
          "Personal de Bodega y Despacho (validación de traslados y liberación de reemplazos)",
          "Gerentes y Asesores de Tienda y Analistas de Administración y Finanzas (reembolsos)"
        ],
        "externas": [
          "Clientes finales en canales digitales y presenciales",
          "Agentes externos de servicio en mercados remotos (canalización de casos)"
        ]
      },
      "marco_normativo": [
        "Carta de garantía, guion de comunicación corporativa y políticas de reembolso de Grupo Kenex",
        "Normativa de protección al consumidor y privacidad de datos personales vigente en el país",
        "Procedimientos internos de registro de garantías y escalamiento de casos"
      ],
      "riesgos_laborales": {
        "Físicos": "Uso prolongado de audífonos o diadema, iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina y caídas al mismo nivel.",
        "Psicosociales": "Atención diaria de clientes molestos o reclamos, presión por cumplimiento de tiempos de respuesta (SLA) y metas de calidad de redacción.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado, ratón y pantalla, y fatiga visual."
      },
      "notas": [
        "Corresponde al código V6 2014 («Analista de Servicio al Cliente», escalón Analista I). Mapea principalmente al rol «Asesor(a) de Servicio al Cliente» del manual de procesos To-Be (Macro 11).",
        "Se distingue del Asistente de Servicio al Cliente (1015) porque resuelve casos de extremo a extremo, verifica elegibilidad de garantía, gestiona traslados en ERP y levanta solicitudes de reembolso."
      ]
    },
    "asistente-servicio-al-cliente": {
      "denominacion": "Asistente de Servicio al Cliente",
      "nombre_v6": "Asistente de Servicio al Cliente",
      "codigo": "1015",
      "escalon": "Apoyo / Asistencial",
      "apellido": null,
      "familias": [
        "Postventa y Servicio al Cliente"
      ],
      "unidad": "Postventa · Servicio al Cliente (apoyo operativo país)",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Coordinador(a) de Servicio al Cliente",
      "supervisa_a": [],
      "objetivo": "Ejecutar tareas operativas de recepción inicial de contactos y productos, verificación básica de documentos de respaldo, respuestas informativas mediante plantillas aprobadas y seguimiento administrativo de entregas de postventa conforme a los procedimientos definidos, asegurando registros completos y escalando sin demora toda solicitud que requiera análisis o decisión.",
      "responsabilidades": [
        {
          "proceso": "Gestión de la atención omnicanal al cliente",
          "items": [
            "Recibir los contactos iniciales de clientes por canales asignados o en mostrador y registrar los datos básicos de identificación y motivo de consulta en la plataforma.",
            "Responder consultas informativas frecuentes —horarios, ubicación de tiendas, requisitos básicos de garantía y estatus de casos— aplicando exclusivamente las plantillas corporativas aprobadas.",
            "Derivar inmediatamente a los Analistas de Servicio al Cliente todo contacto que involucre reclamos, solicitudes de garantía, reembolsos o preguntas fuera de guion."
          ]
        },
        {
          "proceso": "Gestión de garantías y reemplazo de producto de marca propia",
          "items": [
            "Recopilar y comprobar la presencia de los requisitos documentales básicos del cliente —factura de compra, número de serie y datos de contacto— antes de asignar el caso al Analista.",
            "Recibir y resguardar físicamente los productos entregados en punto de atención, emitiendo el comprobante de recepción conforme al protocolo de custodia.",
            "Notificar al cliente la disponibilidad de su producto de reemplazo para retiro o despacho y registrar la constancia firmada de entrega."
          ]
        },
        {
          "proceso": "Servicio técnico y reparación de marca representada",
          "items": [
            "Apoyar la recepción física y devolución de productos de marca representada verificando la coincidencia entre el comprobante del cliente y la orden de servicio.",
            "Consultar en el sistema el estado operativo de las reparaciones para brindar información básica de seguimiento y coordinar fechas de retiro con el cliente.",
            "Archivar de forma ordenada las órdenes de servicio, constancias de recepción y actas de entrega firmadas."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Actualizar campos operativos básicos en los formularios de seguimiento y en la plataforma omnicanal según los instructivos del área.",
            "Mantener organizado el archivo físico y digital de comprobantes, guías de envío y soportes administrativos del punto de atención.",
            "Escalar de inmediato a la Coordinación cualquier cliente visiblemente molesto, retraso inusual en entregas o situación no prevista en el procedimiento."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Bachillerato completo y formación técnica corta o estudios en curso en Administración, Atención al Cliente o área afín.",
        "experiencia": "De 0 a 2 años en apoyo administrativo, recepción de clientes, atención en mostrador o registro documental.",
        "habilidades": [
          "Atención cordial al público, registro ordenado de datos y verificación de documentos básicos",
          "Manejo básico de recepción, etiquetado y custodia de productos en mostrador",
          "Excel básico",
          "Odoo (ERP), Lark y plataforma de atención: básico",
          "Herramientas de IA de apoyo administrativo: básico"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Auxiliares",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "No",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Coordinación y Supervisión de Servicio al Cliente",
          "Analistas de Servicio al Cliente y Analistas de Servicio Técnico",
          "Personal de Tiendas y Bodega (recepción y entrega física de productos)"
        ],
        "externas": [
          "Clientes finales (recepción inicial, consultas básicas y entrega de productos)",
          "Mensajeros y empresas de courier (recepción y entrega de paquetes de postventa)"
        ]
      },
      "marco_normativo": [
        "Guion básico de atención, requisitos de recepción de garantías y protocolos de custodia de productos de Grupo Kenex",
        "Normas internas de orden documental, resguardo de datos de clientes y seguridad en el puesto de trabajo"
      ],
      "riesgos_laborales": {
        "Físicos": "Uso de audífonos y equipos de cómputo, iluminación y temperatura inadecuadas, cableado eléctrico en oficina y caídas al mismo nivel.",
        "Psicosociales": "Trato continuo con clientes en recepción, manejo de consultas repetitivas y cumplimiento de tiempos básicos de atención y registro.",
        "Disergonómicos": "Posturas sedentarias o de pie prolongadas en mostrador, digitación continua y manipulación ocasional de cajas o productos recibidos."
      },
      "notas": [
        "Corresponde al código V6 1015 («Asistente de Servicio al Cliente», escalón «Apoyo / Asistencial»).",
        "Cargo sin ocupantes hoy en el catálogo V6 (0 ocupantes). Concebido para absorber tareas rutinarias de recepción, verificación documental básica, archivo y entrega en países u operaciones de mayor volumen, liberando al Analista de Servicio al Cliente (2014) para la resolución integral de casos."
      ]
    },
    "gerente-operaciones-y-logistica": {
      "denominacion": "Gerente de Operaciones y Logística",
      "nombre_v6": "Gerente de Operaciones y Logística",
      "codigo": "4513",
      "escalon": "Gerente",
      "apellido": "País",
      "familias": [
        "Logística, Bodega y Abastecimiento"
      ],
      "unidad": "Operaciones y Logística · gerencia país dentro de la Dirección de Cadena de Suministro",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente Corporativo(a) de Operaciones y Logística",
      "supervisa_a": [
        "Supervisor(a) de Bodega",
        "Supervisor(a) de Operaciones",
        "Coordinador(a) de Operaciones",
        "Coordinador(a) País de Servicios Generales"
      ],
      "objetivo": "Dirigir la operación integral de bodega, recepción de importaciones, control físico de inventarios, preparación, despacho y logística inversa en su país o hub, asegurando el cumplimiento de la promesa de entrega, la exactitud del inventario, el costeo oportuno en destino y la eficiencia operativa conforme a las normas de Cadena de Suministro de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Recepción de mercancía importada y costeo en destino",
          "items": [
            "Evaluar la previsión de arribos y decidir el reacomodo de capacidad de almacén cuando ingresan cargas no previstas que desplazan compromisos programados.",
            "Validar contra la orden de compra y el aviso de embarque los tramos liberados en bodega, confirmar preventas sobre tránsito y habilitar la disponibilidad comercial.",
            "Cargar el costo provisional de cada embarque con base en el flete negociado y ejecutar el costeo definitivo en destino al registrarse las facturas reales.",
            "Revisar el impacto del costeo definitivo sobre los márgenes de cada referencia y escalar a la dirección comercial aquellas que resulten fuera de rango."
          ]
        },
        {
          "proceso": "Gestión y control de inventarios",
          "items": [
            "Asegurar la aplicación de la norma corporativa de control de inventario y la disciplina de conteos cíclicos en el almacén principal y bodegas del país.",
            "Investigar el histórico transaccional de las diferencias que persisten tras dos conteos independientes para identificar errores de movimiento, traslado o registro.",
            "Autorizar los ajustes de inventario que superen el umbral de firma, documentando la causa raíz encontrada y respaldando su contabilización."
          ]
        },
        {
          "proceso": "Gobierno logístico, KPIs y excelencia operativa",
          "items": [
            "Proponer y sostener el cuadro de indicadores logísticos del país —exactitud de inventario, cumplimiento de entrega, tiempos de puesta a disposición y preparación, y costo logístico.",
            "Analizar las desviaciones frente a las metas diferenciando causas internas de brechas de interfaz con Compras, Comercial o Finanzas para acordar compromisos correctivos.",
            "Presentar resultados periódicos con impacto económico ante la Dirección de Cadena de Suministro y ejecutar los planes de mejora aprobados con responsables y fechas."
          ]
        },
        {
          "proceso": "Devoluciones y no conformidades a proveedor",
          "items": [
            "Determinar la naturaleza y responsabilidad de cada incidencia detectada en recepción —transporte, aduana, proveedor de mercancía o error interno— antes de abrir un reclamo.",
            "Gestionar oportunamente los reclamos formales ante navieras, aerolíneas u operadores logísticos dentro de los plazos contractuales con respaldo del acta de recepción.",
            "Corregir internamente las incidencias atribuibles a conteo, manipulación o registro propio y escalar a Compras los casos imputables a fábricas o marcas."
          ]
        },
        {
          "proceso": "Gestión de reposición inter-compañía (país-hub)",
          "items": [
            "Asegurar la preparación, cubicación en contenedores, contratación de flete y liquidación aduanal de los despachos programados desde el hub hacia los países del grupo.",
            "Aprobar traslados de reposición desde el almacén principal hacia el almacén e-commerce y liderar la resolución de faltantes críticos reportados por tiendas o canales.",
            "Aportar al proceso de evaluación de proveedores la medición objetiva de cumplimiento en fecha, estado de llegada e incidencias por embarque."
          ]
        },
        {
          "proceso": "Compra internacional a marca representada (Casio)",
          "items": [
            "Solicitar y gestionar cotizaciones de flete internacional detallando contenedores y distribución de carga, ajustando propuestas hasta su aprobación formal.",
            "Asegurar el seguimiento integral de los embarques internacionales hasta su arribo al hub de Zona Libre y coordinar la visibilidad temprana de disponibilidad hacia los canales."
          ]
        },
        {
          "proceso": "Gestión de contratistas y proveedores de servicios generales",
          "items": [
            "Aprobar presupuestos y contrataciones de mantenimiento de sedes, tiendas y bodegas que excedan el umbral del gasto ordinario conforme a la política de compras.",
            "Velar por la continuidad operativa y condiciones de infraestructura de las bodegas y sedes atendidas por Servicios Generales en su país."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Dirigir y evaluar el desempeño y desarrollo del Coordinador de Operaciones, del Supervisor de Bodega y del Supervisor de Operaciones del país.",
            "Administrar el presupuesto operativo de logística, flota, almacenamiento y seguridad industrial, asegurando la replicación de estándares de Cadena de Suministro.",
            "Participar en el Comité Comercial, el Comité de Calidad y Mejora Continua y el Comité de Finanzas y Riesgos en calidad de integrante ampliado cuando se convoque."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Industrial, Logística, Administración o carrera afín, y posgrado (especialización o maestría) en Cadena de Suministro, Operaciones o Gerencia.",
        "experiencia": "De 10 a 15 años en gestión logística, operaciones de almacén, control de inventarios, importaciones y distribución, incluyendo 5 años o más dirigiendo áreas operativas en empresas comerciales o de distribución.",
        "habilidades": [
          "Gestión integral de almacenes (WMS), control de inventarios ABC y excelencia operativa",
          "Comercio exterior, importaciones, aduanas, fletes internacionales y costeo en destino (landed cost)",
          "Planificación de transporte, última milla, logística inversa y seguridad industrial",
          "Gestión presupuestaria, negociación con operadores logísticos y análisis de indicadores (KPIs)",
          "Excel avanzado",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación ejecutiva)",
          "Herramientas de IA aplicadas a análisis operativo y mejora de procesos: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos responsables de un subproceso",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa de Cadena de Suministro y Gerencia Corporativa de Inventario",
          "Dirección Corporativa de Compras y Coordinación de Planificación de Compras y Reabastecimiento",
          "Coordinación de Operaciones, Supervisión de Bodega, Supervisión de Operaciones y Servicios Generales",
          "Gerencias país de Administración y Finanzas, Retail, Ventas al Mayor, E-Commerce y Postventa",
          "Comité Comercial, Comité de Calidad y Mejora Continua y Comité de Finanzas y Riesgos (ampliados)"
        ],
        "externas": [
          "Navieras, aerolíneas, operadores de carga internacional y agencias de envío",
          "Agentes aduanales y autoridades portuarias o de zonas francas",
          "Proveedores de transporte terrestre, almacenamiento, mantenimiento y seguridad industrial"
        ]
      },
      "marco_normativo": [
        "Normativa aduanera, portuaria, de zonas francas y de transporte de carga vigente en el país de operación",
        "Normativa nacional de seguridad y salud ocupacional, manejo de cargas y seguridad industrial en almacenes",
        "Políticas corporativas de Cadena de Suministro, control de inventarios, compras, costeo y matriz de aprobación de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Ruido ambiental, calor en muelles, contenedores y bodegas, caídas al mismo y distinto nivel en estanterías y rampas; condiciones de oficina en trabajo administrativo.",
        "Mecánicos": "Tránsito de montacargas y transpaletas en recorridos de supervisión por bodega, caída eventual de mercancía apilada y traslados vehiculares.",
        "Psicosociales": "Alta responsabilidad por la continuidad de abastecimiento y exactitud de inventario, picos de carga por arribos y temporadas comerciales, toma de decisiones bajo presión y jornadas extendidas.",
        "Disergonómicos": "Alternancia entre posturas sedentarias prolongadas frente a pantalla y recorridos extendidos de pie en instalaciones de almacén."
      },
      "notas": [
        "Corresponde al código V6 4513 («Gerente de Operaciones y Logística», escalón Gerente, apellido País). En la estructura To-Be equivale a la gerencia país de Operaciones y Logística bajo la Dirección de Cadena de Suministro.",
        "El catálogo V6 no incluye una gerencia corporativa separada de Operaciones y Logística ni de Inventario; validar si el ocupante en el hub de Panamá asume funciones corporativas de estandarización o si se incorporará un rol corporativo específico.",
        "En estructura-tobe-datos.js la coordinación de Servicios Generales depende de esta gerencia país; se incluye la responsabilidad de aprobación sobre umbral (19.6) y se recomienda validar el alcance definitivo de supervisión sobre Servicios Generales."
      ]
    },
    "supervisor-bodega": {
      "denominacion": "Supervisor(a) de Bodega",
      "nombre_v6": "Jefe de bodega",
      "codigo": "4014",
      "escalon": "Supervisor(a)",
      "apellido": null,
      "familias": [
        "Logística, Bodega y Abastecimiento"
      ],
      "unidad": "Operaciones y Logística · bodega y almacén principal",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Operaciones y Logística",
      "supervisa_a": [
        "Operario(a) de Montacarga",
        "Chofer",
        "Ayudante de Almacén"
      ],
      "objetivo": "Supervisar en piso la ejecución diaria de las operaciones de recepción, descarga, almacenamiento, preparación de pedidos, embalaje, carga y despacho en la bodega, dirigiendo al personal operativo y verificando la exactitud física de cada movimiento, el cuidado de la mercancía y el cumplimiento estricto de las normas de seguridad industrial de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Recepción de mercancía importada y costeo en destino",
          "items": [
            "Dirigir en muelle la descarga segura de contenedores y vehículos y ordenar la paletización en tramos identificados para su verificación independiente.",
            "Verificar físicamente cada tramo recibido contra el documento de embarque conforme se ubica en anaquel, sin esperar al cierre total de la descarga.",
            "Documentar y reportar de inmediato a la Coordinación y Gerencia cualquier sobrante, faltante, avería o empaque dañado detectado durante la recepción."
          ]
        },
        {
          "proceso": "Preparación de pedidos (picking, packing y embalaje)",
          "items": [
            "Monitorear continuamente la cola de pedidos liberados en el WMS y asignar las olas de recolección por prioridad, volumen y zona a los terminales del equipo.",
            "Resolver en piso los faltantes en ubicación reasignando stock desde otra posición o reteniendo la línea, y registrar la discrepancia para el ciclo de conteo.",
            "Auditar los pedidos retenidos por diferencia en la estación de empaque y autorizar el re-picking o ajuste operativo correspondiente.",
            "Verificar que el embalaje, sellado, pesaje, etiquetado correlativo y acomodo en bahías cumplan los estándares definidos para cada canal de salida."
          ]
        },
        {
          "proceso": "Facturación logística y transferencia a despacho",
          "items": [
            "Entregar a Facturación los pedidos auditados y embalados junto con su comprobante de packing cerrado, asegurando trazabilidad en cada traspaso.",
            "Recibir los pedidos facturados con su documentación fiscal, guías y permisos completos para incorporarlos oportunamente a la programación de salida."
          ]
        },
        {
          "proceso": "Despacho y última milla",
          "items": [
            "Consolidar diariamente los pedidos facturados por zona geográfica y confirmar la vía de salida asignada entre flota propia, agencia de envíos o retiro del cliente.",
            "Validar junto al chofer el conteo físico de bultos, estado de las cajas y correcta estiba antes de autorizar el sellado y salida del vehículo.",
            "Supervisar el despacho por agencias de envío y los retiros directos de clientes en muelle, verificando identificación, liberación del pedido y constancia firmada.",
            "Recibir al cierre de ruta los documentos de entrega firmados y sellados, verificar que estén completos y cerrar la orden de despacho en el sistema."
          ]
        },
        {
          "proceso": "Traslados internos entre bodegas y áreas",
          "items": [
            "Supervisar la preparación física y el registro oportuno de los traslados autorizados entre bodegas, tiendas y áreas internas.",
            "Entregar la mercancía trasladada al receptor del área destino contra firma de constancia, asegurando el resguardo de la documentación."
          ]
        },
        {
          "proceso": "Gestión de reposición a punto de venta",
          "items": [
            "Programar y supervisar en muelle el despacho oportuno de los traslados de reposición hacia las tiendas mediante flota propia o courier según prioridad y distancia.",
            "Apoyar la búsqueda física en bodega ante faltantes reportados por tiendas y verificar el orden de las ubicaciones involucradas."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Planificar turnos, asignar tareas, capacitar y evaluar el desempeño de operarios de montacarga, choferes y ayudantes de almacén.",
            "Velar por el cumplimiento estricto de las normas de seguridad industrial, uso obligatorio de equipo de protección personal (EPP), señalización y control de accesos en bodega.",
            "Supervisar el estado operativo, limpieza y mantenimiento preventivo de montacargas, transpaletas, terminales de radiofrecuencia, básculas y vehículos asignados."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Logística, Ingeniería Industrial, Administración o carrera afín, y especialización o certificación en gestión de almacenes, seguridad industrial u operaciones logísticas.",
        "experiencia": "De 7 a 10 años en operaciones de bodega, recepción de mercancía, preparación de pedidos (picking y packing) y despacho, incluyendo 3 años o más conduciendo equipos operativos o turnos de almacén.",
        "habilidades": [
          "Supervisión operativa de almacenes, estiba segura, inventarios físicos y logística de despacho",
          "Manejo de sistemas de gestión de almacén (WMS), terminales de radiofrecuencia y lectores de código de barras",
          "Seguridad industrial, prevención de riesgos en bodega y manejo seguro de equipos de elevación",
          "Excel avanzado",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a organización de turnos y reportes operativos: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un número determinado de personas",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Operaciones y Logística y Coordinación de Operaciones",
          "Supervisión de Operaciones, Analista de Tráfico y Despacho y Analista de Logística",
          "Operarios de Montacarga, Choferes y Ayudantes de Almacén",
          "Analistas de Facturación, Gerentes de Tienda, Seguridad Física y Servicio Técnico"
        ],
        "externas": [
          "Agencias de envío y couriers (entrega y validación de bultos)",
          "Transportistas de contenedores y operadores de carga en muelle",
          "Clientes comerciales en retiros directos en bodega y proveedores de mantenimiento de equipos de almacén"
        ]
      },
      "marco_normativo": [
        "Normativa de seguridad y salud ocupacional, manejo manual y mecánico de cargas y prevención de incendios en almacenes",
        "Normativa de tránsito y transporte de carga aplicable al despacho local y foráneo",
        "Procedimientos internos de recepción, WMS, control de inventarios, embalaje y despacho de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Ruido ambiental, calor en contenedores, muelles y bodegas, variaciones de iluminación y caídas al mismo o distinto nivel en estanterías y rampas.",
        "Mecánicos": "Circulación de montacargas y transpaletas, caída de mercancía apilada, atrapamientos, golpes en muelles de carga y maniobras de vehículos.",
        "Psicosociales": "Picos de carga operativa por arribos de importación, cierres diarios de despacho y temporadas promocionales; presión por exactitud y turnos extendidos.",
        "Disergonómicos": "Bipedestación prolongada en piso de almacén, recorridos extensos, posturas forzadas al verificar mercancía y manipulación eventual de bultos."
      },
      "notas": [
        "En el catálogo V6 este cargo figura bajo el código 4014 con la denominación anterior de liderazgo de bodega, por lo que se normaliza a «Supervisor(a) de Bodega» conforme a la política del manual y la estructura patrón vigente (pendiente de validación del equipo).",
        "El escalón «Supervisor(a)» (serie 40xx, equivalente en rango a Coordinador II en la estructura patrón) se enfoca en la conducción física del almacén principal y su personal de piso; validar su delimitación operativa frente a «Supervisor(a) de Operaciones» (4011) en países con una sola bodega.",
        "En el manual To-Be (Macros 6 y 7) sus actividades aparecen bajo el rol genérico «Supervisor(a) de Bodega / Despacho»."
      ]
    },
    "coordinador-operaciones": {
      "denominacion": "Coordinador(a) de Operaciones",
      "nombre_v6": "Coordinador de Operaciones",
      "codigo": "3514",
      "escalon": "Coordinador(a) I",
      "apellido": "País",
      "familias": [
        "Logística, Bodega y Abastecimiento"
      ],
      "unidad": "Operaciones y Logística · coordinación operativa país",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Operaciones y Logística",
      "supervisa_a": [
        "Analista de Tráfico y Despacho",
        "Analista de Logística"
      ],
      "objetivo": "Coordinar la programación de recepciones, el control cíclico de inventarios, la planificación operativa de reposiciones a tiendas y desde el hub, el tráfico documental y la gestión de traslados y logística inversa del país, asegurando disponibilidad confiable de stock, disciplina en los registros del sistema y soporte analítico oportuno para la operación logística de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Recepción de mercancía importada y costeo en destino",
          "items": [
            "Programar semanalmente las recepciones de mercancía importada a partir del aviso anticipado de embarque y verificar que cada arribo coincida con el calendario previsto.",
            "Conducir administrativamente la recepción verificando el cierre por tramos, liberar en el sistema la disponibilidad de cada tramo conforme y ejecutar el cierre final del embarque.",
            "Documentar y escalar a la Gerencia las incidencias de faltantes, sobrantes o mercancía dañada con evidencia completa para activar el reclamo correspondiente."
          ]
        },
        {
          "proceso": "Gestión y control de inventarios",
          "items": [
            "Programar los conteos cíclicos periódicos según clasificación ABC de referencias y coordinar el bloqueo temporal de ubicaciones durante cada conteo.",
            "Comparar los conteos físicos ciegos contra el sistema aplicando las bandas de tolerancia por clase y ordenar recuentos independientes para las diferencias fuera de rango.",
            "Escalar a la Gerencia las discrepancias persistentes tras el recuento independiente con el expediente de soporte para su investigación transaccional."
          ]
        },
        {
          "proceso": "Gestión de reposición inter-compañía (país-hub)",
          "items": [
            "Revisar mensualmente el inventario disponible del país, la mercancía en tránsito y la disponibilidad del hub para estructurar el pedido de reposición por marca.",
            "Depurar manualmente la propuesta de reposición corrigiendo distorsiones por quiebres históricos de stock antes de someterla a asignación regional.",
            "Coordinar el seguimiento del tránsito y nacionalización del embarque asignado y confirmar su recepción en el país registrando cualquier discrepancia."
          ]
        },
        {
          "proceso": "Gestión de reposición a punto de venta",
          "items": [
            "Ejecutar semanalmente el cálculo de reposición por tienda según venta promedio, rotación ABC y reglas comerciales de cada punto de venta.",
            "Depurar el pedido sugerido descartando referencias sin movimiento, corrigiendo diferencias teóricas y alertando sobre artículos con cobertura crítica.",
            "Generar las órdenes de traslado revisadas hacia el almacén y dar seguimiento a la confirmación de entrega y cierre de diferencias reportadas por tiendas."
          ]
        },
        {
          "proceso": "Gestión de logística inversa (garantías y devoluciones de cliente)",
          "items": [
            "Controlar la custodia documental y trazabilidad de la mercancía devuelta, garantizando la separación estricta entre stock vendible, bodega de garantías y bodega de desecho.",
            "Autorizar los traslados de unidades de reemplazo con cargo a la bodega de garantías conforme a la determinación técnica de Postventa.",
            "Consolidar periódicamente el inventario acumulado en bodega de desecho y presentarlo con soporte para su aprobación y baja contable."
          ]
        },
        {
          "proceso": "Traslados internos entre bodegas y áreas",
          "items": [
            "Recibir las solicitudes de traslado interno, verificar que cuenten con la aprobación requerida según destino o valor y autorizar el movimiento en el sistema.",
            "Determinar el tratamiento de la mercancía trasladada —consumo definitivo o retorno previsto— y reclamar oportunamente los retornos vencidos a las áreas solicitantes."
          ]
        },
        {
          "proceso": "Planificación de demanda y S&OP",
          "items": [
            "Aportar oportunamente a las sesiones de planificación el inventario disponible por referencia y país, así como la mercancía comprometida en tránsito con fechas estimadas de arribo.",
            "Consolidar el cumplimiento operativo del período, expedientes y scorecards de proveedores y la visibilidad regional de compras locales como insumo de gobierno de compras."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Planificar la asignación de flota y personal por ruta según volumen y peso, coordinando permisología foránea y el circuito de valija administrativa entre tiendas y sede.",
            "Dirigir y evaluar el desempeño y desarrollo técnico del Analista de Tráfico y Despacho y del Analista de Logística.",
            "Aportar los indicadores operativos del país al tablero logístico regional y ejecutar los planes de mejora continua asignados a su coordinación."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Industrial, Logística, Administración o carrera afín.",
        "experiencia": "De 5 a 7 años en planificación logística, control de inventarios, reposición de tiendas y coordinación de tráfico y despacho, incluyendo 1 a 2 años conduciendo equipos de análisis o soporte operativo.",
        "habilidades": [
          "Planificación de inventarios, clasificación ABC, conteos cíclicos y modelos de reposición",
          "Coordinación de recepciones de importación, tráfico, rutas de despacho y logística inversa",
          "Análisis de cobertura de stock, rotación e indicadores logísticos (KPIs)",
          "Excel avanzado (modelos de reposición, cruces y tablas dinámicas)",
          "Odoo (ERP), WMS y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a análisis de inventarios y planificación operativa: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un equipo responsable de una función",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Operaciones y Logística",
          "Supervisión de Bodega y Supervisión de Operaciones",
          "Analista de Tráfico y Despacho y Analista de Logística",
          "Coordinación de Planificación de Compras y Reabastecimiento y Gerencia Corporativa de Inventario",
          "Gerentes de Tienda, Comercial, Postventa, Coordinación Contable y Coordinación de Importaciones"
        ],
        "externas": [
          "Operadores de carga, agencias de envío y transportistas contratados",
          "Agentes aduanales y proveedores locales de servicios logísticos (en coordinación de arribos y permisos)"
        ]
      },
      "marco_normativo": [
        "Políticas corporativas de inventarios, reposición, logística inversa y control documental de Grupo Kenex",
        "Normativa aduanera, de tránsito de carga y de seguridad y salud ocupacional vigente en el país",
        "Lineamientos de gobernanza de datos maestros y trazabilidad de inventario en ERP y WMS"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas en oficina; ruido, calor y caídas al mismo o distinto nivel durante verificaciones periódicas en bodega y muelles.",
        "Mecánicos": "Exposición ocasional al tránsito de montacargas, transpaletas y caída de mercancía durante recorridos de control y conteos en almacén.",
        "Psicosociales": "Carga mental por cortes semanales de reposición, programación de arribos, conciliación de inventarios y coordinación simultánea con tiendas y áreas comerciales.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso intensivo de teclado, ratón y pantallas, combinadas con desplazamientos periódicos de pie en bodega."
      },
      "notas": [
        "Corresponde al código V6 3514 («Coordinador de Operaciones», escalón Coordinador(a) I, apellido País). En el manual To-Be (Macros 6 y 7) asume el rol de dueño de proceso identificado como «Coordinador(a) de Logística y Bodega».",
        "Conduce el frente de planificación, control de inventarios, reposición y tráfico documental (supervisando a los analistas 2017 y 2012), complementando a «Supervisor(a) de Bodega» (4014) quien dirige la ejecución física y el personal de piso.",
        "En la estructura To-Be la planificación de compras y reposición país-hub se centraliza en la Coordinación de Planificación de Compras y Reabastecimiento (Dirección de Compras); validar la transición progresiva de los procesos 6.6 y 6.7 cuando esa unidad opere a plena capacidad."
      ]
    },
    "analista-trafico-y-despacho": {
      "denominacion": "Analista de Tráfico y Despacho",
      "nombre_v6": "Analista de Tráfico y Despacho",
      "codigo": "2017",
      "escalon": "Analista I",
      "apellido": null,
      "familias": [
        "Logística, Bodega y Abastecimiento"
      ],
      "unidad": "Operaciones y Logística · tráfico y despacho",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Coordinador(a) de Operaciones",
      "supervisa_a": [],
      "objetivo": "Analizar y documentar el tráfico de embarques, la programación de despachos, la emisión de guías, la permisología de rutas y la trazabilidad de entregas por flota propia y agencias de envío, asegurando que los expedientes de transporte estén completos, las salidas fluyan sin bloqueos documentales y cada entrega quede confirmada en el sistema de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Tráfico e importaciones",
          "items": [
            "Registrar y actualizar diariamente el seguimiento de embarques internacionales y traslados intercompañía activos desde origen hasta su arribo al almacén.",
            "Apoyar la revisión documental de conocimientos de embarque, facturas comerciales, listas de empaque y certificados requeridos antes de su entrega al agente aduanal.",
            "Tramitar permisos sectoriales previos y coordinar con operadores de carga y transporte terrestre las citas de retiro y descarga en bodega."
          ]
        },
        {
          "proceso": "Despacho y última milla",
          "items": [
            "Consolidar diariamente la información de pedidos facturados por destino, volumen y peso para estructurar el manifiesto de rutas y asignaciones de salida.",
            "Generar las guías de envío en las plataformas de las agencias de transporte, gestionar la permisología de rutas foráneas y entregar el paquete documental completo a despacho.",
            "Rastrear en plataforma cada número de guía hasta la confirmación de entrega efectiva, reportando retrasos, devoluciones o novedades a la Coordinación.",
            "Verificar y archivar las constancias de entrega firmadas y selladas al cierre de cada ruta para respaldar el cierre de la orden."
          ]
        },
        {
          "proceso": "Facturación logística y transferencia a despacho",
          "items": [
            "Verificar la correspondencia entre facturas emitidas, comprobantes de packing, guías y requisitos documentales de ruta antes de liberar los pedidos a carga.",
            "Reportar oportunamente inconsistencias documentales o pedidos retenidos a Facturación y Comercial para evitar demoras en la programación de despacho."
          ]
        },
        {
          "proceso": "Gestión de reposición inter-compañía (país-hub)",
          "items": [
            "Monitorear operativamente el tránsito, fechas estimadas de llegada y estatus de nacionalización de los embarques de reposición provenientes del hub de Zona Libre.",
            "Documentar diferencias o novedades detectadas en el tránsito y entregar los soportes de flete y liquidación requeridos para el cierre del embarque."
          ]
        },
        {
          "proceso": "Mensajería, correspondencia y transporte administrativo",
          "items": [
            "Registrar y controlar el envío y retorno de valijas administrativas y soportes de tiendas integrados en las rutas programadas de despacho."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Mantener actualizado el registro de tarifas de transporte, tiempos de tránsito e incidencias por agencia de envío y transportista para su evaluación periódica.",
            "Resguardar de forma ordenada los expedientes físicos y digitales de tráfico, guías, manifiestos y comprobantes de entrega conforme a las políticas internas."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título de técnico superior universitario o título universitario en Comercio Exterior, Logística, Administración, Ingeniería Industrial o carrera afín.",
        "experiencia": "De 0 a 2 años en análisis de tráfico, documentación de despachos, seguimiento de embarques, transporte o comercio exterior.",
        "habilidades": [
          "Documentación de transporte, guías de envío, manifiestos de carga y trazabilidad de última milla",
          "Nociones de comercio exterior, trámites de importación, Incoterms y permisología de carga",
          "Control documental de facturas, constancias de entrega y tarifas de fletes",
          "Excel avanzado (tablas dinámicas, cruces de bases y seguimiento de rutas)",
          "Odoo (ERP) y plataformas de couriers: intermedio",
          "Lark y tableros de gestión (Power BI): básico",
          "Herramientas de IA para organización de datos y seguimiento operativo: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "No",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Coordinación de Operaciones y Analista de Logística",
          "Supervisión de Bodega, Supervisión de Operaciones y Choferes",
          "Coordinación de Importaciones, Analistas de Facturación y equipos comerciales"
        ],
        "externas": [
          "Agencias de envío y couriers nacionales (registro de guías y rastreo de envíos)",
          "Operadores de carga, transportistas y agentes aduanales (seguimiento operativo)",
          "Organismos emisores de permisos de circulación o importación"
        ]
      },
      "marco_normativo": [
        "Normativa de transporte terrestre, guías de movilización, tránsito de carga y comercio exterior vigente en el país",
        "Requisitos documentales y de permisología sectorial para mercancía electrónica importada",
        "Procedimientos internos de tráfico, despacho y resguardo documental de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas en oficina; exposición eventual a ruido, calor y caídas al mismo nivel en visitas a zonas de despacho y muelles.",
        "Mecánicos": "Tránsito eventual de montacargas, transpaletas y vehículos de carga al entregar o validar documentación en bahías de despacho.",
        "Psicosociales": "Carga mental por cortes diarios de salida de rutas, coordinación con múltiples agencias de envío y seguimiento de embarques con plazos estrictos; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, y fatiga visual."
      },
      "notas": [
        "Corresponde al código V6 2017 («Analista de Tráfico y Despacho», escalón Analista I).",
        "Se distingue de «Analista de Logística» (2012) por concentrarse en el tráfico de embarques, guías, permisología de rutas, documentación de despacho y rastreo de última milla, mientras 2012 se enfoca en inventarios, traslados de reposición y tableros de KPIs.",
        "Apoya operativamente los procesos de «Tráfico e importaciones» (7.6) en articulación con el «Coordinador(a) de Importaciones» (3512, ubicado en la familia Administración y Finanzas)."
      ]
    },
    "analista-logistica": {
      "denominacion": "Analista de Logística",
      "nombre_v6": "Analista de logística",
      "codigo": "2012",
      "escalon": "Analista I",
      "apellido": null,
      "familias": [
        "Logística, Bodega y Abastecimiento"
      ],
      "unidad": "Operaciones y Logística · análisis e inventarios",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Coordinador(a) de Operaciones",
      "supervisa_a": [],
      "objetivo": "Analizar y consolidar la información de inventarios, traslados de reposición a tiendas y al almacén e-commerce, exactitud de stock e indicadores de desempeño logístico bajo los lineamientos establecidos, asegurando registros depurados en el sistema y reportes confiables para respaldar la toma de decisiones operativas de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Gestión y control de inventarios",
          "items": [
            "Consolidar los resultados de cada ciclo de conteo físico por clase ABC, bodega y país, calculando el porcentaje de exactitud y clasificando las causas recurrentes de diferencias.",
            "Preparar el reporte periódico de exactitud de inventario y diferencias ajustadas para revisión de la Coordinación, Gerencia y Dirección.",
            "Verificar la consistencia de saldos y movimientos entre el sistema de almacén (WMS) y el ERP, reportando desfasajes para su depuración oportuna."
          ]
        },
        {
          "proceso": "Gestión de reposición a punto de venta",
          "items": [
            "Preparar en el sistema las órdenes de traslado hacia cada tienda con base en el cálculo semanal aprobado por la Coordinación.",
            "Depurar del documento de traslado las referencias que no se encuentren físicamente disponibles en bodega antes de la salida, evitando discrepancias en la recepción de tiendas.",
            "Analizar los faltantes reportados por los puntos de venta cruzando movimientos de traslado, stock teórico y registros de preparación."
          ]
        },
        {
          "proceso": "Reposición e inventario del almacén e-commerce",
          "items": [
            "Recibir y evaluar los pedidos sugeridos de reposición del almacén e-commerce frente a la disponibilidad regional y prioridades de cobertura.",
            "Preparar la propuesta de traslado desde el almacén principal para aprobación gerencial y dar seguimiento a su ingreso efectivo en el inventario web."
          ]
        },
        {
          "proceso": "Planificación de temporadas altas y capacidad operativa",
          "items": [
            "Analizar niveles de stock de productos de alta rotación y adelantar el cálculo de reposición de mercancía prioritaria previo a campañas y temporadas comerciales pico."
          ]
        },
        {
          "proceso": "Gobierno logístico, KPIs y excelencia operativa",
          "items": [
            "Consolidar periódicamente el tablero de indicadores logísticos por operación y corredor —exactitud de inventario, cumplimiento de entrega, tiempos de ciclo y preparación.",
            "Identificar y señalar oportunamente los indicadores fuera de rango y recopilar los datos base que respalden el análisis de causas de la Gerencia."
          ]
        },
        {
          "proceso": "Traslados internos entre bodegas y áreas",
          "items": [
            "Registrar y controlar el estatus de los traslados internos entre bodegas y áreas solicitantes, verificando el cierre documental de consumos y retornos programados."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Preparar cuadros de cobertura de inventario, rotación por referencia y mercancía en tránsito como insumo para las sesiones de reposición y S&OP.",
            "Mantener actualizadas las bases de datos operativas y plantillas de análisis logístico asegurando trazabilidad y respaldo documental."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título de técnico superior universitario o título universitario en Ingeniería Industrial, Logística, Administración o carrera afín.",
        "experiencia": "De 0 a 2 años en análisis logístico, control de inventarios, reposición de tiendas o gestión de indicadores operativos.",
        "habilidades": [
          "Análisis de inventarios, clasificación ABC, rotación, cobertura de stock y conciliación de saldos",
          "Cálculo de indicadores logísticos (KPIs) y preparación de reportes gerenciales",
          "Procesos de reposición a puntos de venta, almacén web y traslados internos",
          "Excel avanzado (fórmulas, tablas dinámicas y depuración de grandes volúmenes de datos)",
          "Odoo (ERP) y WMS: intermedio",
          "Lark y tableros de gestión (Power BI): básico (lectura y carga de insumos)",
          "Herramientas de IA para análisis de datos y automatización de reportes: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "No",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Coordinación de Operaciones y Gerencia de Operaciones y Logística",
          "Analista de Tráfico y Despacho, Supervisión de Bodega y Supervisión de Operaciones",
          "Gerencia de E-Commerce, Gerentes de Tienda y Analistas de Sistemas / Datos",
          "Coordinación de Planificación de Compras y Reabastecimiento y Gerencia Corporativa de Inventario"
        ],
        "externas": [
          "No mantiene relaciones externas frecuentes; eventualmente interactúa con proveedores de soporte de datos o plataformas logísticas bajo instrucción de la Coordinación"
        ]
      },
      "marco_normativo": [
        "Políticas corporativas de control de inventarios, reposición y calidad de datos de Grupo Kenex",
        "Procedimientos internos de conteos cíclicos, traslados entre bodegas y reportería de indicadores logísticos",
        "Lineamientos de seguridad de la información y resguardo de soportes operativos"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas en oficina; exposición eventual a ruido, calor y caídas al mismo nivel durante verificaciones de inventario en bodega.",
        "Mecánicos": "Tránsito eventual de montacargas y transpaletas durante visitas puntuales de verificación física de stock en pasillos de almacén.",
        "Psicosociales": "Carga mental por cierres semanales de reposición, conciliación de diferencias de inventario y consolidación periódica de indicadores; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, y fatiga visual."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Analista de logística» (código 2012, escalón Analista I). Se normaliza capitalización a «Analista de Logística».",
        "Cubre las responsabilidades asignadas al rol «Analista de Logística» en el manual To-Be (6.7, 7.2, 7.9, 10.12 y 10.15), diferenciándose de «Analista de Tráfico y Despacho» (2017) por su foco en inventarios, reposición y KPIs."
      ]
    },
    "operario-montacarga": {
      "denominacion": "Operario(a) de Montacarga",
      "nombre_v6": "Operario de montacarga",
      "codigo": "1019",
      "escalon": "Apoyo / Asistencial",
      "apellido": null,
      "familias": [
        "Logística, Bodega y Abastecimiento"
      ],
      "unidad": "Operaciones y Logística · bodega y manejo de carga",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Supervisor(a) de Bodega",
      "supervisa_a": [],
      "objetivo": "Operar de manera segura y eficiente montacargas y equipos mecánicos de elevación para la descarga, estiba en altura, abastecimiento de posiciones de recolección, movilización interna y carga de mercancía paletizada en bodega, asegurando la integridad de los productos, el orden de las ubicaciones y el cumplimiento estricto de las normas de seguridad industrial de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Recepción de mercancía importada y costeo en destino",
          "items": [
            "Descargar carga paletizada de contenedores y vehículos de transporte operando montacargas o transpaletas eléctricas conforme a las instrucciones del Supervisor de Bodega.",
            "Trasladar y estibar las paletas identificadas por tramo en sus posiciones de estantería en altura respetando capacidades máximas de carga y el mapa de ubicaciones.",
            "Confirmar el movimiento de ubicación de paletas mediante el registro operativo o reporte al terminal asignado."
          ]
        },
        {
          "proceso": "Preparación de pedidos (picking, packing y embalaje)",
          "items": [
            "Abastecer oportunamente las posiciones de recolección en nivel de piso bajando paletas desde las ubicaciones de reserva en altura.",
            "Trasladar pedidos paletizados desde las estaciones de embalaje hasta las bahías de despacho asignadas por ruta o canal de salida."
          ]
        },
        {
          "proceso": "Despacho y última milla",
          "items": [
            "Cargar y acomodar paletas y bultos voluminosos en los vehículos de flota propia o transporte contratado siguiendo el orden de estiba y distribución de peso indicados.",
            "Asegurar la estabilidad de la carga durante las maniobras en muelle evitando golpes, aplastamientos o daños a los empaques y a la infraestructura."
          ]
        },
        {
          "proceso": "Traslados internos entre bodegas y áreas",
          "items": [
            "Movilizar carga paletizada entre zonas de almacenamiento principal, bodega de garantías, bodega de desecho y áreas de despacho interno según las órdenes autorizadas.",
            "Reacomodar paletas y liberar pasillos de circulación conforme a las prioridades de espacio y seguridad definidas en bodega."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Ejecutar la inspección preoperacional diaria del montacargas (frenos, horquillas, dirección, luces, alarma de retroceso, niveles o carga de batería) y reportar cualquier falla antes de iniciar labores.",
            "Cumplir estrictamente las normas de seguridad industrial, límites de velocidad interna, señalización de pasillos, uso obligatorio de EPP y recarga segura de equipos.",
            "Mantener limpia y despejada el área de estacionamiento y recarga de equipos y apoyar labores ordenadas de bodega cuando no existan maniobras mecánicas programadas."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Bachillerato completo y licencia o certificación vigente como operador de montacargas y manejo seguro de carga en altura.",
        "experiencia": "De 0 a 2 años en operación de montacargas eléctricos o de combustión, estiba en estanterías de altura y movimiento de carga en almacenes o centros de distribución.",
        "habilidades": [
          "Operación segura de montacargas (contrapesado, retráctil o apilador) y transpaletas eléctricas",
          "Técnicas de estiba, apilamiento en altura, cálculo básico de capacidad de carga y seguridad industrial",
          "Inspección preoperacional básica de equipos de elevación y manejo de cargas frágiles",
          "Lectura de etiquetas de ubicación y uso básico de terminales de radiofrecuencia o registro en Odoo/WMS",
          "Herramientas de IA de apoyo básico: básico"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Auxiliares",
        "Personas": "Ninguna",
        "Atención a clientes": "Simple entrega",
        "Información confidencial": "No",
        "Resguardo de documentos": "No"
      },
      "relaciones": {
        "internas": [
          "Supervisión de Bodega",
          "Ayudantes de Almacén y Choferes",
          "Personal de Seguridad Física y Servicios Generales (mantenimiento de equipos e infraestructura)"
        ],
        "externas": [
          "Conductores de contenedores y transportistas externos durante maniobras de descarga y carga en muelle",
          "Técnicos externos de mantenimiento de montacargas (al reportar o entregar el equipo)"
        ]
      },
      "marco_normativo": [
        "Normativa nacional de seguridad y salud ocupacional para operación de equipos de elevación y trabajo en almacenes",
        "Reglamentos internos de circulación en bodega, uso obligatorio de EPP y prevención de accidentes de Grupo Kenex",
        "Procedimientos internos de recepción, almacenamiento, estiba y despacho de mercancía"
      ],
      "riesgos_laborales": {
        "Físicos": "Ruido de motores y operación de almacén, vibraciones mecánicas, calor en muelles y contenedores, variaciones de iluminación y caídas al ascender o descender del equipo.",
        "Químicos": "Exposición eventual a gases de combustión o emanaciones durante la recarga y mantenimiento de baterías de montacargas.",
        "Mecánicos": "Operación de montacargas y transpaletas, riesgo de vuelco, choque con estanterías, atropello en pasillos, atrapamientos y caída de paletas o mercancía desde altura.",
        "Psicosociales": "Alta concentración sostenida en maniobras de precisión en pasillos estrechos, picos de carga por arribos de contenedores y cierres de despacho.",
        "Disergonómicos": "Postura sentada o de pie prolongada en cabina, giros repetitivos de cuello y tronco en maniobras de retroceso y exposición a vibración de cuerpo entero."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Operario de montacarga» (código 1019, escalón Apoyo / Asistencial). Se normaliza a forma inclusiva «Operario(a) de Montacarga».",
        "Cargo sin ocupantes hoy en el catálogo V6 (0 ocupantes al corte). Se redacta en su deber ser para habilitar operaciones de almacén principal y hub con estanterías de altura.",
        "En el manual To-Be sus maniobras forman parte de las actividades físicas asignadas genéricamente al equipo de bodega en los procesos 7.1, 7.3, 7.5 y 7.8."
      ]
    },
    "chofer": {
      "denominacion": "Chofer",
      "nombre_v6": "Chofer",
      "codigo": "1018",
      "escalon": "Apoyo / Asistencial",
      "apellido": null,
      "familias": [
        "Logística, Bodega y Abastecimiento"
      ],
      "unidad": "Operaciones y Logística · transporte y reparto",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Supervisor(a) de Bodega",
      "supervisa_a": [],
      "objetivo": "Conducir los vehículos de flota propia asignados para el traslado y entrega oportuna de mercancía, reposiciones a tiendas y valijas administrativas conforme a las rutas establecidas, asegurando la verificación previa de la carga, la custodia física y documental durante el tránsito, el cumplimiento de las normas de tránsito y el retorno íntegro de los comprobantes firmados de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Despacho y última milla",
          "items": [
            "Contar físicamente los bultos e inspeccionar el estado de las cajas y precintos junto al Supervisor de Bodega antes de estibar la carga en el vehículo.",
            "Custodiar la mercancía, facturas, guías y permisos de circulación durante todo el recorrido respetando las rutas y horarios programados.",
            "Realizar la entrega en destino con inspección conjunta del receptor autorizado, recabando firma, nombre, identificación, fecha, hora y sello como constancia.",
            "Asentar en el documento cualquier inconformidad detectada en la entrega, comunicarla de inmediato a la supervisión y retornar los documentos firmados al cierre de la ruta."
          ]
        },
        {
          "proceso": "Gestión de reposición a punto de venta",
          "items": [
            "Transportar oportunamente los traslados de reposición desde la bodega principal hacia las tiendas y puntos de venta según la secuencia de ruta definida.",
            "Apoyar la descarga cuidadosa de las cajas en el punto de venta y validar la entrega física contra el documento de traslado con el responsable de la tienda."
          ]
        },
        {
          "proceso": "Mensajería, correspondencia y transporte administrativo",
          "items": [
            "Recolectar y entregar las valijas administrativas con documentos y soportes de las tiendas aprovechando el recorrido programado de reparto de mercancía.",
            "Ejecutar traslados puntuales de documentación, valores o soportes entre sedes, entidades bancarias o entes públicos obteniendo siempre constancia escrita de recepción."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Efectuar la inspección preoperacional diaria del vehículo asignado (frenos, neumáticos, luces, niveles, extintor y documentación vigente) y reportar de inmediato fallas o necesidades de mantenimiento.",
            "Conducir de forma defensiva cumpliendo estrictamente las leyes de tránsito, protocolos de seguridad patrimonial en vía pública y límites de carga del vehículo.",
            "Mantener el vehículo limpio, ordenado y abastecido, registrando kilómetros recorridos, entregas realizadas y comprobantes de combustible o peajes."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Bachillerato completo y licencia de conducir vigente correspondiente a la categoría del vehículo de carga o reparto asignado en el país.",
        "experiencia": "De 0 a 2 años en conducción de vehículos de distribución comercial, entregas a clientes y puntos de venta, y manejo de documentación de despacho.",
        "habilidades": [
          "Conducción defensiva, normativa de tránsito vigente y conocimiento de rutas urbanas y foráneas",
          "Verificación física de carga, técnicas seguras de estiba, carga y descarga",
          "Control básico de facturas, guías de despacho, actas de entrega y permisos de circulación",
          "Uso básico de aplicaciones de navegación, mensajería operativa (Lark) y registro básico de entregas",
          "Herramientas de IA de apoyo básico: básico"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Auxiliares",
        "Personas": "Ninguna",
        "Atención a clientes": "Simple entrega",
        "Información confidencial": "No",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Supervisión de Bodega y Supervisión de Operaciones",
          "Ayudantes de Almacén, Analista de Tráfico y Despacho y Personal de Seguridad Física",
          "Gerentes de Tienda y asistentes administrativos de sedes (entregas y valija)"
        ],
        "externas": [
          "Receptores autorizados de clientes comerciales y puntos de entrega",
          "Personal de agencias de envío (al entregar despachos en agencia), autoridades de tránsito y talleres de mantenimiento vehicular"
        ]
      },
      "marco_normativo": [
        "Normativa nacional y local de tránsito terrestre, transporte de carga y seguridad vial",
        "Normativa de seguridad y salud ocupacional aplicable a conducción y manejo manual de cargas",
        "Procedimientos internos de despacho, custodia de mercancía, valija administrativa y uso de flota de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Ruido del tránsito vehicular, vibraciones, calor, radiación solar y exposición a condiciones climáticas adversas en ruta; caídas al subir o bajar de la unidad.",
        "Mecánicos": "Accidentes de tránsito vial, golpes, cortaduras y atrapamientos durante la carga, descarga y aseguramiento de bultos o uso de carretillas y rampas.",
        "Psicosociales": "Congestión vehicular, presión por cumplir ventanas horarias de entrega, exposición a inseguridad vial o robo en ruta y jornadas extendidas.",
        "Disergonómicos": "Posturas sedentarias prolongadas al conducir, levantamiento y traslado manual de cajas y bultos, y movimientos repetitivos durante la descarga."
      },
      "notas": [
        "Corresponde al código V6 1018 («Chofer», escalón Apoyo / Asistencial). En el manual To-Be (proceso 7.5) aparece como «Conductor de flota propia» y apoya los recorridos de reposición (6.7) y valija administrativa (19.4).",
        "En operaciones donde un chofer quede asignado de forma exclusiva a la flota de entregas de E-commerce o a otro frente operativo, reportará funcionalmente al Supervisor(a) de Operaciones (4011)."
      ]
    },
    "ayudante-almacen": {
      "denominacion": "Ayudante de Almacén",
      "nombre_v6": "Ayudante de Almacén",
      "codigo": "1016",
      "escalon": "Apoyo / Asistencial",
      "apellido": null,
      "familias": [
        "Logística, Bodega y Abastecimiento"
      ],
      "unidad": "Operaciones y Logística · bodega y almacén",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Supervisor(a) de Bodega",
      "supervisa_a": [],
      "objetivo": "Ejecutar las labores operativas de descarga, ubicación de mercancía, conteos físicos ciegos, recolección, verificación por escaneo, embalaje, etiquetado y traslados internos dentro de la bodega conforme a los procedimientos vigentes, asegurando la integridad de los productos, la exactitud en los registros del terminal y el cumplimiento oportuno de la preparación de pedidos de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Recepción de mercancía importada y costeo en destino",
          "items": [
            "Descargar mercancía de contenedores y vehículos, clasificar y paletizar por tramos identificados siguiendo las indicaciones del Supervisor de Bodega.",
            "Trasladar cada tramo verificado a su posición asignada en anaquel y registrar exactamente la ubicación en el sistema de almacén (WMS)."
          ]
        },
        {
          "proceso": "Gestión y control de inventarios",
          "items": [
            "Ejecutar los conteos cíclicos y recuentos independientes a ciegas en las ubicaciones indicadas por el terminal, registrando exactamente las unidades encontradas.",
            "Mantener ordenadas y correctamente identificadas las ubicaciones asignadas para facilitar la localización y exactitud del inventario."
          ]
        },
        {
          "proceso": "Preparación de pedidos (picking, packing y embalaje)",
          "items": [
            "Recorrer la ruta optimizada en el terminal escaneando primero la ubicación y luego el producto para recolectar las cantidades exactas de cada pedido.",
            "Revisar visualmente cada artículo en la estación de empaque verificando sellos de fábrica y estado del empaque, separando cualquier unidad dañada para reposición.",
            "Auditar el pedido escaneando unidad por unidad contra la lista en pantalla, derivando sobrantes o discrepancias a revisión del supervisor y cerrando el packing cuadrado.",
            "Embalar cada pedido según el canal de salida —paletizado para flota propia o doble cinta y precinto para agencias—, pesar, medir, etiquetar y ubicar el bulto en su bahía."
          ]
        },
        {
          "proceso": "Gestión de logística inversa (garantías y devoluciones de cliente)",
          "items": [
            "Recibir físicamente la mercancía devuelta, asociarla al número de caso y ubicarla en la bodega de garantías separada del inventario vendible.",
            "Ejecutar el traslado físico de unidades de reemplazo, el reingreso de unidades aprobadas como íntegras al stock vendible o el traslado definitivo a la bodega de desecho."
          ]
        },
        {
          "proceso": "Traslados internos entre bodegas y áreas",
          "items": [
            "Ejecutar físicamente los traslados autorizados de mercancía entre ubicaciones, bodegas y áreas internas y registrar el movimiento en el sistema.",
            "Apoyar el despacho de entregas por courier, flota propia o retiros directos en muelle conforme a la instrucción del supervisor."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Acompañar rutas de reparto como auxiliar de carga y descarga cuando sea asignado, cuidando la integridad de las cajas durante la entrega.",
            "Mantener limpios, ordenados y libres de obstáculos los pasillos, estanterías, muelles y estaciones de empaque cumpliendo las normas de seguridad industrial y uso de EPP.",
            "Reportar de inmediato al supervisor cualquier faltante en ubicación, producto averiado, condición insegura o falla en terminales de radiofrecuencia y básculas."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Bachillerato completo; deseable formación técnica corta en logística, almacenamiento o seguridad industrial.",
        "experiencia": "De 0 a 2 años en labores de almacén, recepción, picking, packing, embalaje, inventarios físicos o apoyo en despacho.",
        "habilidades": [
          "Operación de bodega: ubicación de mercancía, picking, packing, embalaje seguro y conteos físicos",
          "Uso de terminales de radiofrecuencia, escáneres de código de barras, transpaletas manuales y básculas",
          "Normas básicas de seguridad industrial, levantamiento seguro de cargas y orden en almacén",
          "Odoo (ERP) / WMS: básico (registro de movimientos y consultas operativas)",
          "Excel y Lark: básico (deseable)",
          "Herramientas de IA de apoyo básico: básico"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Auxiliares",
        "Personas": "Ninguna",
        "Atención a clientes": "Simple entrega",
        "Información confidencial": "No",
        "Resguardo de documentos": "No"
      },
      "relaciones": {
        "internas": [
          "Supervisión de Bodega y Supervisión de Operaciones",
          "Operarios de Montacarga, Choferes y compañeros de cuadrilla de almacén",
          "Personal de Seguridad Física y áreas receptoras de traslados internos"
        ],
        "externas": [
          "Transportistas, motorizados y personal de agencias de envío durante entregas y recolectas en muelle",
          "Clientes en retiros presenciales en punto de operación (bajo supervisión)"
        ]
      },
      "marco_normativo": [
        "Normativa de seguridad y salud ocupacional, manejo manual de cargas y seguridad industrial en bodegas",
        "Procedimientos internos de recepción, conteo ciego, picking, packing, embalaje y logística inversa de Grupo Kenex",
        "Reglamento interno de disciplina, custodia de mercancía y uso obligatorio de EPP"
      ],
      "riesgos_laborales": {
        "Físicos": "Ruido ambiental, calor en contenedores, muelles y bodegas, iluminación variable en pasillos y caídas al mismo o distinto nivel en estanterías y rampas.",
        "Mecánicos": "Tránsito de montacargas y transpaletas manuales, caída de mercancía apilada, golpes, atrapamientos y cortes leves al manipular cartón, cintas o flejes.",
        "Psicosociales": "Picos de carga operativa por arribos de importación, temporadas altas comerciales y cierres diarios de despacho; turnos extendidos.",
        "Disergonómicos": "Bipedestación prolongada, levantamiento y traslado manual de cargas, posturas forzadas al ubicar o recolectar mercancía y movimientos repetitivos de escaneo y embalaje."
      },
      "notas": [
        "Corresponde al código V6 1016 («Ayudante de Almacén», escalón Apoyo / Asistencial). En el manual To-Be cubre las tareas operativas descritas bajo «Auxiliar / Ayudante de Bodega y Tráfico» (procesos 7.1, 7.2, 7.3, 7.7 y 7.8).",
        "En operaciones de almacén web o despachos dedicados, los ayudantes asignados a ese frente reportan al «Supervisor(a) de Operaciones» (4011)."
      ]
    },
    "director-administracion-y-finanzas": {
      "denominacion": "Director(a) Corporativo(a) de Administración y Finanzas",
      "nombre_v6": "Director de Administración y Finanzas",
      "codigo": "6011",
      "escalon": "Director(a)",
      "apellido": "Corporativo",
      "familias": [
        "Administración y Finanzas"
      ],
      "unidad": "Dirección de Finanzas",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Presidente(a) · CEO",
      "supervisa_a": [
        "Gerente de Administración y Finanzas",
        "Gerente de Tesorería",
        "Coordinador(a) Corporativo(a) de Planificación y Control Financiero"
      ],
      "objetivo": "Dirigir la estrategia financiera, contable, de tesorería y de control presupuestario de Grupo Kenex en todos los países donde opera, asegurando la sostenibilidad de la liquidez, la integridad de la información consolidada, el acceso al financiamiento y el gobierno de los riesgos financieros para respaldar las decisiones de la Presidencia y la Junta Directiva.",
      "responsabilidades": [
        {
          "proceso": "Planificación financiera y reporte de resultados a la dirección",
          "items": [
            "Definir el modelo de consolidación financiera y análisis de resultados del grupo para todas las entidades, marcas y países.",
            "Asegurar la presentación oportuna de los estados financieros consolidados, proyecciones de rentabilidad y análisis de márgenes ante el Comité de Finanzas y Riesgos y la Junta Directiva.",
            "Evaluar oportunidades de expansión, inversión o desarrollo de nuevos negocios desde su viabilidad financiera y retorno esperado."
          ]
        },
        {
          "proceso": "Gestión presupuestaria y control del gasto",
          "items": [
            "Dirigir el ciclo anual y semestral de formulación presupuestaria del grupo y someter el presupuesto consolidado a la aprobación de la Junta Directiva.",
            "Asegurar el control presupuestario de gastos operativos e inversiones de capital, promoviendo medidas correctivas ante desviaciones relevantes por país o dirección.",
            "Establecer criterios corporativos de disciplina de gasto, límites de autorización y revisión periódica del desempeño financiero."
          ]
        },
        {
          "proceso": "Gestión del financiamiento bancario y relación con entidades financieras",
          "items": [
            "Definir la estrategia de estructura de capital, endeudamiento, líneas de crédito y colocación de inversiones del grupo.",
            "Conducir las relaciones institucionales de alto nivel con entidades financieras y elevar a la Junta Directiva las operaciones de financiamiento que superen el umbral delegable.",
            "Velar por el equilibrio entre liquidez, costo financiero y respaldo al ciclo de compra internacional de las marcas del grupo."
          ]
        },
        {
          "proceso": "Conciliación de operaciones y saldos intercompañía",
          "items": [
            "Arbitrar las diferencias de saldos intercompañía que no logren resolverse entre la casa matriz y las filiales, fijando el saldo oficial que ambas entidades reconocen.",
            "Asegurar políticas claras de reconocimiento, cierre y cuadre periódico de las cuentas entre entidades del grupo."
          ]
        },
        {
          "proceso": "Gobierno de la política contable del grupo y documentación de procedimientos",
          "items": [
            "Aprobar la homologación de políticas contables, umbrales de capitalización y estándares de control interno entre los países del grupo.",
            "Asegurar la independencia y eficacia de las auditorías externas y de la revisoría fiscal en las entidades donde aplique."
          ]
        },
        {
          "proceso": "Gestión de compensación y beneficios",
          "items": [
            "Evaluar y aprobar, dentro del presupuesto y la estructura financiera del grupo, las escalas salariales y los movimientos de compensación elevados por Talento Humano.",
            "Participar con la Presidencia en la definición de los esquemas de compensación y bonificaciones de posiciones clave."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Liderar y convocar el Comité de Finanzas y Riesgos e integrar el Comité Directivo y el Comité de Gobierno del Dato e IA.",
            "Conducir el desarrollo, la evaluación y la sucesión de las gerencias financieras y de tesorería del grupo.",
            "Asegurar el cumplimiento de las matrices de aprobación, los controles internos y la integridad de los datos financieros maestros."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Contaduría Pública, Administración, Finanzas o Economía, y maestría en Finanzas o Administración de Empresas (MBA).",
        "experiencia": "Más de 15 años en gestión financiera, contable y tesorería corporativa, incluyendo 5 años o más dirigiendo áreas financieras en empresas comerciales, de distribución o grupos multipaís.",
        "habilidades": [
          "Finanzas corporativas, consolidación multipaís y Normas Internacionales de Información Financiera (NIIF)",
          "Tesorería regional, flujo de caja, gestión bancaria y evaluación de inversiones",
          "Planificación financiera, presupuestación (CAPEX/OPEX) y control interno",
          "Marco normativo tributario y mercantil de operaciones multipaís",
          "Excel avanzado y modelado financiero",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación ejecutiva)",
          "Herramientas de IA aplicadas al análisis financiero: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo financiero e inversiones",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Excepcional",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Presidencia y Junta Directiva",
          "Comité Directivo, Comité de Finanzas y Riesgos y Comité de Gobierno del Dato e IA",
          "Direcciones Corporativas de Comercial, Compras, Cadena de Suministro y Desarrollo Corporativo",
          "Gerencias de Administración y Finanzas y Gerencias de Tesorería de los países",
          "Coordinación Corporativa de Planificación y Control Financiero y PMO"
        ],
        "externas": [
          "Entidades bancarias e instituciones financieras regionales y locales",
          "Firmas de auditoría externa, revisoría fiscal y asesores financieros y tributarios",
          "Entes reguladores y autoridades tributarias (en instancias de alto nivel)"
        ]
      },
      "marco_normativo": [
        "Normas Internacionales de Información Financiera (NIIF) y políticas contables corporativas de Grupo Kenex",
        "Normativa tributaria, mercantil, bancaria y cambiaria vigente en los países donde opera el grupo",
        "Políticas internas de gobierno corporativo, matriz de aprobación, control interno y confidencialidad de la información"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por resultados financieros y liquidez del grupo, carga mental por cierres y toma de decisiones críticas, jornadas extendidas y viajes entre países.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantalla y traslados largos."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Director de Administración y Finanzas» (código 6011). Se incorpora la forma inclusiva y el apellido «Corporativo» conforme a la estructura To-Be («Dirección de Finanzas»).",
        "En estructura-tobe-datos.js figura una Coordinación Corporativa de Planificación y Control Financiero que no tiene código propio en V6; validar si su función se integra en esta dirección o en las coordinaciones existentes.",
        "La estructura To-Be contempla reportes directos de las gerencias país de Administración y Finanzas; el catálogo V6 añade además Gerente de Tesorería (4519). Confirmar la línea definitiva de reporte entre 4519 y 6011."
      ]
    },
    "gerente-tesoreria": {
      "denominacion": "Gerente de Tesorería",
      "nombre_v6": "Gerente de tesorería",
      "codigo": "4519",
      "escalon": "Gerente",
      "apellido": "País",
      "familias": [
        "Administración y Finanzas"
      ],
      "unidad": "Administración y Finanzas · Tesorería",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) Corporativo(a) de Administración y Finanzas",
      "supervisa_a": [
        "Coordinador(a) de Administración y Finanzas"
      ],
      "objetivo": "Dirigir la gestión del flujo de caja, la programación y ejecución de pagos, el financiamiento bancario, la administración cambiaria y la política de crédito a clientes en su ámbito de responsabilidad, asegurando la disponibilidad oportuna de fondos, la relación eficiente con la banca y el resguardo de la liquidez de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Gestión del flujo de caja y ejecución de pagos",
          "items": [
            "Asegurar la disponibilidad diaria de efectivo y la proyección actualizada del flujo de caja para cubrir obligaciones comerciales, fiscales, laborales y de proyectos.",
            "Priorizar, programar y autorizar en las plataformas bancarias los desembolsos aprobados conforme a la disponibilidad de caja y la matriz de firmas.",
            "Emitir y validar el reporte diario de disponibilidad bancaria y proyecciones de liquidez para la Dirección de Finanzas."
          ]
        },
        {
          "proceso": "Gestión de cuentas por pagar a proveedores",
          "items": [
            "Aprobar los pagos a proveedores nacionales e internacionales conforme a la matriz de aprobación por departamento y monto vigente.",
            "Asegurar que todo desembolso de proveedores y proyectos cuente con expediente completo, código asignado y cumplimiento del calendario de pagos."
          ]
        },
        {
          "proceso": "Gestión de compra de divisas y repatriación de fondos",
          "items": [
            "Ejecutar operaciones de compra de divisas en mesa de cambio con las entidades bancarias autorizadas y asegurar el registro contable del diferencial cambiario.",
            "Evaluar instrumentos de cobertura cambiaria cuando las condiciones del mercado lo ameriten para proteger el capital de trabajo.",
            "Asegurar la disponibilidad y transferencia ordenada de fondos hacia la casa matriz para sostener el ciclo de abastecimiento internacional."
          ]
        },
        {
          "proceso": "Gestión del financiamiento bancario y relación con entidades financieras",
          "items": [
            "Identificar necesidades de financiamiento del ciclo operativo y gestionar la renovación o contratación de líneas de crédito bancarias.",
            "Negociar tasas, plazos y condiciones con las entidades financieras dentro de los lineamientos de la Dirección de Finanzas, formalizando pagarés y contratos.",
            "Asegurar el registro en el ERP de cada línea de crédito y la programación puntual de sus amortizaciones e intereses."
          ]
        },
        {
          "proceso": "Evaluación y aprobación de crédito de clientes",
          "items": [
            "Aprobar las líneas de crédito propuestas a clientes dentro de su nivel de autoridad y escalar a la Dirección de Finanzas los montos o perfiles de mayor riesgo.",
            "Velar por el cumplimiento de los controles de riesgo crediticio y la salud de la cartera por cobrar."
          ]
        },
        {
          "proceso": "Conciliación de operaciones y saldos intercompañía",
          "items": [
            "Confirmar el cuadre periódico de los saldos intercompañía con cada filial y reportar el cierre conciliado a la Dirección de Finanzas."
          ]
        },
        {
          "proceso": "Administración de nómina y de las obligaciones laborales",
          "items": [
            "Asegurar la provisión oportuna de fondos y ejecutar el desembolso de la nómina aprobada, las liquidaciones laborales y las obligaciones tributarias dentro de los plazos legales."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Asegurar la segregación de funciones entre quien autoriza, ejecuta y concilia los movimientos bancarios y de caja.",
            "Mantener actualizadas las firmas autorizadas, accesos de banca en línea y condiciones de servicio con las entidades financieras."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Finanzas, Administración, Contaduría Pública o Economía, y posgrado (especialización o maestría) en Finanzas o Gerencia.",
        "experiencia": "De 10 a 15 años en tesorería, finanzas corporativas y gestión bancaria, incluyendo 5 años o más dirigiendo áreas de tesorería, caja o crédito en empresas comerciales o de distribución.",
        "habilidades": [
          "Gestión de flujo de caja, liquidez y planificación de tesorería",
          "Operaciones bancarias, financiamiento comercial, líneas de crédito y gestión cambiaria",
          "Evaluación de riesgo crediticio y control de cuentas por pagar y cobrar",
          "Normativa bancaria, cambiaria y tributaria aplicable",
          "Excel avanzado y modelado de flujo de caja",
          "Odoo (ERP), plataformas bancarias corporativas y Lark: intermedio",
          "Tableros de gestión (Power BI) y herramientas de IA: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo financiero e inversiones",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos responsables de un subproceso",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa de Administración y Finanzas",
          "Gerencia de Administración y Finanzas",
          "Coordinación de Administración y Finanzas (tesorería, cuentas por pagar y cobranzas)",
          "Gerencia de Recursos Humanos, Dirección de Compras y PMO"
        ],
        "externas": [
          "Entidades bancarias, mesas de cambio y plataformas de pago",
          "Proveedores nacionales e internacionales y clientes comerciales (crédito)",
          "Auditores externos y asesores financieros"
        ]
      },
      "marco_normativo": [
        "Normativa bancaria, cambiaria, tributaria y de prevención de legitimación de capitales vigente en cada país",
        "Políticas corporativas de tesorería, crédito, cobranzas y matriz de aprobación de pagos de Grupo Kenex",
        "Normas internas de control interno, segregación de funciones y confidencialidad"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta carga mental y presión por plazos diarios de caja, vencimientos bancarios y custodia de aprobaciones financieras; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, fatiga visual."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Gerente de tesorería» (código 4519). Se normaliza capitalización a «Gerente de Tesorería».",
        "En estructura-tobe-datos.js no figura una caja separada de Gerencia de Tesorería (solo Gerencia País de Administración y Finanzas), mientras que el catálogo V6 y el Macro 13 sí la contemplan. Validar si reporta directo a Dirección de Finanzas (6011) o a Gerencia de Administración y Finanzas (4511), y su alcance país vs. regional.",
        "El catálogo V6 no separa una Coordinación de Tesorería distinta de «Coordinador de Administración y Finanzas» (3511); validar qué posiciones le reportan directamente en la estructura final."
      ]
    },
    "gerente-administracion-y-finanzas": {
      "denominacion": "Gerente de Administración y Finanzas",
      "nombre_v6": "Gerente de Administración y Finanzas",
      "codigo": "4511",
      "escalon": "Gerente",
      "apellido": "País",
      "familias": [
        "Administración y Finanzas"
      ],
      "unidad": "Administración y Finanzas · gerencia país dentro de la Dirección de Finanzas",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) Corporativo(a) de Administración y Finanzas",
      "supervisa_a": [
        "Coordinador(a) de Administración y Finanzas",
        "Coordinador(a) de Importaciones"
      ],
      "objetivo": "Dirigir la operación contable, tributaria, administrativa y de control interno del país, asegurando el cierre oportuno y confiable de los estados financieros, el cumplimiento del marco fiscal local, el control de compras locales y presupuestos, y la entrega de información veraz para la gestión financiera de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Cierre contable y emisión de estados financieros",
          "items": [
            "Asegurar la ejecución oportuna del cierre contable mensual y anual de las entidades del país, verificando la depuración previa de las cuentas de balance.",
            "Revisar y aprobar asientos de mayor monto o impacto financiero y firmar los estados financieros locales para su consolidación regional.",
            "Definir y aprobar criterios locales de capitalización de activos fijos conforme a las políticas contables del grupo."
          ]
        },
        {
          "proceso": "Reportería contable a la dirección y a terceros",
          "items": [
            "Analizar las variaciones relevantes de ingresos, costos y gastos por centro de costo, tienda o canal frente al presupuesto y períodos anteriores.",
            "Asegurar la preparación y entrega oportuna de los paquetes de información financiera requeridos por la Dirección de Finanzas, entidades bancarias o entes externos."
          ]
        },
        {
          "proceso": "Atención de la auditoría externa y de la revisoría fiscal",
          "items": [
            "Dirigir la atención de auditorías externas y de la revisoría fiscal, elaborando junto con los auditores las notas a los estados financieros.",
            "Asegurar la conciliación entre los estados financieros auditados y las declaraciones fiscales anuales de cada entidad."
          ]
        },
        {
          "proceso": "Control interno contable y verificación de cumplimiento",
          "items": [
            "Definir el plan periódico de verificaciones de control interno contable, arqueos sorpresivos y tomas físicas de activos en sedes y tiendas.",
            "Emitir los memorandos de hallazgos con planes de acción asignados a los dueños de proceso y monitorear su cierre efectivo."
          ]
        },
        {
          "proceso": "Compra local de bienes y servicios por país",
          "items": [
            "Aprobar las compras locales de bienes y servicios dentro del umbral del país y asegurar que todo pago cuente con conformidad escrita del área solicitante.",
            "Responder por el control del gasto administrativo y operativo local, elevando al nivel corporativo los casos que superen los límites autorizados."
          ]
        },
        {
          "proceso": "Gestión presupuestaria y control del gasto",
          "items": [
            "Validar la clasificación mensual del gasto real por centro de costo y rubro y controlar la ejecución presupuestaria del país.",
            "Validar presupuestos de proyectos locales frente a la disponibilidad de fondos, asignar códigos de proyecto y reportar su consumo mensual a la PMO."
          ]
        },
        {
          "proceso": "Administración de nómina y de las obligaciones laborales",
          "items": [
            "Revisar y aprobar la prenómina periódica y validar el cálculo y registro contable de las liquidaciones laborales antes de su desembolso por Tesorería."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Asegurar la aplicación de la política contable corporativa en el país, identificando divergencias entre países para su homologación.",
            "Revisar condiciones comerciales y de pago en la homologación de proveedores y registrar recuperaciones o pérdidas derivadas de no conformidades.",
            "Dirigir, desarrollar y evaluar el desempeño de los coordinadores y del equipo administrativo-financiero del país."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Contaduría Pública, Administración o Finanzas, y posgrado (especialización o maestría) en Finanzas, Tributación o Gerencia.",
        "experiencia": "De 10 a 15 años en contabilidad general, administración financiera y cumplimiento tributario, incluyendo 5 años o más dirigiendo áreas administrativas y contables en empresas comerciales o de retail.",
        "habilidades": [
          "Contabilidad general, estados financieros y Normas Internacionales de Información Financiera (NIIF)",
          "Normativa tributaria, fiscal y mercantil del país de operación",
          "Control interno, auditoría externa y gestión presupuestaria por centro de costo",
          "Cuentas por pagar, cuentas por cobrar, activos fijos y conciliaciones intercompañía",
          "Excel avanzado",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI) y herramientas de IA: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo financiero e inversiones",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos responsables de un subproceso",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa de Administración y Finanzas",
          "Gerencia de Tesorería",
          "Coordinación de Administración y Finanzas y Coordinación de Importaciones",
          "Gerencias país de Recursos Humanos, Operaciones y Logística, Retail, E-commerce y PMO",
          "Comité de Finanzas y Riesgos y Comité de Calidad y Mejora Continua (ampliados)"
        ],
        "externas": [
          "Firmas de auditoría externa, revisoría fiscal y asesores tributarios",
          "Autoridades tributarias y municipales del país",
          "Proveedores locales de bienes y servicios y entidades bancarias"
        ]
      },
      "marco_normativo": [
        "Normas Internacionales de Información Financiera (NIIF) y políticas contables corporativas de Grupo Kenex",
        "Normativa tributaria, fiscal, mercantil y laboral vigente en el país de operación",
        "Políticas internas de compras locales, control interno contable y matriz de aprobación"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta carga mental por cierres contables, calendario fiscal, auditorías y plazos estrictos; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, fatiga visual."
      },
      "notas": [
        "Corresponde al código V6 4511 («Gerente de Administración y Finanzas») y a la gerencia país de Administración y Finanzas en estructura-tobe-datos.js.",
        "En el manual To-Be (Macros 6, 12 y 13) aparece como «Gerente de Contabilidad / Administración». En países sin Gerencia de Tesorería dedicada, asume también la supervisión operativa de caja y pagos."
      ]
    },
    "coordinador-importaciones": {
      "denominacion": "Coordinador(a) de Importaciones",
      "nombre_v6": "Coordinador de Importaciones",
      "codigo": "3512",
      "escalon": "Coordinador(a) I",
      "apellido": "País",
      "familias": [
        "Administración y Finanzas"
      ],
      "unidad": "Administración y Finanzas · Tráfico e Importaciones",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Administración y Finanzas",
      "supervisa_a": [],
      "objetivo": "Coordinar el seguimiento documental, aduanal y regulatorio de los embarques de mercancía importada desde el origen hasta su liberación y entrega al almacén, asegurando la exactitud de los expedientes, la obtención oportuna de permisos y el envío anticipado de información de arribo y fletes para evitar retrasos, sobrecostos y bloqueos aduanales.",
      "responsabilidades": [
        {
          "proceso": "Tráfico e importaciones",
          "items": [
            "Registrar y mantener actualizado el seguimiento de cada embarque desde la colocación de la orden de compra, con proveedor, detalle línea a línea, modo de envío y fecha estimada de llegada.",
            "Verificar la consistencia documental entre conocimiento de embarque, factura comercial, lista de empaque y orden de compra antes de remitir el expediente al agente aduanal.",
            "Determinar los permisos sectoriales o certificaciones previas exigidos en destino y coordinar su tramitación oportuna ante los entes correspondientes.",
            "Entregar al agente aduanal el expediente completo con códigos arancelarios, cantidades y valores, y coordinar con Tesorería el pago puntual de impuestos y tasas aduanales.",
            "Confirmar la liberación aduanal de la carga y coordinar con los operadores logísticos su traslado oportuno hacia el almacén de destino."
          ]
        },
        {
          "proceso": "Recepción de mercancía importada y costeo en destino",
          "items": [
            "Emitir al almacén el aviso anticipado de embarque con el contenido esperado línea a línea, la documentación de soporte y la cotización de flete negociada para preparar la recepción.",
            "Entregar a Contabilidad y a Operaciones los soportes completos de fletes, seguros y gastos de nacionalización para soportar el costeo definitivo en destino."
          ]
        },
        {
          "proceso": "Transferencias entre tiendas dentro del país",
          "items": [
            "Gestionar los permisos y trámites aduanales internos requeridos cuando los traslados de mercancía atraviesan zonas con régimen aduanero especial antes de autorizar su movimiento."
          ]
        },
        {
          "proceso": "Gestión de cuentas por pagar a proveedores",
          "items": [
            "Verificar y canalizar a Cuentas por Pagar las facturas de navieras, agentes de carga, agentes aduanales y proveedores internacionales vinculadas a cada embarque para su registro y correcta imputación al costo de inventario."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Monitorear los tiempos de tránsito, estadías, demoras portuarias y desempeño de agentes aduanales y operadores de carga, escalando incidencias antes de que generen sobrecostos.",
            "Mantener actualizado el archivo físico y digital de expedientes de importación y permisología vigente para atender auditorías o fiscalizaciones aduanales."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Comercio Exterior, Administración, Logística Internacional, Aduanas o carrera afín.",
        "experiencia": "De 5 a 7 años en gestión de tráfico internacional, importaciones, trámites aduanales y coordinación de agentes de carga en empresas importadoras o de distribución.",
        "habilidades": [
          "Comercio exterior, Incoterms, clasificación arancelaria y normativa aduanal local",
          "Gestión documental de embarques marítimos y aéreos (BL, AWB, facturas comerciales, certificados)",
          "Costeo de importaciones (landed cost) y control de gastos logísticos",
          "Excel avanzado",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI) y herramientas de IA: intermedio",
          "Inglés: intermedio (lectura y comunicación con proveedores y operadores internacionales)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Administración y Finanzas y Gerencia de Tesorería",
          "Coordinación de Administración y Finanzas (contabilidad y cuentas por pagar)",
          "Dirección de Compras y Gerencia de Operaciones y Logística (bodega e inventario)",
          "Coordinación de Logística y Bodega del país"
        ],
        "externas": [
          "Agentes aduanales y corredores de aduana",
          "Navieras, aerolíneas, operadores de carga (freight forwarders) y transportistas",
          "Entes aduanales y organismos reguladores de permisos de importación"
        ]
      },
      "marco_normativo": [
        "Normativa aduanera, arancelaria y de comercio exterior vigente en el país de operación y regímenes especiales aplicables",
        "Regulaciones sectoriales de permisología y certificación técnica para productos electrónicos",
        "Políticas internas de importaciones, compras internacionales y control documental de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel; exposición eventual en visitas a puertos o almacenes aduanales.",
        "Psicosociales": "Carga mental por plazos críticos de liberación aduanal, riesgo de demoras portuarias y coordinación simultánea con múltiples actores externos; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, fatiga visual."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Coordinador de Importaciones» (código 3512). En el manual To-Be (7.1, 7.6 y 9.4) aparece como «Líder de Administración / Importaciones».",
        "El catálogo V6 ubica este cargo en la familia «Administración y Finanzas», mientras que en estructura-tobe-datos.js las operaciones de abastecimiento y logística pertenecen a Compras y Cadena de Suministro. Validar con el equipo su dependencia orgánica definitiva.",
        "No registra reportes directos en el catálogo V6 de Finanzas («Personas: Ninguna»); validar si supervisará auxiliares de tráfico o si operará como coordinador técnico/funcional del proceso."
      ]
    },
    "coordinador-administracion-y-finanzas": {
      "denominacion": "Coordinador(a) de Administración y Finanzas",
      "nombre_v6": "Coordinador de Administración y Finanzas",
      "codigo": "3511",
      "escalon": "Coordinador(a) I",
      "apellido": "País",
      "familias": [
        "Administración y Finanzas"
      ],
      "unidad": "Administración y Finanzas · coordinación país",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Administración y Finanzas",
      "supervisa_a": [
        "Analista de Administración y Finanzas II",
        "Analista de Administración y Finanzas",
        "Asistente de Administración y Finanzas"
      ],
      "objetivo": "Coordinar y supervisar la operación diaria de contabilidad, cuentas por pagar, cuentas por cobrar, cobranza y soporte administrativo-financiero del país, asegurando el registro oportuno y exacto de las transacciones, la conciliación de bancos y cartera, y la preparación completa de los cierres mensuales y expedientes de pago.",
      "responsabilidades": [
        {
          "proceso": "Registro contable de operaciones y control de la imputación",
          "items": [
            "Validar la correcta imputación contable de los registros originados en otras áreas del negocio y coordinar con Sistemas la corrección de errores de parametrización.",
            "Supervisar el registro diario de operaciones contables y la depuración oportuna de cuentas transitorias y auxiliares de balance.",
            "Ordenar los ajustes o reprocesos necesarios a las áreas responsables cuando se detectan errores de origen en las transacciones."
          ]
        },
        {
          "proceso": "Conciliación bancaria y de plataformas de recaudo",
          "items": [
            "Investigar con tiendas y áreas comerciales las partidas bancarias no identificadas al cierre diario, evitando validaciones sin soporte.",
            "Verificar y emitir los informes de conciliación bancaria y de pasarelas de pago con saldo cuadrado y partidas en tránsito documentadas para la Gerencia."
          ]
        },
        {
          "proceso": "Cierre contable y emisión de estados financieros",
          "items": [
            "Verificar el cierre completo de los subprocesos previos (ingresos, conciliaciones, cuentas de balance, activos fijos e impuestos) según el calendario mensual.",
            "Coordinar la entrega oportuna de los balances de comprobación, cuadros de soporte e instrucciones de trabajo actualizadas del área."
          ]
        },
        {
          "proceso": "Gestión de cuentas por pagar a proveedores",
          "items": [
            "Verificar el neto a pagar de las facturas procesadas (monto, retenciones y conciliación a tres vías) y consolidar los expedientes de pago antes del corte de caja.",
            "Coordinar con Tesorería la programación de desembolsos y asegurar el cierre oportuno de las cuentas por pagar y pagos de impuestos aduanales."
          ]
        },
        {
          "proceso": "Evaluación y aprobación de crédito de clientes",
          "items": [
            "Coordinar la debida diligencia y el análisis de riesgo crediticio de clientes nuevos o renovaciones, proponiendo límites de monto y plazo a la Gerencia de Tesorería.",
            "Confirmar el ingreso efectivo de pagos de contado antes de liberar pedidos para facturación."
          ]
        },
        {
          "proceso": "Gestión de cuentas por cobrar y cobranza",
          "items": [
            "Supervisar el seguimiento de la cartera por antigüedad y vendedor, compartiendo reportes periódicos con el equipo comercial y escalando saldos vencidos.",
            "Emitir el informe periódico de morosidad y someter a evaluación gerencial los saldos con indicios de incobrabilidad.",
            "Validar el estado de cuenta intercompañía del país y asegurar la correcta aplicación de pagos a facturas en coordinación con la casa matriz."
          ]
        },
        {
          "proceso": "Control interno contable y verificación de cumplimiento",
          "items": [
            "Ejecutar las verificaciones programadas o sorpresivas definidas en el plan de control interno (arqueos de efectivo, custodia de valores y tomas físicas), asegurando independencia respecto al área revisada."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Planificar la carga de trabajo, supervisar, formar y evaluar el desempeño de los analistas y asistentes a su cargo.",
            "Aportar insumos de cartera y flujo de caja proyectado para la reportería financiera periódica."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Contaduría Pública, Administración, Finanzas o Economía.",
        "experiencia": "De 5 a 7 años en contabilidad, cuentas por pagar, cobranzas o tesorería, incluyendo 1 a 2 años conduciendo equipos administrativos o contables.",
        "habilidades": [
          "Contabilidad general, NIIF, conciliaciones bancarias y cierres contables",
          "Administración de cuentas por pagar, cuentas por cobrar, crédito y cobranza",
          "Normativa tributaria, retenciones e impuestos locales",
          "Control interno y segregación de funciones",
          "Excel avanzado",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI) y herramientas de IA: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un equipo responsable de una función",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Administración y Finanzas y Gerencia de Tesorería",
          "Analistas y Asistentes de Administración y Finanzas",
          "Equipos de Ventas Mayor, Retail, E-commerce, Bodega y Despacho",
          "Coordinación de Importaciones y Coordinación de Sistemas"
        ],
        "externas": [
          "Proveedores nacionales e internacionales (cuentas por pagar)",
          "Clientes comerciales (crédito, facturación y cobranza)",
          "Auditores externos, revisores fiscales y ejecutivos bancarios"
        ]
      },
      "marco_normativo": [
        "Normas Internacionales de Información Financiera (NIIF) y políticas contables de Grupo Kenex",
        "Normativa tributaria, de facturación fiscal y de retenciones vigente en el país",
        "Políticas internas de crédito, cobranzas, cuentas por pagar y control interno contable"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Carga mental por cierres mensuales, cortes de caja, obligaciones fiscales y seguimiento de morosidad; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, fatiga visual."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Coordinador de Administración y Finanzas» (código 3511). En el manual To-Be agrupa las responsabilidades operativas de «Coordinador(a) Contable» (Macro 12) y «Coordinador(a) de Tesorería / Cobranzas» (Macro 13).",
        "En países u operaciones donde exista una Gerencia de Tesorería (4519) dedicada, el coordinador enfocado en tesorería y cobranzas reportará a 4519 y el enfocado en contabilidad reportará a 4511."
      ]
    },
    "analista-administracion-y-finanzas-ii": {
      "denominacion": "Analista de Administración y Finanzas II",
      "nombre_v6": "Analista de Administración y Finanzas II",
      "codigo": "2510",
      "escalon": "Analista II",
      "apellido": null,
      "familias": [
        "Administración y Finanzas"
      ],
      "unidad": "Administración y Finanzas · operación país",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Coordinador(a) de Administración y Finanzas",
      "supervisa_a": [],
      "objetivo": "Ejecutar con autonomía los análisis contables, conciliaciones complejas, declaraciones tributarias, controles de activos fijos y preparación de cierres y auditorías del país, asegurando la exactitud técnica de los saldos y el cumplimiento oportuno de las obligaciones fiscales y contables de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Registro contable de operaciones y control de la imputación",
          "items": [
            "Analizar el origen de operaciones contables complejas y registrar asientos de diario, provisiones, reclasificaciones y ajustes cambiarios con sus soportes completos.",
            "Verificar la consistencia entre los registros provenientes de ventas, nómina, cuentas por pagar e importaciones y las cuentas del mayor general."
          ]
        },
        {
          "proceso": "Conciliación bancaria y de plataformas de recaudo",
          "items": [
            "Conciliar las cuentas bancarias y plataformas de mayor complejidad —pasarelas de pago y marketplaces— cruzando transacción por transacción contra los reportes de cada plataforma.",
            "Identificar partidas abiertas, cargos bancarios o diferencias de recaudo y documentar su causa para el informe de conciliación."
          ]
        },
        {
          "proceso": "Análisis y depuración de cuentas de balance",
          "items": [
            "Revisar semanalmente las cuentas transitorias y mensualmente los auxiliares de cuentas por cobrar, cuentas por pagar y anticipos contra el mayor general.",
            "Investigar el origen de saldos sin explicación o históricos y proponer a la Coordinación los ajustes o reprocesos correspondientes."
          ]
        },
        {
          "proceso": "Gestión tributaria y cumplimiento de obligaciones fiscales",
          "items": [
            "Extraer y conciliar los libros fiscales de ventas y compras del período contra los registros del ERP, documentando diferencias de fecha o régimen.",
            "Preparar y cargar las declaraciones tributarias nacionales y municipales dentro del calendario fiscal y remitir a Tesorería los montos y fechas límite de pago."
          ]
        },
        {
          "proceso": "Gestión de activos fijos y depreciación",
          "items": [
            "Registrar altas, depreciaciones periódicas y bajas de activos fijos por categoría conforme a los criterios de capitalización aprobados.",
            "Mantener actualizado y conciliado el cuadro maestro de activos fijos para cierres, auditoría anual y declaración de renta."
          ]
        },
        {
          "proceso": "Cierre contable y emisión de estados financieros",
          "items": [
            "Registrar ajustes y provisiones de cierre, cuadrar auxiliares contra el mayor y consolidar reportes contables por centro de costo, tienda o entidad."
          ]
        },
        {
          "proceso": "Atención de la auditoría externa y de la revisoría fiscal",
          "items": [
            "Preparar balances de comprobación, recopilar muestras y soportes de las áreas involucradas y responder observaciones técnicas de auditores o revisores fiscales."
          ]
        },
        {
          "proceso": "Control interno contable y verificación de cumplimiento",
          "items": [
            "Verificar la segregación de funciones en procesos críticos y documentar hallazgos con análisis de causa raíz durante las revisiones internas."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Orientar técnicamente a los Analistas I y Asistentes del área en la resolución de casos contables o fiscales del día a día, sin supervisión formal."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Contaduría Pública, Administración, Finanzas o Economía.",
        "experiencia": "De 2 a 4 años en contabilidad general, impuestos, conciliaciones complejas y cierres contables en empresas comerciales o de distribución.",
        "habilidades": [
          "Contabilidad general, NIIF, conciliaciones de balance y cierres mensuales",
          "Liquidación y declaración de impuestos nacionales y municipales",
          "Gestión de activos fijos, depreciación y preparación de soportes de auditoría",
          "Excel avanzado (tablas dinámicas, cruces y conciliaciones masivas)",
          "Odoo (ERP): intermedio",
          "Lark y tableros de gestión (Power BI): básico",
          "Herramientas de IA aplicadas a análisis y cruces contables: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Coordinación y Gerencia de Administración y Finanzas",
          "Analistas y Asistentes de Administración y Finanzas",
          "Equipos de Tiendas, E-commerce, Tesorería, Talento Humano y Sistemas"
        ],
        "externas": [
          "Firmas de auditoría externa y revisoría fiscal",
          "Plataformas de autoridades tributarias y proveedores de pasarelas de pago"
        ]
      },
      "marco_normativo": [
        "Normas Internacionales de Información Financiera (NIIF) y políticas contables de Grupo Kenex",
        "Normativa tributaria nacional y municipal vigente en el país de operación",
        "Lineamientos internos de control interno y resguardo de soportes contables"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Carga mental por fechas límite fiscales, cierres mensuales y requerimientos de auditoría; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, fatiga visual."
      },
      "notas": [
        "Corresponde al código V6 2510 («Analista de Administración y Finanzas II»). En el manual To-Be cubre principalmente el rol de «Analista Contable Senior / Contador(a)» (Macro 12).",
        "Se diferencia del Analista I (2010) por su autonomía en conciliaciones complejas, declaraciones tributarias, cierre contable, activos fijos y atención de auditoría."
      ]
    },
    "analista-administracion-y-finanzas": {
      "denominacion": "Analista de Administración y Finanzas",
      "nombre_v6": "Analista de Administración y Finanzas",
      "codigo": "2010",
      "escalon": "Analista I",
      "apellido": null,
      "familias": [
        "Administración y Finanzas"
      ],
      "unidad": "Administración y Finanzas · operación país",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Coordinador(a) de Administración y Finanzas",
      "supervisa_a": [],
      "objetivo": "Ejecutar los procesos operativos de facturación fiscal, registro y aplicación de cobranzas, conciliaciones rutinarias y análisis administrativos de cuentas bajo lineamientos establecidos, asegurando la exactitud de los comprobantes y saldos diarios que alimentan la contabilidad y la tesorería del país.",
      "responsabilidades": [
        {
          "proceso": "Facturación fiscal y emisión de documentos accesorios",
          "items": [
            "Comprobar antes de facturar que cada pedido cuente con pago confirmado o condición de crédito aprobada y preparación logística concluida.",
            "Emitir y transmitir oportunamente las facturas fiscales por el medio autorizado del país y enviar el comprobante al cliente.",
            "Emitir notas de crédito y débito debidamente aprobadas por devoluciones, descuentos o ajustes cambiarios, notificando a bodega ante discrepancias."
          ]
        },
        {
          "proceso": "Gestión de cuentas por cobrar y cobranza",
          "items": [
            "Cotejar los comprobantes de pago enviados por los clientes contra los movimientos bancarios reales antes de registrarlos en el ERP.",
            "Registrar los cobros y conciliarlos contra las facturas abiertas de cada cliente aplicando la tasa vigente cuando corresponda.",
            "Procesar notas de crédito o débito en cartera y mantener actualizado el estatus de cuentas por cobrar por cliente."
          ]
        },
        {
          "proceso": "Evaluación y aprobación de crédito de clientes",
          "items": [
            "Crear y actualizar en el ERP la ficha de clientes aprobados con su límite de crédito y condiciones comerciales, verificando los bloqueos automáticos por saldo vencido."
          ]
        },
        {
          "proceso": "Conciliación bancaria y de plataformas de recaudo",
          "items": [
            "Cargar extractos bancarios periódicos en el ERP y cruzar los movimientos rutinarios contra cierres de caja, facturas de clientes y pagos a proveedores.",
            "Reportar a la Coordinación o al Analista II las partidas no identificadas o diferencias que excedan las reglas establecidas."
          ]
        },
        {
          "proceso": "Validación de ingresos y control del cierre de caja de punto de venta",
          "items": [
            "Analizar los reportes diarios de venta y cierres fiscales de tiendas frente a los medios de pago registrados, escalando inconsistencias que requieran ajuste."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título de técnico superior universitario o título universitario en Contaduría Pública, Administración, Finanzas o carrera afín.",
        "experiencia": "De 0 a 2 años en facturación, cuentas por cobrar, contabilidad operativa o administración financiera.",
        "habilidades": [
          "Facturación fiscal, notas de crédito/débito y control de cartera",
          "Conciliaciones bancarias y registro contable operativo",
          "Nociones de normativa tributaria y retenciones locales",
          "Excel avanzado (fórmulas, tablas dinámicas y cruces básicos)",
          "Odoo (ERP) y sistemas de facturación fiscal: intermedio",
          "Lark y tableros de gestión (Power BI): básico",
          "Herramientas de IA para apoyo operativo y verificación de datos: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Coordinación de Administración y Finanzas y Analista de Administración y Finanzas II",
          "Asistente de Administración y Finanzas",
          "Equipos comerciales (Mayor, Retail, E-commerce) y Bodega / Despacho"
        ],
        "externas": [
          "Clientes comerciales (facturación y confirmación de pagos)",
          "Proveedores de facturación electrónica (PAC) y entidades bancarias (consulta)"
        ]
      },
      "marco_normativo": [
        "Normativa de facturación fiscal y comprobantes tributarios vigente en el país",
        "Políticas contables, comerciales y de crédito de Grupo Kenex",
        "Procedimientos internos de cuentas por cobrar, facturación y confidencialidad"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Carga mental por volumen diario de facturación, cierres diarios y atención de consultas internas; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, fatiga visual."
      },
      "notas": [
        "Corresponde al código V6 2010 («Analista de Administración y Finanzas», escalón Analista I). Integra los roles de «Analista de Facturación» (12.5, 7.4) y «Analista de Cuentas por Cobrar» (13.5, 13.6) del manual To-Be.",
        "Se distingue del Analista II (2510) porque trabaja sobre métodos establecidos con revisión de la Coordinación, sin asumir cierres complejos ni declaraciones fiscales."
      ]
    },
    "asistente-administracion-y-finanzas": {
      "denominacion": "Asistente de Administración y Finanzas",
      "nombre_v6": "Asistente de Administración y finanzas",
      "codigo": "1012",
      "escalon": "Apoyo / Asistencial",
      "apellido": null,
      "familias": [
        "Administración y Finanzas"
      ],
      "unidad": "Administración y Finanzas · apoyo operativo país",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Coordinador(a) de Administración y Finanzas",
      "supervisa_a": [],
      "objetivo": "Ejecutar las tareas de recepción, registro, cotejo documental, archivo y seguimiento administrativo de facturas de proveedores, cierres de caja de tiendas y compras locales conforme a los procedimientos definidos, asegurando que los expedientes y registros base queden completos y oportunos para el área financiera.",
      "responsabilidades": [
        {
          "proceso": "Gestión de cuentas por pagar a proveedores",
          "items": [
            "Recibir facturas de proveedores nacionales y de importación y verificar que el proveedor cuente con ficha activa, condición fiscal y datos bancarios completos en el ERP.",
            "Registrar las facturas en el ERP, aplicar la retención estándar definida y cotejar cada documento contra la orden de compra y la constancia de recepción.",
            "Registrar los comprobantes de pago una vez ejecutados por Tesorería, adjuntar los soportes de costos asociados y archivar cada expediente para auditoría."
          ]
        },
        {
          "proceso": "Validación de ingresos y control del cierre de caja de punto de venta",
          "items": [
            "Descargar los reportes diarios de ventas del punto de venta y cotejarlos contra los arqueos físicos, reportes fiscales y soportes por medio de pago.",
            "Documentar diferencias operativas detectadas —como redondeos, desfases de fecha o comprobantes faltantes— y escalarlas al Analista o a la Coordinación sin decidir ajustes.",
            "Recibir y registrar el efectivo y los documentos remitidos por valija desde las tiendas según la periodicidad y protocolo de custodia establecidos."
          ]
        },
        {
          "proceso": "Compra local de bienes y servicios por país",
          "items": [
            "Canalizar las solicitudes locales de insumos o servicios, solicitar cotizaciones a proveedores activos y preparar el expediente para aprobación gerencial.",
            "Emitir y registrar en el sistema las órdenes de compra locales una vez aprobadas y recabar la conformidad escrita del área solicitante antes de pasarlas a pago."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Mantener ordenado y actualizado el archivo físico y digital de comprobantes fiscales, retenciones, expedientes de proveedores y cierres de tienda.",
            "Apoyar la gestión de caja chica, trámites administrativos bancarios o fiscales rutinarios y la logística documental requerida por el equipo financiero."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Bachillerato completo y formación técnica corta o estudios en curso en Contabilidad, Administración o área afín.",
        "experiencia": "De 0 a 2 años en apoyo administrativo, recepción de facturas, archivo contable o control documental.",
        "habilidades": [
          "Registro básico de facturas, comprobantes fiscales y archivos documentales",
          "Cotejo de reportes de caja, órdenes de compra y soportes de pago",
          "Excel básico",
          "Odoo (ERP) y Lark: básico",
          "Herramientas de IA de apoyo administrativo: básico"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Auxiliares",
        "Personas": "Ninguna",
        "Atención a clientes": "Simple entrega",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Coordinación y Analistas de Administración y Finanzas",
          "Gerentes de Tienda (cierre de caja y remisión de soportes)",
          "Áreas solicitantes de compras locales y Servicios Generales"
        ],
        "externas": [
          "Proveedores locales (recepción de facturas y solicitud de cotizaciones)",
          "Mensajeros o empresas de traslado de valija y bancos (trámites operativos)"
        ]
      },
      "marco_normativo": [
        "Requisitos formales de facturación y retenciones vigentes en el país",
        "Procedimientos internos de recepción de documentos, caja chica, archivo y compras locales de Grupo Kenex",
        "Normas internas de confidencialidad y custodia de soportes financieros"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Carga por volumen de comprobantes y cumplimiento de cortes semanales de recepción y caja; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, fatiga visual y manipulación ocasional de cajas de archivo."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Asistente de Administración y finanzas» (código 1012). Se normaliza capitalización a «Asistente de Administración y Finanzas».",
        "Escalón «Apoyo / Asistencial» (perfil sobre información) conforme a la estructura patrón vigente. Reúne las tareas operativas de «Auxiliar Contable» (12.2), «Asistente de Tesorería / Cobranzas» (13.1, 13.2) y el apoyo a «Compra local de bienes y servicios por país» (6.5)."
      ]
    },
    "director-desarrollo-corporativo": {
      "denominacion": "Director(a) Corporativo(a) de Desarrollo Corporativo",
      "nombre_v6": "Director de Desarrollo Corporativo",
      "codigo": "6010",
      "escalon": "Director(a)",
      "apellido": "Corporativo",
      "familias": [
        "Talento Humano"
      ],
      "unidad": "Dirección de Desarrollo Corporativo",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Presidente(a) · CEO",
      "supervisa_a": [
        "Gerente de Recursos Humanos",
        "Coordinador(a) Corporativo(a) de Formación"
      ],
      "objetivo": "Dirigir la estrategia integral de talento humano, estructura organizativa, formación corporativa, cultura y gestión del cambio de Grupo Kenex en todos los países donde opera, asegurando que la organización cuente con el talento, las capacidades y la adopción de procesos necesarios para sostener su crecimiento y transformación.",
      "responsabilidades": [
        {
          "proceso": "Administración de la estructura de cargos y descripciones de puesto",
          "items": [
            "Definir y custodiar los lineamientos corporativos de estructura organizativa, estructura patrón de cargos y reclasificación de puestos en todo el grupo.",
            "Aprobar la creación de nuevas posiciones en los países y elevar a la Presidencia los cambios que modifiquen la arquitectura corporativa.",
            "Velar por la coherencia entre la estructura organizativa, los manuales de proceso y las descripciones de cargo vigentes."
          ]
        },
        {
          "proceso": "Gestión del desempeño",
          "items": [
            "Definir el modelo corporativo de gestión del desempeño y revisar los resultados de las posiciones gerenciales y clave junto con las gerencias de Recursos Humanos.",
            "Decidir, en conjunto con la Presidencia y las direcciones involucradas, promociones, movimientos internos y planes de desarrollo para el talento clave.",
            "Conducir anualmente con la Presidencia la revisión de sucesión y continuidad de las posiciones críticas del grupo."
          ]
        },
        {
          "proceso": "Atracción, selección y contratación",
          "items": [
            "Aprobar las solicitudes de posiciones nuevas y conducir la etapa final de evaluación de candidatos para posiciones gerenciales y clave junto con la Presidencia.",
            "Establecer criterios corporativos de atracción, selección y propuesta de valor al talento para todos los países y negocios del grupo."
          ]
        },
        {
          "proceso": "Formación y desarrollo",
          "items": [
            "Dirigir la estrategia corporativa de aprendizaje y desarrollo de competencias a través de la universidad corporativa y las escuelas de formación del grupo.",
            "Aprobar el plan anual y el presupuesto corporativo de formación en alineación con las brechas de desempeño y la hoja de ruta estratégica."
          ]
        },
        {
          "proceso": "Gestión del cambio y habilitación del estándar en la operación",
          "items": [
            "Liderar la estrategia de gestión del cambio organizacional y asegurar la implantación efectiva de los manuales de proceso y nuevos modelos de trabajo en todos los países.",
            "Alinear con las direcciones de negocio, la PMO y Formación los planes de habilitación, acompañamiento y adopción de estándares operativos."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Liderar y convocar el Comité de Calidad y Mejora Continua y el Comité de Cultura Organizacional, e integrar el Comité Directivo.",
            "Asegurar la gobernanza cultural y el cumplimiento de políticas corporativas de talento en todos los países y nuevos negocios del grupo.",
            "Conducir el desarrollo y la evaluación de las gerencias país de Recursos Humanos y la Coordinación Corporativa de Formación."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Relaciones Industriales, Psicología Organizacional, Administración o carrera afín, y maestría en Gestión del Talento, Desarrollo Organizacional o Administración de Empresas (MBA).",
        "experiencia": "Más de 15 años en gestión del talento humano, desarrollo organizacional y transformación cultural, incluyendo 5 años o más en dirección de áreas de talento en empresas multipaís o de retail y distribución.",
        "habilidades": [
          "Diseño organizacional, estructura de cargos, valoración de puestos y gestión del cambio",
          "Estrategia de talento, gestión del desempeño, sucesión, cultura y universidad corporativa",
          "Compensación, beneficios y marcos laborales comparados en operaciones multipaís",
          "Gestión por procesos y mejora continua organizacional",
          "Excel, Lark y tableros de gestión (Power BI): intermedio",
          "Odoo (ERP): básico (consulta)",
          "Herramientas de IA aplicadas a gestión del talento y análisis organizacional: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Excepcional",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Presidencia y Junta Directiva",
          "Comité Directivo, Comité de Calidad y Mejora Continua y Comité de Cultura Organizacional",
          "Direcciones Corporativas (Finanzas, Comercial, Compras, Cadena de Suministro, Innovación y Diseño y Marca)",
          "Gerencias de Recursos Humanos de cada país y Coordinación Corporativa de Formación",
          "Gerencia de Proyectos (PMO) y Coordinación de Relaciones Corporativas"
        ],
        "externas": [
          "Consultoras de desarrollo organizacional, compensación y reclutamiento ejecutivo",
          "Instituciones académicas y proveedores estratégicos de formación",
          "Asesores laborales y legales externos (en temas corporativos)"
        ]
      },
      "marco_normativo": [
        "Legislación laboral, de seguridad social y de seguridad y salud ocupacional vigente en los países donde opera el grupo",
        "Código de cultura, reglamento interno y políticas corporativas de talento humano de Grupo Kenex",
        "Normativa de protección de datos personales y confidencialidad de expedientes de personal"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por clima organizacional, decisiones de talento clave y procesos de transformación; carga mental elevada, jornadas extendidas y viajes entre países.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantalla y traslados largos."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Director de Desarrollo Corporativo» (código 6010). En estructura-tobe-datos.js figura como dirección provisionalmente denominada «Desarrollo Corporativo».",
        "En estructura-tobe-datos.js la Coordinación Corporativa de Formación · Universidad Corporativa reporta a esta dirección, pero no figura como código independiente en el catálogo V6; validar su inclusión o asignación dentro de 3515."
      ]
    },
    "gerente-recursos-humanos": {
      "denominacion": "Gerente de Recursos Humanos",
      "nombre_v6": "Gerente de recursos humanos",
      "codigo": "4515",
      "escalon": "Gerente",
      "apellido": "País",
      "familias": [
        "Talento Humano"
      ],
      "unidad": "Recursos Humanos · gerencia país dentro de la Dirección de Desarrollo Corporativo",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) Corporativo(a) de Desarrollo Corporativo",
      "supervisa_a": [
        "Coordinador(a) de Recursos Humanos"
      ],
      "objetivo": "Dirigir los procesos de gestión del talento humano y relaciones laborales en el país —atracción, incorporación, compensación, desempeño, clima, bienestar, cumplimiento laboral y desvinculaciones—, asegurando la disponibilidad del personal idóneo, el cumplimiento estricto de la normativa laboral local y el fortalecimiento de la cultura organizacional.",
      "responsabilidades": [
        {
          "proceso": "Atracción, selección y contratación",
          "items": [
            "Asegurar la cobertura oportuna de vacantes del país validando requisiciones y perfiles de cargo junto con los líderes de área.",
            "Participar en las entrevistas finales de encaje cultural, presentar ofertas laborales formales y escalar a Desarrollo Corporativo las posiciones gerenciales o clave.",
            "Supervisar el cumplimiento de los estándares de contratación y la relación con firmas externas de reclutamiento en búsquedas especializadas."
          ]
        },
        {
          "proceso": "Inducción e incorporación del colaborador",
          "items": [
            "Asegurar la incorporación cultural y normativa de los nuevos colaboradores y decidir, con base en la evaluación del período de prueba y el criterio del líder, su continuidad definitiva."
          ]
        },
        {
          "proceso": "Gestión de compensación y beneficios",
          "items": [
            "Revisar periódicamente la equidad interna de las remuneraciones del país frente a las bandas aprobadas y elevar a Finanzas y Desarrollo Corporativo las propuestas de ajuste sustentadas.",
            "Evaluar alternativas y proveedores de beneficios corporativos y presentar recomendaciones para optimizar el paquete de bienestar dentro del presupuesto."
          ]
        },
        {
          "proceso": "Administración de la estructura de cargos y descripciones de puesto",
          "items": [
            "Revisar las solicitudes de creación o modificación de cargos contra el organigrama local, elevando las posiciones nuevas a Desarrollo Corporativo.",
            "Realizar la revisión anual del organigrama del país y detectar brechas entre las funciones reales y las descripciones de cargo vigentes para su actualización."
          ]
        },
        {
          "proceso": "Gestión del desempeño",
          "items": [
            "Dirigir la ejecución anual del ciclo de evaluación del desempeño en el país, entregando los instrumentos y asegurando su cumplimiento por todas las gerencias.",
            "Consolidar los resultados del ciclo, presentar los de posiciones clave a Desarrollo Corporativo y trasladar a Formación las brechas de competencias identificadas."
          ]
        },
        {
          "proceso": "Clima organizacional y bienestar",
          "items": [
            "Elaborar el cronograma anual de bienestar y la medición de clima organizacional del país dentro del presupuesto asignado.",
            "Analizar los resultados de clima por departamento, acordar planes de acción con cada gerente de área y verificar su cumplimiento."
          ]
        },
        {
          "proceso": "Desvinculación y liquidación",
          "items": [
            "Conducir las conversaciones y negociaciones de salidas involuntarias o por mutuo acuerdo junto con la asesoría laboral externa, resguardando el cumplimiento legal y evitando contingencias.",
            "Asegurar el cierre ordenado de desvinculaciones, bajas de seguridad social y archivo normativo de expedientes."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Supervisar el cumplimiento oportuno de nómina, obligaciones parafiscales y atención de inspecciones de entes laborales en el país.",
            "Actualizar la referencia a manuales de proceso vigentes en el material de inducción cuando se publiquen cambios relevantes.",
            "Dirigir, desarrollar y evaluar el desempeño del equipo local de Recursos Humanos."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Relaciones Industriales, Psicología, Administración o carrera afín, y posgrado (especialización o maestría) en Gestión del Talento Humano o Derecho Laboral.",
        "experiencia": "De 10 a 15 años en gestión integral de recursos humanos y relaciones laborales, incluyendo 5 años o más dirigiendo áreas de talento en empresas comerciales, de retail o servicios.",
        "habilidades": [
          "Selección, inducción, desempeño, clima organizacional y administración de nómina",
          "Legislación laboral, seguridad social, relaciones laborales y manejo de desvinculaciones",
          "Administración de escalas salariales, compensación y beneficios",
          "Excel, Lark y tableros de gestión (Power BI): intermedio",
          "Odoo (ERP) y sistemas de nómina: básico a intermedio",
          "Herramientas de IA aplicadas a gestión del talento: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos responsables de un subproceso",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa de Desarrollo Corporativo",
          "Coordinación, Analistas y Asistentes de Recursos Humanos del país",
          "Gerencias país de Administración y Finanzas, Tesorería, Operaciones, Retail, E-commerce y Mercadeo",
          "Coordinación Corporativa de Formación y Comité de Calidad y Mejora Continua (ampliado)"
        ],
        "externas": [
          "Asesores laborales externos y firmas de reclutamiento",
          "Autoridades laborales, inspectorías del trabajo y entes de seguridad social",
          "Corredores de seguros, aseguradoras y proveedores de beneficios y bienestar"
        ]
      },
      "marco_normativo": [
        "Legislación laboral, de seguridad social, tributación laboral y seguridad y salud ocupacional vigente en el país",
        "Reglamento interno de trabajo, código de cultura y políticas de talento humano de Grupo Kenex",
        "Normativa de protección de datos personales y conservación legal de expedientes laborales"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Carga mental por gestión de conflictos laborales, desvinculaciones sensibles, inspecciones y cumplimiento de plazos de nómina; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, fatiga visual."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Gerente de recursos humanos» (código 4515). Se normaliza capitalización a «Gerente de Recursos Humanos».",
        "Cubre los diez subprocesos del Macro 17 en el país, conforme a la gobernanza del manual y a estructura-tobe-datos.js."
      ]
    },
    "coordinador-recursos-humanos": {
      "denominacion": "Coordinador(a) de Recursos Humanos",
      "nombre_v6": "Coordinador de Recursos Humanos",
      "codigo": "3515",
      "escalon": "Coordinador(a) I",
      "apellido": "País",
      "familias": [
        "Talento Humano"
      ],
      "unidad": "Recursos Humanos · coordinación país",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Recursos Humanos",
      "supervisa_a": [
        "Analista de Recursos Humanos",
        "Asistente de Recursos Humanos"
      ],
      "objetivo": "Coordinar y verificar la ejecución operativa de los procesos de selección, inducción, revisión de prenómina, relaciones laborales, actualización de descripciones de cargo, desempeño, clima y desvinculaciones en el país, asegurando trazabilidad documental, atención oportuna al colaborador y cumplimiento de los estándares de Talento Humano.",
      "responsabilidades": [
        {
          "proceso": "Atracción, selección y contratación",
          "items": [
            "Consolidar ternas de candidatos preseleccionados con su resumen evaluativo y asesorar a los gerentes solicitantes sobre el ajuste al perfil.",
            "Realizar entrevistas de encaje cultural, coordinar pruebas técnicas, psicométricas y exámenes preingreso, y formalizar la firma de contratos, acuerdos de confidencialidad y altas ante entes laborales."
          ]
        },
        {
          "proceso": "Inducción e incorporación del colaborador",
          "items": [
            "Coordinar la agenda de primer día, la bienvenida institucional, la solicitud de accesos a Sistemas y la entrega de documentos, reglamento interno y dotación inicial.",
            "Aplicar la evaluación de período de prueba antes de su vencimiento y gestionar la incorporación definitiva del colaborador a la planilla."
          ]
        },
        {
          "proceso": "Administración de nómina y de las obligaciones laborales",
          "items": [
            "Revisar y verificar la prenómina periódica antes de su aprobación gerencial, confirmando dotación activa, novedades conciliadas, comisiones y exactitud de los montos."
          ]
        },
        {
          "proceso": "Administración de la relación laboral y del expediente",
          "items": [
            "Clasificar y dar curso a solicitudes laborales e incidencias disciplinarias, mediando imparcialmente en conflictos que escalen de las áreas.",
            "Registrar medidas disciplinarias debidamente sustentadas, coordinar con los gerentes la preparación ante inspecciones laborales y asegurar la conservación legal de los expedientes."
          ]
        },
        {
          "proceso": "Gestión de compensación y beneficios",
          "items": [
            "Ubicar a los nuevos ingresos en la escala salarial aprobada, asignar su paquete de beneficios y comunicar formalmente ajustes salariales o cambios de beneficios mediante acción de personal."
          ]
        },
        {
          "proceso": "Administración de la estructura de cargos y descripciones de puesto",
          "items": [
            "Redactar o actualizar las descripciones de cargo conciliadas con las gerencias de área y mantener actualizado el organigrama local del país."
          ]
        },
        {
          "proceso": "Gestión del desempeño",
          "items": [
            "Acompañar la fijación de objetivos individuales al inicio del ciclo y verificar la recepción, calidad y archivo de todas las evaluaciones completadas."
          ]
        },
        {
          "proceso": "Clima organizacional y bienestar",
          "items": [
            "Comunicar, desplegar y verificar la participación anónima en la encuesta de clima organizacional y coordinar la ejecución logística de las actividades de bienestar."
          ]
        },
        {
          "proceso": "Desvinculación y liquidación",
          "items": [
            "Clasificar el tipo de egreso, activar las notificaciones inmediatas de baja ante Sistemas y Tesorería, auditar el cálculo de liquidación, conducir entrevistas de salida y archivar el expediente de egreso."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Planificar las prioridades semanales, supervisar, formar y evaluar el trabajo del Analista y del Asistente de Recursos Humanos."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Relaciones Industriales, Psicología, Administración o carrera afín.",
        "experiencia": "De 5 a 7 años en gestión operativa de recursos humanos (selección, nómina, relaciones laborales y administración de personal), incluyendo 1 a 2 años conduciendo equipos.",
        "habilidades": [
          "Reclutamiento y selección por competencias, entrevistas y evaluación de perfiles",
          "Verificación de nómina, liquidaciones laborales y legislación laboral del país",
          "Gestión de relaciones laborales, clima, desempeño y expedientes de personal",
          "Excel, Lark y tableros de gestión (Power BI): intermedio",
          "Odoo (ERP) y sistemas de nómina: básico a intermedio",
          "Herramientas de IA aplicadas a talento humano: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un equipo responsable de una función",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Recursos Humanos",
          "Analista y Asistente de Recursos Humanos",
          "Gerentes de área y Gerentes de Tienda (selección, inducción, desempeño, clima e incidencias)",
          "Coordinación de Sistemas, Tesorería y Contabilidad"
        ],
        "externas": [
          "Candidatos en proceso de selección y centros de exámenes preingreso",
          "Entes laborales y de seguridad social (trámites e inspecciones)",
          "Proveedores de actividades de bienestar y formación"
        ]
      },
      "marco_normativo": [
        "Legislación laboral, de seguridad social y de seguridad y salud ocupacional vigente en el país",
        "Reglamento interno de trabajo, código de cultura y políticas de Recursos Humanos de Grupo Kenex",
        "Normas de confidencialidad y protección de datos personales de colaboradores y candidatos"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Carga mental por atención simultánea de vacantes, cortes de nómina, trámites laborales y mediación de conflictos; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, fatiga visual."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Coordinador de Recursos Humanos» (código 3515). En el manual To-Be cubre de punta a punta las actividades de «Coordinador(a) de Recursos Humanos» en los subprocesos 17.1 a 17.10.",
        "Validar si en los países sin Coordinador Corporativo de Formación asignado este cargo apoya también la coordinación local de actividades de la Universidad Corporativa."
      ]
    },
    "analista-recursos-humanos": {
      "denominacion": "Analista de Recursos Humanos",
      "nombre_v6": "Analista de Recursos Humanos",
      "codigo": "2013",
      "escalon": "Analista I",
      "apellido": null,
      "familias": [
        "Talento Humano"
      ],
      "unidad": "Recursos Humanos · operación país",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Coordinador(a) de Recursos Humanos",
      "supervisa_a": [],
      "objetivo": "Ejecutar los procesos técnicos de cálculo de nómina, obligaciones de seguridad social, liquidaciones laborales, reclutamiento inicial y administración operativa de beneficios y trámites de personal, garantizando la precisión de los cálculos, el cumplimiento de fechas legales y la actualización confiable de registros.",
      "responsabilidades": [
        {
          "proceso": "Administración de nómina y de las obligaciones laborales",
          "items": [
            "Comunicar las fechas de corte, conciliar los registros del sistema de marcación de asistencia contra los reportes de novedades de las áreas y gestionar la validación de comisiones comerciales.",
            "Cargar novedades y comisiones validadas en el sistema de nómina, generar la prenómina del período y remitir a Tesorería el estimado de fondos para provisión.",
            "Declarar las obligaciones de seguridad social y parafiscales dentro de los plazos legales y entregar a Contabilidad el desglose de nómina pagada por departamento para su contabilización y conciliación."
          ]
        },
        {
          "proceso": "Atracción, selección y contratación",
          "items": [
            "Publicar vacantes en portales autorizados y red de referidos internos, centralizar las postulaciones y realizar el primer filtro curricular contra el perfil del cargo.",
            "Ejecutar entrevistas telefónicas de sondeo inicial (experiencia, disponibilidad y expectativa salarial) y verificar referencias laborales de candidatos seleccionados antes de emitir oferta."
          ]
        },
        {
          "proceso": "Gestión de compensación y beneficios",
          "items": [
            "Administrar las altas, bajas y seguimiento de reclamos ante las aseguradoras y corredores de la póliza de salud corporativa.",
            "Ejecutar en cada ciclo de nómina la carga operativa de beneficios de alimentación, préstamos internos y descuentos autorizados."
          ]
        },
        {
          "proceso": "Desvinculación y liquidación",
          "items": [
            "Calcular las liquidaciones laborales conforme a la causal de egreso y normativa vigente —incluyendo salarios pendientes, vacaciones, beneficios proporcionales y deducciones de préstamos vigentes—.",
            "Registrar el egreso en el sistema de nómina, tramitar la baja ante entes de seguridad social y remitir el reporte contable correspondiente."
          ]
        },
        {
          "proceso": "Administración de la relación laboral y del expediente",
          "items": [
            "Tramitar constancias laborales, permisos, reposos y solicitudes de vacaciones aprobadas, y preparar la documentación de expedientes requerida en inspecciones laborales."
          ]
        },
        {
          "proceso": "Formación y desarrollo",
          "items": [
            "Apoyar la gestión operativa de contratación de proveedores de formación, logística de sesiones y registro de asistencia de los colaboradores."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título de técnico superior universitario o título universitario en Relaciones Industriales, Administración, Contaduría Pública, Psicología o carrera afín.",
        "experiencia": "De 0 a 2 años en administración de nómina, reclutamiento inicial, seguridad social y trámites de recursos humanos.",
        "habilidades": [
          "Cálculo de nómina, prestaciones, vacaciones, liquidaciones y aportes de seguridad social",
          "Filtrado de perfiles, entrevistas telefónicas y verificación de referencias laborales",
          "Administración de pólizas colectivas, beneficios y expedientes de personal",
          "Excel intermedio (fórmulas, conciliación de novedades y tablas dinámicas)",
          "Sistemas de nómina y control de asistencia: intermedio",
          "Odoo (ERP) y Lark: básico",
          "Tableros de gestión (Power BI): básico (lectura)",
          "Herramientas de IA para apoyo en análisis y redacción: intermedio",
          "Inglés: básico (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Coordinación y Gerencia de Recursos Humanos",
          "Asistente de Recursos Humanos",
          "Gerentes de área y Gerentes de Tienda (novedades, comisiones y vacantes)",
          "Contabilidad, Tesorería y Coordinación Corporativa de Formación"
        ],
        "externas": [
          "Candidatos y empleadores anteriores (referencias laborales)",
          "Aseguradoras, corredores de seguros y plataformas de beneficios",
          "Portales de seguridad social y entes parafiscales"
        ]
      },
      "marco_normativo": [
        "Legislación laboral, normativa de cálculo de nómina, seguridad social y parafiscales vigente en el país",
        "Políticas internas de beneficios, vacaciones, préstamos y confidencialidad salarial de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Carga mental por plazos fijos de corte de nómina, vencimientos legales de seguridad social y exactitud de cálculos; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, fatiga visual."
      },
      "notas": [
        "Corresponde al código V6 2013 («Analista de Recursos Humanos», escalón Analista I). Cubre el rol de «Analista de Recursos Humanos / Nómina» en el manual To-Be (17.1, 17.3, 17.4, 17.5, 17.8 y 17.10)."
      ]
    },
    "asistente-recursos-humanos": {
      "denominacion": "Asistente de Recursos Humanos",
      "nombre_v6": "Asistente de Recursos Humanos",
      "codigo": "1014",
      "escalon": "Apoyo / Asistencial",
      "apellido": null,
      "familias": [
        "Talento Humano"
      ],
      "unidad": "Recursos Humanos · apoyo operativo país",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Coordinador(a) de Recursos Humanos",
      "supervisa_a": [],
      "objetivo": "Brindar soporte administrativo, logístico y documental a las operaciones diarias de Recursos Humanos —archivo de expedientes, atención inicial de solicitudes de colaboradores, logística de ingresos y actividades de bienestar y formación—, asegurando orden, oportunidad y confidencialidad en los registros del área.",
      "responsabilidades": [
        {
          "proceso": "Administración de la relación laboral y del expediente",
          "items": [
            "Recibir y registrar solicitudes rutinarias de los colaboradores (constancias, permisos, entrega de reposos y soportes), verificando que cuenten con los recaudos completos antes de escalarlas.",
            "Mantener organizados, digitalizados y actualizados los expedientes físicos y digitales de personal conforme a la lista de verificación documental del país.",
            "Preparar y organizar carpetas de documentos de personal cuando se requieran para auditorías o revisiones internas."
          ]
        },
        {
          "proceso": "Inducción e incorporación del colaborador",
          "items": [
            "Apoyar la preparación logística del ingreso de nuevos colaboradores: recopilación de formularios de datos personales, toma de fotografía para carné, registro en reloj de marcación y entrega de uniformes o materiales.",
            "Dar seguimiento a la devolución de documentos firmados de ingreso y actualización de datos en la base del personal."
          ]
        },
        {
          "proceso": "Clima organizacional y bienestar",
          "items": [
            "Apoyar la logística operativa de las actividades del cronograma de bienestar (reservas de espacios, insumos, listados de asistencia y coordinación con proveedores locales) bajo la guía de la Coordinación."
          ]
        },
        {
          "proceso": "Atracción, selección y contratación",
          "items": [
            "Apoyar el agendamiento de entrevistas, la recepción de candidatos presenciales y el registro ordenado de hojas de vida y recaudos de preingreso en la base del área."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Apoyar la logística administrativa de sesiones de formación (convocatorias, listas de asistencia y materiales) y la entrega o recepción de carnés y uniformes en desvinculaciones.",
            "Resguardar bajo estricta confidencialidad toda documentación personal, médica y laboral que tramite o archive."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Bachillerato completo y formación técnica corta o estudios en curso en Administración, Relaciones Industriales o área afín.",
        "experiencia": "De 0 a 2 años en apoyo administrativo, gestión documental, atención interna o asistencia en áreas de recursos humanos.",
        "habilidades": [
          "Organización de archivos físicos y digitales y control de expedientes de personal",
          "Atención cordial y manejo confidencial de solicitudes administrativas",
          "Excel, Lark y Odoo (ERP — consulta): básico",
          "Herramientas de IA de apoyo administrativo: básico"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Auxiliares",
        "Personas": "Ninguna",
        "Atención a clientes": "Simple entrega",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Coordinación y Analista de Recursos Humanos",
          "Colaboradores de sedes y tiendas (atención inicial de trámites y recaudos)",
          "Servicios Generales (logística de espacios y eventos de bienestar)"
        ],
        "externas": [
          "Candidatos que acuden a entrevistas o entrega de recaudos",
          "Proveedores locales de insumos para actividades de bienestar y uniformes"
        ]
      },
      "marco_normativo": [
        "Políticas internas de archivo de expedientes, reglamento interno y código de cultura de Grupo Kenex",
        "Normas de confidencialidad y protección de datos personales de los colaboradores"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Carga por atención frecuente de solicitudes internas, coordinación logística de eventos y cumplimiento de plazos de documentación; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, fatiga visual y manipulación ocasional de carpetas y cajas de archivo."
      },
      "notas": [
        "Corresponde al código V6 1014 («Asistente de Recursos Humanos», escalón Apoyo / Asistencial).",
        "En el manual To-Be no figura como carril independiente en 17.1–17.10 (donde el apoyo logístico de 17.9 aparecía en Asistente Administrativo / Servicios Generales); se consolida aquí el soporte operativo propio de Recursos Humanos."
      ]
    },
    "gerente-tecnologia-y-sistemas": {
      "denominacion": "Gerente de Tecnología y Sistemas",
      "nombre_v6": "Gerente de tecnología y sistemas",
      "codigo": "4518",
      "escalon": "Gerente",
      "apellido": "Corporativo",
      "familias": [
        "Sistemas, Tecnología y Datos"
      ],
      "unidad": "Tecnología, Gobernanza del Dato y Cumplimiento · gerencia corporativa de staff",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Presidente(a) · CEO",
      "supervisa_a": [
        "Coordinador(a) de Sistemas",
        "Coordinador(a) de Soporte Técnico",
        "Especialista de Tecnología"
      ],
      "objetivo": "Dirigir la estrategia corporativa de tecnología de información, arquitectura de sistemas, ciberseguridad, gobernanza del dato y continuidad operativa de Grupo Kenex en todos los países, asegurando plataformas integradas, controles de riesgo tecnológico efectivos y soporte confiable que habiliten el crecimiento comercial y la adopción segura de inteligencia artificial.",
      "responsabilidades": [
        {
          "proceso": "Gestión de la arquitectura de sistemas y de las integraciones",
          "items": [
            "Mantener y gobernar el mapa corporativo de plataformas, sistemas ERP, herramientas de colaboración e interfaces entre áreas y países.",
            "Acordar con los dueños de dominio la fuente única de verdad para cada dato maestro y definir la vía técnica de integración mediante API estándar o plataforma del grupo.",
            "Revisar anualmente el catálogo de interfaces y elevar a la Junta Directiva la incorporación de plataformas nuevas o integraciones que superen el presupuesto del área."
          ]
        },
        {
          "proceso": "Gestión de requerimientos y evolución funcional del ERP",
          "items": [
            "Validar el valor de negocio y el impacto cruzado entre áreas y países de los requerimientos funcionales antes de autorizar su desarrollo.",
            "Definir la vía técnica de atención (configuración estándar, localización del partner o desarrollo en plataforma propia), priorizar la cola según impacto y asignar responsables con fechas comprometidas.",
            "Presentar mensualmente a la dirección el estado de la cartera de requerimientos de sistemas, su antigüedad y las decisiones de descarte justificadas."
          ]
        },
        {
          "proceso": "Gestión del ciclo de desarrollo y despliegue a producción",
          "items": [
            "Clasificar y aprobar formalmente todo pase a producción (estándar, normal o de emergencia), asegurando pruebas previas, plan de reversión y segregación de funciones.",
            "Conducir la revisión posterior a cada despliegue y mantener actualizado el inventario de personalizaciones y repositorios de código por país.",
            "Planificar anualmente con los partners del ERP las actualizaciones de versión, evaluando costos y definiendo qué personalizaciones se migran o retiran."
          ]
        },
        {
          "proceso": "Gestión de accesos, ciberseguridad y protección de la información",
          "items": [
            "Autorizar accesos privilegiados de administración, producción y conexiones por API bajo criterios de doble factor, cuentas dedicadas y vigencia controlada.",
            "Conducir la clasificación y respuesta ante incidentes de seguridad de la información, activando los avisos legales oportunos junto con la asesoría jurídica en cada jurisdicción.",
            "Liderar la prueba anual de recuperación de sistemas críticos y dar seguimiento al plan de cierre de hallazgos de auditorías de ciberseguridad."
          ]
        },
        {
          "proceso": "Soporte a usuario y gestión del parque tecnológico",
          "items": [
            "Definir los niveles de servicio (SLA) de atención para tiendas, bodegas y oficinas por país y atender los escalamientos técnicos de tercer nivel.",
            "Revisar mensualmente los indicadores de soporte, incidencias recurrentes y obsolescencia del parque tecnológico, reportando resultados trimestrales a la Presidencia y Junta Directiva."
          ]
        },
        {
          "proceso": "Gestión de proveedores y partners tecnológicos",
          "items": [
            "Clasificar los proveedores y partners tecnológicos por nivel de criticidad operativa y liderar la evaluación técnica y económica de opciones ante nuevas contrataciones.",
            "Formalizar contratos junto con asesoría jurídica incorporando niveles de servicio, confidencialidad, propiedad del código y planes de salida, y elevar partners estratégicos a la Junta Directiva.",
            "Evaluar anualmente el desempeño de los proveedores críticos para decidir su renovación, corrección o sustitución ordenada."
          ]
        },
        {
          "proceso": "Gobierno de la adopción de inteligencia artificial y de la información del grupo",
          "items": [
            "Redactar y actualizar la política corporativa de uso seguro de inteligencia artificial y protección de datos, sometiéndola a revisión del Comité de Gobierno del Dato e IA y aprobación de la Junta.",
            "Evaluar solicitudes de licencias corporativas de IA y herramientas analíticas frente a la política vigente y presentar semestralmente el inventario de licencias, accesos e incidentes."
          ]
        },
        {
          "proceso": "Identificación, priorización y aprobación de casos de uso de IA y automatización",
          "items": [
            "Evaluar el riesgo, la seguridad y la arquitectura de los casos de uso de automatización e IA propuestos por las áreas antes de su aprobación en comité.",
            "Dirigir la construcción de soluciones que involucren sistemas centrales y validar técnicamente todo desarrollo o agente antes de autorizar su pase a producción."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Dirigir, desarrollar y evaluar a las coordinaciones país de sistemas y soporte técnico y al personal especialista de tecnología.",
            "Administrar el presupuesto anual de tecnología, licenciamiento, infraestructura y partners, y habilitar puntos de conexión seguros y licencias de tableros para las iniciativas de datos.",
            "Integrar el Comité de Calidad y Mejora Continua y el Comité de Gobierno del Dato e IA, homologando procesos y controles tecnológicos en todos los países del grupo."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería de Sistemas, Informática, Ciencias de la Computación o carrera afín, y posgrado (especialización o maestría) en Gerencia de Tecnología, Ciberseguridad, Arquitectura de Sistemas o Administración de Empresas.",
        "experiencia": "De 10 a 15 años en tecnología de información, arquitectura de sistemas ERP, infraestructura y ciberseguridad, incluyendo 5 años o más dirigiendo áreas de TI en empresas comerciales, de retail o grupos multipaís.",
        "habilidades": [
          "Arquitectura empresarial de sistemas, integraciones por API y administración de ecosistemas ERP (Odoo) y WMS",
          "Gobernanza de TI, ciberseguridad, continuidad del negocio, gestión de riesgos y protección de datos multipaís",
          "Gobierno del dato, despliegue seguro de agentes e inteligencia artificial y gestión de licenciamiento corporativo",
          "Gestión de proveedores tecnológicos, contratos con SLA, presupuestos de TI y control de cambios",
          "Odoo (ERP): avanzado (administración funcional y arquitectura) y Excel: avanzado",
          "Lark y tableros de gestión (Power BI): intermedio",
          "Herramientas de IA aplicadas a tecnología, automatización y gestión: avanzado",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Presidencia y Junta Directiva",
          "Comité de Gobierno del Dato e IA y Comité de Calidad y Mejora Continua",
          "Coordinación de Sistemas, Coordinación de Soporte Técnico y Especialista de Tecnología",
          "Gerencia de Gobierno de IA, PMO y Gerencias de Finanzas, Operaciones y Logística, E-commerce y Retail",
          "Consultoría Jurídica y Recursos Humanos (cumplimiento y gestión de accesos)"
        ],
        "externas": [
          "Partners de implementación y localización del ERP y desarrolladores externos",
          "Proveedores de infraestructura en la nube, conectividad, ciberseguridad y licenciamiento",
          "Auditores externos de seguridad de la información y asesores tecnológicos especializados"
        ]
      },
      "marco_normativo": [
        "Leyes de protección de datos personales, privacidad y notificación de brechas de seguridad vigentes en cada país de operación",
        "Políticas corporativas de seguridad de la información, gobierno del dato, uso responsable de IA y control de cambios de Grupo Kenex",
        "Normativa de facturación electrónica, licenciamiento de software, propiedad intelectual y matriz de aprobación interna"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas en oficina; riesgo eléctrico menor, ruido y frío al supervisar cuartos de servidores o equipos de red.",
        "Psicosociales": "Alta presión por disponibilidad continua de sistemas críticos en horario comercial, atención de incidentes urgentes de ciberseguridad o caídas de operación y guardias eventuales fuera de horario.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de múltiples pantallas y fatiga visual."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Gerente de tecnología y sistemas» (código 4518). Se normaliza capitalización a «Gerente de Tecnología y Sistemas» y se asigna apellido «Corporativo» por corresponder a la gerencia corporativa de staff «Tecnología, Gobernanza del Dato y Cumplimiento» en estructura-tobe-datos.js.",
        "El código 4518 pertenece a la serie 45xx (Gerencia) en V6, mientras que estructura-tobe-datos.js la define como gerencia corporativa (equivalente a 50xx) reportando directamente a Presidencia · CEO; validar si conserva el código 4518 con apellido «Corporativo» o se reclasifica a serie 50xx.",
        "En estructura-tobe-datos.js existe además una Gerencia Corporativa de Gobierno de IA sin código propio en V6; validar qué alcance de gobierno de IA y BI permanece bajo 4518 mientras esa gerencia no se active."
      ]
    },
    "especialista-tecnologia": {
      "denominacion": "Especialista de Tecnología",
      "nombre_v6": "Especialista de tecnología",
      "codigo": "3521",
      "escalon": "Especialista",
      "apellido": null,
      "familias": [
        "Sistemas, Tecnología y Datos"
      ],
      "unidad": "Tecnología, Gobernanza del Dato y Cumplimiento · infraestructura, web y seguridad",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Tecnología y Sistemas",
      "supervisa_a": [],
      "objetivo": "Asegurar la administración técnica especializada de la infraestructura tecnológica, la gestión operativa de accesos, la seguridad de endpoints, los dominios y sitios web y el aprovisionamiento estándar de equipos de Grupo Kenex, aplicando criterios técnicos rigurosos de protección de la información y continuidad sin ejercer supervisión directa de personal.",
      "responsabilidades": [
        {
          "proceso": "Gestión de accesos, ciberseguridad y protección de la información",
          "items": [
            "Ejecutar altas, cambios y bajas nominales con principio de mínimo privilegio en correo, plataformas de colaboración, ERP, tiendas web y tableros, deshabilitando cuentas en egresos para preservar trazabilidad.",
            "Monitorear semanalmente la consola de seguridad de equipos y filtros corporativos y conducir con cada gerencia la revisión trimestral de cuentas activas para depurar accesos innecesarios.",
            "Administrar el inventario corporativo de dominios, certificados y sitios web por país, configurando nuevos entornos digitales solicitados por E-commerce y Growth con credenciales en custodia.",
            "Difundir buenas prácticas de ciberseguridad y uso seguro de canales corporativos y herramientas de IA en la inducción de ingresos y tras incidentes relevantes."
          ]
        },
        {
          "proceso": "Gestión de la arquitectura de sistemas y de las integraciones",
          "items": [
            "Crear y custodiar credenciales de servicio corporativas con permisos mínimos para cada interfaz entre plataformas, evitando el uso de cuentas personales.",
            "Verificar técnicamente los parámetros de seguridad y aislamiento de datos de nuevas integraciones y entornos web antes de su paso a operación."
          ]
        },
        {
          "proceso": "Habilitación tecnológica de puntos de venta y sedes nuevas",
          "items": [
            "Gestionar la compra técnica de equipamiento informático y de red conforme a las aprobaciones vigentes y contratar los enlaces de conectividad principal y de respaldo para nuevas sedes y tiendas.",
            "Aprovisionar anticipadamente las cuentas nominales, perfiles de acceso y configuraciones de seguridad del personal asignado a cada nueva apertura."
          ]
        },
        {
          "proceso": "Soporte a usuario y gestión del parque tecnológico",
          "items": [
            "Definir y mantener la configuración estándar y los controles de seguridad instalados en todos los equipos de cómputo nuevos o de reposición del grupo.",
            "Gestionar la adquisición y preparación técnica de equipos por ingreso, daño u obsolescencia y resolver casos técnicos complejos de infraestructura, red o plataformas web escalados por soporte."
          ]
        },
        {
          "proceso": "Gestión de proveedores y partners tecnológicos",
          "items": [
            "Asignar accesos nominales y temporales a proveedores y desarrolladores externos conforme a su alcance contractual y mantener actualizado su registro de accesos.",
            "Ejecutar la revocación inmediata de accesos, rotación de credenciales conocidas y verificación de recepción de activos técnicos al finalizar la relación con cualquier proveedor externo."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Establecer estándares técnicos de endurecimiento de equipos, gestión de identidades, respaldos y administración de plataformas web, asesorando técnicamente a coordinadores y analistas sin ejercer mando jerárquico.",
            "Asegurar la recuperación técnica y borrado seguro de equipos corporativos en procesos de egreso o reemplazo tecnológico."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería de Sistemas, Informática, Telecomunicaciones, Redes o carrera afín.",
        "experiencia": "De 5 a 7 años en administración de infraestructura tecnológica, ciberseguridad operativa, gestión de identidades y accesos, plataformas web y soporte técnico especializado.",
        "habilidades": [
          "Gestión de identidades y accesos (IAM), administración de directorios, doble factor y custodia de credenciales",
          "Administración de consolas de seguridad (EDR/antivirus), firewalls, redes corporativas y respaldos",
          "Administración de dominios, DNS, certificados SSL, hosting y plataformas de comercio electrónico",
          "Aprovisionamiento, estandarización y diagnóstico avanzado de equipos de cómputo y conectividad",
          "Odoo (ERP): intermedio (accesos e infraestructura) y Excel: avanzado",
          "Lark y herramientas de colaboración corporativa: intermedio",
          "Herramientas de IA aplicadas a administración de sistemas y automatización técnica: avanzado",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Media (equipos de infraestructura, plataformas y seguridad corporativa)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Tecnología y Sistemas",
          "Coordinación de Sistemas, Coordinación de Soporte Técnico y Analistas de Tecnología y Sistemas",
          "Gerencia de E-commerce y Growth y Desarrollo y Calidad de Productos (sitios web y dominios)",
          "Recursos Humanos (notificaciones de ingresos, cambios de rol y egresos)",
          "Gerencias de áreas usuarias (revisión trimestral de accesos)"
        ],
        "externas": [
          "Proveedores de equipos informáticos, licencias, dominios, hosting y servicios en la nube",
          "Operadores de telecomunicaciones y enlaces de conectividad",
          "Desarrolladores externos y proveedores de seguridad informática"
        ]
      },
      "marco_normativo": [
        "Políticas corporativas de seguridad de la información, control de accesos y custodia de credenciales de Grupo Kenex",
        "Normativa de protección de datos personales y privacidad aplicable en los países donde opera el grupo",
        "Lineamientos internos de compras tecnológicas, uso de software licenciado y manejo de activos informáticos"
      ],
      "riesgos_laborales": {
        "Físicos": "Riesgo eléctrico al manipular equipos, racks y cableado; ruido y baja temperatura en cuartos de servidores; iluminación y temperatura inadecuadas en oficina.",
        "Psicosociales": "Presión por atención de incidentes críticos de seguridad o conectividad, alta confidencialidad sobre credenciales corporativas y guardias eventuales fuera de horario.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantallas y manipulación ocasional de equipos de cómputo y redes."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Especialista de tecnología» (código 3521). Se normaliza capitalización a «Especialista de Tecnología».",
        "Escalón «Especialista» (equivalente a Coordinador(a) I en trayectoria técnica, sin personal a cargo y con competencias del nivel «Analistas y especialistas»), conforme a la estructura patrón vigente.",
        "En el manual de procesos To-Be (Macro 14) corresponde al rol «Especialista de Tecnología (Web/Infraestructura)». Validar su cobertura regional vs. local según el país donde reside el ocupante."
      ]
    },
    "coordinador-soporte-tecnico": {
      "denominacion": "Coordinador(a) de Soporte Técnico",
      "nombre_v6": "Coordinador de Soporte Técnico",
      "codigo": "3517",
      "escalon": "Coordinador(a) I",
      "apellido": "País",
      "familias": [
        "Sistemas, Tecnología y Datos"
      ],
      "unidad": "Tecnología de Información · coordinación país de soporte técnico",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Gerente de Tecnología y Sistemas",
      "supervisa_a": [
        "Analista de Tecnología y Sistemas"
      ],
      "objetivo": "Coordinar la mesa de ayuda, la atención de primer nivel y el soporte técnico en sitio para oficinas, tiendas y bodegas del país, asegurando la continuidad operativa de los puntos de venta, el cumplimiento de los niveles de servicio y el control integral del inventario del parque tecnológico de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Soporte a usuario y gestión del parque tecnológico",
          "items": [
            "Operar y supervisar el canal único de soporte del país, registrando, clasificando y priorizando incidentes y solicitudes según impacto comercial y horario de tiendas u oficinas.",
            "Asegurar la resolución remota de primer nivel en accesos, configuración y uso básico de equipos, activando el protocolo de facturación de contingencia cuando una tienda no puede facturar.",
            "Coordinar la asignación de atención en sitio de los analistas para equipos, redes, datáfonos e impresoras fiscales, verificando la confirmación del usuario antes del cierre de cada caso.",
            "Administrar el inventario maestro del parque tecnológico del país (serie, ubicación, responsable, compra y garantía) y coordinar su conciliación anual con el registro contable de activos fijos."
          ]
        },
        {
          "proceso": "Habilitación tecnológica de puntos de venta y sedes nuevas",
          "items": [
            "Coordinar con el equipo de soporte la preparación en laboratorio, traslado, instalación física y pruebas de periféricos de caja y conectividad para nuevas tiendas o remodelaciones.",
            "Recibir formalmente cada tienda o sede habilitada junto con su ficha tecnológica, registrando el equipamiento en el parque y garantizando su transición ordenada al soporte regular."
          ]
        },
        {
          "proceso": "Gestión de accesos, ciberseguridad y protección de la información",
          "items": [
            "Asegurar que todo reporte de posible incidente de seguridad recibido por la mesa de ayuda sea registrado y escalado de inmediato a Sistemas y a la Gerencia de Tecnología.",
            "Coordinar la recuperación física de equipos en bajas de personal y verificar que los dispositivos atendidos mantengan las configuraciones de seguridad corporativas vigentes."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Planificar turnos y guardias de soporte acordes al horario comercial de tiendas, supervisando, formando y evaluando el desempeño de los Analistas de Tecnología y Sistemas asignados a soporte.",
            "Consolidar y reportar mensualmente a la Gerencia de Tecnología y Sistemas los indicadores de tiempos de respuesta, cumplimiento de SLA, incidencias por tienda y disponibilidad de equipos de respaldo.",
            "Mantener actualizado el stock mínimo de equipos preparados de reemplazo rápido para minimizar tiempos de inactividad en puntos de venta y bodegas."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería de Sistemas, Informática, Telecomunicaciones o carrera afín.",
        "experiencia": "De 5 a 7 años en soporte técnico a usuarios, administración de mesas de ayuda, puntos de venta y gestión de parque informático, incluyendo 1 a 2 años conduciendo equipos de soporte en operaciones con múltiples sedes o tiendas.",
        "habilidades": [
          "Gestión de mesa de ayuda (service desk), clasificación ITIL básica y cumplimiento de acuerdos de nivel de servicio (SLA)",
          "Diagnóstico y soporte de estaciones de trabajo, redes locales, puntos de venta (POS), impresoras fiscales y datáfonos",
          "Control de inventarios de parque tecnológico, garantías, activos fijos y contingencias de facturación",
          "Excel avanzado (reportes de indicadores de soporte e inventario de equipos)",
          "Odoo (ERP): intermedio (uso operativo y módulo de punto de venta) y Lark: intermedio",
          "Tableros de gestión (Power BI): básico y herramientas de IA para gestión de soporte y documentación: intermedio",
          "Inglés: básico (lectura técnica)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un equipo responsable de una función",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Tecnología y Sistemas",
          "Coordinación de Sistemas y Especialista de Tecnología",
          "Analistas de Tecnología y Sistemas",
          "Gerentes de Tienda, Supervisores de Bodega y usuarios de oficinas del país",
          "Administración y Finanzas (conciliación de activos fijos) y PMO (aperturas de tienda)"
        ],
        "externas": [
          "Proveedores locales de conectividad, impresoras fiscales, datáfonos y equipos de punto de venta",
          "Centros autorizados de garantía y reparación de hardware informático"
        ]
      },
      "marco_normativo": [
        "Políticas corporativas de soporte técnico, niveles de servicio (SLA) y uso adecuado de equipos informáticos de Grupo Kenex",
        "Normativa local de equipos fiscales, facturación de contingencia y resguardo de activos fijos",
        "Lineamientos internos de seguridad de la información, control de accesos y seguridad y salud ocupacional en visitas técnicas"
      ],
      "riesgos_laborales": {
        "Físicos": "Riesgo eléctrico al manipular equipos y cableado, ruido y frío en cuartos de servidores, desplazamientos entre tiendas, bodegas y oficinas.",
        "Psicosociales": "Presión por atención urgente de fallas en puntos de venta durante horarios comerciales, alta demanda simultánea de usuarios y guardias de fin de semana o fuera de horario.",
        "Disergonómicos": "Posturas sedentarias prolongadas en mesa de ayuda, uso continuo de pantallas y traslado eventual de equipos informáticos."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Coordinador de Soporte Técnico» (código 3517). Registra 0 ocupantes hoy («Sin ocupantes hoy») en reclasificacion-datos.js.",
        "En el manual de procesos To-Be (14.5 y 14.6) corresponde al rol «Encargado(a) de Soporte Técnico», elevado a Coordinador(a) I en el catálogo V6 para conducir la mesa de ayuda y supervisar la atención en sitio en el país.",
        "En países donde el tamaño de la operación no justifique separar esta coordinación de «Coordinador(a) de Sistemas» (3516), sus responsabilidades son asumidas por 3516; cuando ambos cargos operan en el país, los Analistas de Tecnología y Sistemas (2015) enfocados en soporte en sitio reportan a 3517."
      ]
    },
    "coordinador-sistemas": {
      "denominacion": "Coordinador(a) de Sistemas",
      "nombre_v6": "Coordinador de sistemas",
      "codigo": "3516",
      "escalon": "Coordinador(a) I",
      "apellido": "País",
      "familias": [
        "Sistemas, Tecnología y Datos"
      ],
      "unidad": "Tecnología de Información · coordinación país de sistemas",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Tecnología y Sistemas",
      "supervisa_a": [
        "Analista de Tecnología y Sistemas"
      ],
      "objetivo": "Coordinar la operación funcional del ERP, el control de cambios y despliegues, las integraciones locales, el soporte de segundo nivel y la habilitación tecnológica de nuevas sedes en el país, asegurando la continuidad e integridad de los sistemas corporativos y la ejecución disciplinada de los lineamientos tecnológicos de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Gestión de la arquitectura de sistemas y de las integraciones",
          "items": [
            "Levantar con las áreas del país el impacto funcional de nuevas interfaces sobre contabilidad, inventario, facturación y logística, documentando las reglas de sincronización de datos maestros.",
            "Coordinar la construcción y ejecución de pruebas integrales de interfaces en ambiente de pruebas con datos reales del país y escenarios de error antes del pase a producción."
          ]
        },
        {
          "proceso": "Gestión de requerimientos y evolución funcional del ERP",
          "items": [
            "Clasificar los requerimientos ingresados por el canal único de TI, derivando incidentes a soporte y solicitudes multidepartamentales o con presupuesto propio a la PMO.",
            "Gestionar ante el partner local del ERP los tickets de localización con evidencias, ejemplos y seguimiento estricto de fechas comprometidas."
          ]
        },
        {
          "proceso": "Gestión del ciclo de desarrollo y despliegue a producción",
          "items": [
            "Ejecutar la revisión técnica cruzada de desarrollos y pruebas de regresión sobre interfaces y reportes antes de agendar la certificación con los usuarios funcionales.",
            "Programar los pases normales aprobados en ventanas controladas avisando a tiendas y áreas afectadas, verificando respaldos recientes y plan de reversión.",
            "Confirmar la estabilidad operativa a primera hora posterior al despliegue y ejecutar de inmediato el plan de reversión ante fallas."
          ]
        },
        {
          "proceso": "Habilitación tecnológica de puntos de venta y sedes nuevas",
          "items": [
            "Definir junto con la PMO la dotación tecnológica de cada tienda o sede nueva a partir del estándar del grupo, traduciéndola en requerimientos de compra y coordinación de proveedores.",
            "Configurar los puntos de venta en ambiente de pruebas (métodos de pago, diarios, numeración fiscal, maestros y datáfonos) y promoverlos a producción mediante el ciclo formal de cambios.",
            "Validar la prueba integral con el equipo de tienda y otorgar la habilitación tecnológica formal entregando la ficha técnica al soporte regular."
          ]
        },
        {
          "proceso": "Soporte a usuario y gestión del parque tecnológico",
          "items": [
            "Resolver en segundo nivel las incidencias de configuración o funcionamiento del ERP y escalar casos de localización o WMS a partners y proveedores con seguimiento hasta su cierre.",
            "Analizar mensualmente los incidentes repetidos para identificar causas raíz, documentar soluciones provisionales y proponer cambios definitivos en la evolución del ERP."
          ]
        },
        {
          "proceso": "Gestión de accesos, ciberseguridad y protección de la información",
          "items": [
            "Recibir y registrar alertas de posibles incidentes de seguridad reportados por soporte, aplicando medidas inmediatas de contención y preservando evidencias y registros.",
            "Actuar como respaldo operativo en la ejecución de accesos y en la administración de credenciales de herramientas autorizadas con mínimo privilegio en el país."
          ]
        },
        {
          "proceso": "Gestión de proveedores y partners tecnológicos",
          "items": [
            "Coordinar diariamente tickets, entregas y horas trabajadas con el partner del ERP del país y desarrolladores externos.",
            "Contrastar las horas facturadas frente a las tareas culminadas y documentar incumplimientos de nivel de servicio para la evaluación anual de proveedores."
          ]
        },
        {
          "proceso": "Comunicación institucional interna y gestión de la cultura",
          "items": [
            "Administrar la estructura de canales oficiales de comunicación corporativa (Lark y correo institucional), garantizando administradores asignados y cumplimiento de las reglas de uso institucional."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Planificar, supervisar, formar y evaluar el desempeño de los Analistas de Tecnología y Sistemas bajo su responsabilidad en el país.",
            "Ejecutar en su jurisdicción los controles, estándares y lineamientos técnicos establecidos por la Gerencia de Tecnología y Sistemas."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería de Sistemas, Informática, Ciencias de la Computación o carrera afín.",
        "experiencia": "De 5 a 7 años en administración funcional de sistemas ERP, integraciones, control de cambios y soporte de sistemas empresariales, incluyendo 1 a 2 años conduciendo equipos de tecnología en empresas comerciales o de retail.",
        "habilidades": [
          "Administración funcional avanzada de Odoo (ERP), módulos de punto de venta, inventario, contabilidad y localizaciones fiscales",
          "Gestión del ciclo de cambios, pruebas de regresión, control de versiones e integraciones por API",
          "Gestión de problemas recurrentes (segundo nivel), respuesta inicial a incidentes de seguridad y coordinación de partners de TI",
          "Habilitación tecnológica de puntos de venta, equipos fiscales y redes de tienda",
          "Excel avanzado y bases de datos relacionales (consultas y verificación de integridad)",
          "Lark (administración de espacios y flujos): avanzado y Power BI: intermedio",
          "Herramientas de IA aplicadas a análisis funcional, pruebas y documentación técnica: avanzado",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un equipo responsable de una función",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Tecnología y Sistemas",
          "Coordinación de Soporte Técnico, Especialista de Tecnología y Analistas de Tecnología y Sistemas",
          "Gerencias país de Administración y Finanzas, Operaciones y Logística, Retail, E-commerce y PMO",
          "Usuarios funcionales clave y Gerentes de Tienda",
          "Comité de Calidad y Mejora Continua y Comité de Gobierno del Dato e IA (ampliados)"
        ],
        "externas": [
          "Partner local del ERP y desarrolladores externos asignados",
          "Proveedores de WMS, pasarelas de pago, integración bancaria y facturación electrónica",
          "Proveedores locales de cableado, conectividad y equipos fiscales"
        ]
      },
      "marco_normativo": [
        "Normativa local de facturación electrónica, equipos fiscales y registros contables digitales aplicable en el país",
        "Políticas corporativas de control de cambios, arquitectura de integraciones, ciberseguridad y canales oficiales de Grupo Kenex",
        "Normativa vigente de protección de datos personales y confidencialidad de la información"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas en oficina; riesgo eléctrico menor, ruido y frío al verificar cuartos de servidores o instalaciones en obra de nuevas tiendas.",
        "Psicosociales": "Carga mental por ventanas nocturnas de despliegue, atención de incidencias críticas del ERP en horario comercial, plazos de aperturas de tienda y guardias eventuales.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y pantallas, fatiga visual y traslados ocasionales a puntos de venta."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Coordinador de sistemas» (código 3516). Se normaliza capitalización y forma inclusiva a «Coordinador(a) de Sistemas».",
        "Colisión de código V6: el código 3516 figura repetido en reclasificacion-datos.js entre «Coordinador de sistemas» y «Coordinador de Servicio al Cliente»; requiere depuración del catálogo para asignar códigos únicos.",
        "En estructura-tobe-datos.js corresponde a la coordinación país de «Tecnología de Información» que reporta a la gerencia corporativa de Tecnología, Gobernanza del Dato y Cumplimiento (4518).",
        "En países sin Coordinación de Soporte Técnico (3517) activa, asume también la coordinación directa del soporte de primer nivel y el parque tecnológico."
      ]
    },
    "analista-tecnologia-y-sistemas": {
      "denominacion": "Analista de Tecnología y Sistemas",
      "nombre_v6": "Analista de Tecnología y Sistemas",
      "codigo": "2015",
      "escalon": "Analista I",
      "apellido": null,
      "familias": [
        "Sistemas, Tecnología y Datos"
      ],
      "unidad": "Tecnología de Información · operación de sistemas, soporte en sitio y datos",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Coordinador(a) de Sistemas",
      "supervisa_a": [],
      "objetivo": "Ejecutar bajo lineamientos definidos el soporte técnico en sitio, la instalación de infraestructura en sedes y tiendas, el monitoreo diario de integraciones y las rutinas operativas de captación, validación de calidad y actualización de tableros de datos, asegurando la continuidad operativa de los equipos y la confiabilidad de la información de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Soporte a usuario y gestión del parque tecnológico",
          "items": [
            "Atender en sitio incidencias de equipos de cómputo, redes locales, puntos de venta, impresoras fiscales, datáfonos y terminales de radiofrecuencia que no se resuelvan de forma remota.",
            "Sustituir equipos averiados con unidades preparadas del parque tecnológico y registrar de inmediato cada cambio, traslado o retiro en el inventario de activos de TI.",
            "Mantener la operatividad y conectividad de los lectores y terminales de bodega requeridos para la preparación de pedidos y control de inventarios."
          ]
        },
        {
          "proceso": "Habilitación tecnológica de puntos de venta y sedes nuevas",
          "items": [
            "Inspeccionar locales en obra sobre el plano para verificar puntos eléctricos, acometidas de internet y rutas de cableado, documentando correcciones antes del cierre de obra.",
            "Armar y probar en laboratorio cajas, periféricos y equipos con la configuración estándar, ejecutando pruebas de facturación y cobro previas a la instalación.",
            "Instalar y certificar en la tienda nueva el cableado estructurado, el equipamiento de punto de venta y la segmentación entre red operativa y red de invitados."
          ]
        },
        {
          "proceso": "Gestión de la arquitectura de sistemas y de las integraciones",
          "items": [
            "Monitorear diariamente en producción las colas de error y el cuadre de registros entre sistemas integrados como WMS y ERP.",
            "Reportar mediante ticket de soporte cualquier desfase de sincronización o dato no transmitido, documentando evidencias para su corrección."
          ]
        },
        {
          "proceso": "Captación y normalización de datos de origen",
          "items": [
            "Ejecutar periódicamente la extracción, transformación y carga de datos desde fuentes internas del ERP y reportes externos registrados en el catálogo de fuentes.",
            "Homologar nombres de productos mediante la tabla de equivalencias, gestionando con el área comercial la cola de referencias pendientes y registrando el cumplimiento del calendario de entregas."
          ]
        },
        {
          "proceso": "Control de calidad y gobierno de la fuente de la verdad",
          "items": [
            "Aplicar reglas de completitud, validez, monedas, tasas y detección de valores atípicos sobre cada lote de datos antes de su publicación.",
            "Cuadrar los totales del lote contra las fuentes autorizadas y devolver los defectos detectados al área responsable dentro de los plazos establecidos."
          ]
        },
        {
          "proceso": "Construcción, publicación y mantenimiento de tableros",
          "items": [
            "Construir, verificar y mantener actualizados tableros de gestión y reportes operativos sobre datos certificados aplicando el diccionario de medidas y la seguridad por fila aprobada.",
            "Monitorear las actualizaciones programadas, tiempos de carga y métricas de uso de los productos analíticos, apoyando su documentación y las consultas técnicas de los usuarios."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Coordinar operativamente visitas técnicas con proveedores locales de conectividad, cámaras de seguridad y equipos fiscales siguiendo las instrucciones de su coordinación.",
            "Mantener actualizadas las fichas técnicas de tiendas, checklists de mantenimiento preventivo y documentación operativa de fuentes de datos y tableros."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título de técnico superior universitario o título universitario en Ingeniería de Sistemas, Informática, Telecomunicaciones, Ciencia de Datos o carrera afín.",
        "experiencia": "De 0 a 2 años en soporte técnico en sitio, mantenimiento de redes y equipos informáticos, monitoreo de sistemas o procesamiento y análisis de datos.",
        "habilidades": [
          "Soporte técnico en sitio de hardware, redes locales (LAN/Wi-Fi), puntos de venta, impresoras fiscales y datáfonos",
          "Monitoreo básico de integraciones de sistemas y diagnóstico inicial de incidencias en ERP y terminales de almacén",
          "Extracción, limpieza, validación de calidad y modelado básico de datos (Excel avanzado, SQL básico)",
          "Construcción y mantenimiento de tableros de gestión en Power BI: intermedio",
          "Odoo (ERP): intermedio (uso operativo y consultas) y Lark: básico",
          "Herramientas de IA aplicadas a soporte técnico, consultas y análisis de datos: intermedio",
          "Inglés: básico (lectura técnica)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "No"
      },
      "relaciones": {
        "internas": [
          "Coordinación de Sistemas y Coordinación de Soporte Técnico",
          "Especialista de Tecnología y Gerencia de Tecnología y Sistemas",
          "Gerentes de Tienda, personal de bodega y áreas usuarias de oficina",
          "Equipos Comerciales, Logística y Administración y Finanzas (fuentes de datos y tableros)"
        ],
        "externas": [
          "Proveedores locales de internet, cableado estructurado, cámaras y equipos fiscales",
          "Soporte técnico de proveedores de datáfonos y equipamiento de punto de venta"
        ]
      },
      "marco_normativo": [
        "Procedimientos internos de soporte técnico, habilitación de tiendas y control del parque tecnológico de Grupo Kenex",
        "Lineamientos corporativos de gobierno del dato, diccionario de medidas, seguridad de la información y uso responsable de IA",
        "Normas de seguridad eléctrica y salud ocupacional para intervenciones en sitio en tiendas, obras y bodegas"
      ],
      "riesgos_laborales": {
        "Físicos": "Riesgo eléctrico al manipular equipos, racks y cableado; ruido y frío en cuartos de servidores; exposición en locales en remodelación y traslados entre tiendas y oficinas.",
        "Psicosociales": "Presión por atención de fallas urgentes en tiendas o cierres de reportes, atención simultánea de usuarios y guardias eventuales en horario comercial.",
        "Disergonómicos": "Posturas sedentarias prolongadas frente a pantalla, trabajo en posturas forzadas al instalar cableado o equipos bajo mostradores y traslado manual de equipos informáticos."
      },
      "notas": [
        "Corresponde al código V6 2015 («Analista de Tecnología y Sistemas», escalón Analista I).",
        "En el catálogo V6 actual este cargo es el único puesto analítico de la familia «Sistemas, Tecnología y Datos», por lo que agrupa tanto el soporte técnico en sitio y monitoreo de interfaces (Macro 14) como las rutinas de datos y tableros (Macro 15) bajo supervisión de la coordinación. Validar si conviene diferenciar un rol o escalón Analista II dedicado a Inteligencia de Negocio y Ciencia de Datos.",
        "Reporta a «Coordinador(a) de Sistemas» (3516); en países donde opere una Coordinación de Soporte Técnico dedicada (3517), los ocupantes enfocados en soporte en sitio y mesa de ayuda reportarán a 3517."
      ]
    },
    "gerente-proyectos": {
      "denominacion": "Gerente de Proyectos",
      "nombre_v6": "Gerente de Proyectos",
      "codigo": "4514",
      "escalon": "Gerente",
      "apellido": "Corporativo",
      "familias": [
        "Proyectos y PMO"
      ],
      "unidad": "PMO · Gerencia Corporativa (y Gerencia País donde aplica)",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Presidente(a) · CEO",
      "supervisa_a": [
        "Especialista de Producto y Proyectos"
      ],
      "objetivo": "Dirigir la Oficina de Gestión de Proyectos (PMO) y gobernar la cartera de proyectos, iniciativas interdepartamentales, lanzamientos de producto y mejora continua de Grupo Kenex, asegurando el método único de gestión, la priorización alineada con la estrategia, el control de capacidad y presupuestos, y la entrega en plazo y costo ante la Presidencia y la Junta Directiva.",
      "responsabilidades": [
        {
          "proceso": "Recepción, categorización y evaluación de solicitudes",
          "items": [
            "Evaluar la viabilidad, alineación estratégica y posible duplicidad de las solicitudes de proyectos entre áreas y países, devolviendo con criterio técnico las que no procedan.",
            "Categorizar las solicitudes viables (proyecto, iniciativa o tarea), asignarles prioridad según su impacto y someter a aprobación mensual de la Junta Directiva los proyectos que comprometen recursos."
          ]
        },
        {
          "proceso": "Planificación, ejecución y cierre de proyectos",
          "items": [
            "Aprobar los planes de proyecto y sus líneas base de alcance, cronograma y costo, validando previamente con Finanzas la disponibilidad presupuestaria y el código de proyecto.",
            "Decidir ajustes frente a desviaciones relevantes de fecha, alcance o costo, escalando a la Presidencia las que requieran redefinición mayor.",
            "Asegurar la coordinación transversal en aperturas, remodelaciones y proyectos estratégicos, la aceptación formal de entregables y el registro de lecciones aprendidas."
          ]
        },
        {
          "proceso": "Seguimiento del portafolio y reportería a la Junta Directiva",
          "items": [
            "Conducir el comité semanal de la oficina de proyectos para revisar avances, bloqueos, riesgos y consumo presupuestario del portafolio activo.",
            "Escalar oportunamente a la Presidencia los proyectos críticos con propuestas concretas de solución y presentar el estado del portafolio en las sesiones quincenales y mensuales con la Junta Directiva."
          ]
        },
        {
          "proceso": "Gestión de la demanda y de la capacidad del portafolio",
          "items": [
            "Medir mensualmente la carga de proyectos e iniciativas frente a la capacidad instalada de la oficina, proponiendo pausar o diferir iniciativas cuando se supere el umbral acordado.",
            "Analizar la tendencia histórica de la demanda y sustentar ante la Junta Directiva las necesidades de capacidad permanente o subcontratación temporal por proyecto."
          ]
        },
        {
          "proceso": "Gestión del presupuesto de proyecto",
          "items": [
            "Aprobar los presupuestos de proyecto dentro de su umbral de autoridad y elevar a la Junta Directiva aquellos que lo superen con su justificación y cotizaciones comparativas.",
            "Controlar el consumo mensual real frente al presupuesto aprobado y exigir acciones correctivas ante proyecciones de desvío superiores al diez por ciento."
          ]
        },
        {
          "proceso": "Gestión de lanzamientos de producto",
          "items": [
            "Aprobar la reprogramación de fechas o ajustes de alcance de un lanzamiento cuando algún área crítica no cumpla los requisitos de salida al mercado, comunicando la decisión a todos los países involucrados."
          ]
        },
        {
          "proceso": "Gobierno del mapa de procesos y de la arquitectura documental",
          "items": [
            "Custodiar el mapa de procesos del grupo, evaluar propuestas de actualización de fronteras o dueños, priorizar la cola de documentación y presentar las actualizaciones a la Junta Directiva.",
            "Aprobar la publicación de manuales de proceso no críticos validados por su dueño y supervisar el cumplimiento de la adherencia y la cartera de iniciativas de mejora continua."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Fijar y mantener vigente la metodología estándar de gestión de proyectos, plantillas y herramientas de seguimiento en Lark para toda la organización.",
            "Integrar el Comité de Calidad y Mejora Continua y conducir el desarrollo y evaluación del equipo de la PMO y los recursos externos contratados por proyecto."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Industrial, Administración o carrera afín, y posgrado (especialización o maestría) en Gerencia de Proyectos o Administración; certificación PMP o equivalente deseable.",
        "experiencia": "De 10 a 15 años en gestión de proyectos, oficinas de proyectos (PMO) y mejora de procesos, incluyendo 5 años o más dirigiendo carteras de proyectos multidisciplinarios (aperturas comerciales, lanzamientos o transformación organizacional).",
        "habilidades": [
          "Gestión de portafolio y dirección de proyectos (metodologías predictivas y ágiles)",
          "Control presupuestario de proyectos, gestión de riesgos y gestión de proveedores por proyecto",
          "Gestión por procesos, levantamiento documental y gestión del cambio organizacional",
          "Excel, Lark (bases de portafolio y automatizaciones) y tableros de gestión (Power BI): intermedio",
          "Odoo (ERP): básico (consulta)",
          "Herramientas de IA aplicadas a planificación, reportería y documentación: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos responsables de un subproceso",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Presidencia y Junta Directiva",
          "Comité Directivo y Comité de Calidad y Mejora Continua",
          "Especialista de Producto y Proyectos y Gerentes de primera línea de todas las áreas y países",
          "Dirección de Desarrollo Corporativo, Finanzas, Comercial, Compras, Cadena de Suministro, Mercadeo, TI y Servicios Generales"
        ],
        "externas": [
          "Consultores y gerentes de proyecto externos contratados por obra o iniciativa",
          "Proveedores de obras, mobiliario, tecnología y servicios vinculados a proyectos estratégicos"
        ]
      },
      "marco_normativo": [
        "Metodología corporativa de gestión de proyectos, portafolio y arquitectura documental de Grupo Kenex",
        "Políticas internas de compras, matriz de aprobación presupuestaria y gestión de cambios",
        "Normas de confidencialidad de iniciativas estratégicas, lanzamientos y presupuestos"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel; exposición eventual en visitas de supervisión a obras o aperturas de tiendas.",
        "Psicosociales": "Alta responsabilidad por cumplimiento de hitos estratégicos, presión por múltiples frentes simultáneos, jornadas extendidas y viajes entre países.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantalla y traslados largos."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Gerente de Proyectos» (código 4514). En estructura-tobe-datos.js existen dos niveles: Gerencia Corporativa de la PMO (staff que reporta a Presidencia) y Gerencia País de la PMO; en el catálogo V6 ambos se agrupan bajo el código 4514 (2 ocupantes).",
        "Validar si se mantendrá una sola descripción (con alcance corporativo/país) o si se separarán en dos cargos diferenciados por apellido.",
        "En el manual To-Be (Macro 4) los procesos distinguen «Director(a) de Proyectos (PMO)» (gobierno/aprobación) y «Gerente de Proyectos (PMO)» (ejecución), y en el Macro 20 asignan la custodia del mapa de procesos al Gerente de Proyectos (PMO)."
      ]
    },
    "especialista-producto-y-proyectos": {
      "denominacion": "Especialista de Producto y Proyectos",
      "nombre_v6": "Especialista de producto y proyectos",
      "codigo": "3519",
      "escalon": "Especialista",
      "apellido": null,
      "familias": [
        "Proyectos y PMO"
      ],
      "unidad": "PMO · Gestión de Proyectos y Lanzamientos",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Proyectos",
      "supervisa_a": [],
      "objetivo": "Planificar, coordinar técnicamente y dar seguimiento a la ejecución de proyectos asignados, lanzamientos de producto, iniciativas departamentales y documentación de procesos de Grupo Kenex, aplicando la metodología estándar de la PMO para asegurar entregables completos, control de cronogramas y presupuestos, y trazabilidad de resultados.",
      "responsabilidades": [
        {
          "proceso": "Planificación, ejecución y cierre de proyectos",
          "items": [
            "Elaborar el plan detallado de cada proyecto asignado —cronograma con hitos, matriz de responsables, análisis de riesgos y presupuesto estimado por rubros con cotizaciones comparativas—.",
            "Conducir las sesiones de arranque y las reuniones semanales de seguimiento con las áreas participantes, registrando avances, bloqueos y consumo presupuestario en la base del portafolio.",
            "Coordinar la puesta en marcha, recabar la aceptación formal de entregables por parte del solicitante y documentar las lecciones aprendidas y la comparación de costo real versus presupuestado al cierre."
          ]
        },
        {
          "proceso": "Gestión de lanzamientos de producto",
          "items": [
            "Notificar anticipadamente la producción y fecha estimada de llegada de nuevos productos, clasificar el tipo de lanzamiento y construir el cronograma integrado por país dentro de la grilla anual.",
            "Verificar la preparación de cada área involucrada —campaña, empaque, exhibición, plan comercial, inventario y soporte— antes de la fecha de salida, alertando a la Gerencia ante riesgos de retraso.",
            "Ejecutar el seguimiento de la salida al mercado por país y conducir al tercer mes el cierre del lanzamiento contrastando venta, tiempos y costo total para su presentación a la dirección."
          ]
        },
        {
          "proceso": "Acompañamiento a iniciativas departamentales",
          "items": [
            "Estructurar el plan inicial de entregables cruzados, responsables y fechas para iniciativas entre dos áreas, registrándolo en la base del portafolio.",
            "Ejecutar las verificaciones programadas a los treinta y sesenta días para confirmar avance y cierre, o escalar a la Gerencia las iniciativas detenidas."
          ]
        },
        {
          "proceso": "Seguimiento del portafolio y reportería a la Junta Directiva",
          "items": [
            "Actualizar semanalmente en la base del portafolio el avance, hitos, estatus, riesgos y ejecución presupuestaria de los proyectos a su cargo.",
            "Preparar y emitir el reporte semanal de portafolio y los resúmenes ejecutivos por proyecto para revisión de la Gerencia y la Junta Directiva."
          ]
        },
        {
          "proceso": "Levantamiento, documentación y validación de procesos",
          "items": [
            "Levantar la operación actual de los procesos priorizados, contrastarla con buenas prácticas, redactar la propuesta deber ser (flujo, riesgos e indicadores) y coordinar su validación con los dueños de proceso y Tecnología.",
            "Acompañar la planificación y medición de adherencia de iniciativas de mejora continua en las áreas operativas."
          ]
        },
        {
          "proceso": "Gestión del presupuesto de proyecto",
          "items": [
            "Estimar los presupuestos por rubro con soporte de cotizaciones, dar seguimiento al consumo mensual reportado por Finanzas y alertar a la Gerencia antes de comprometer gasto cuando se proyecten desvíos superiores al diez por ciento."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Industrial, Administración, Diseño de Producto, Mercadeo o carrera afín.",
        "experiencia": "De 5 a 7 años en gestión técnica de proyectos, lanzamientos de productos comerciales, levantamiento de procesos o coordinación multidisciplinaria en empresas de consumo masivo, distribución o retail.",
        "habilidades": [
          "Planificación de cronogramas, matrices de responsabilidades (RACI), presupuestos y seguimiento de hitos",
          "Gestión de lanzamientos de producto (go-to-market) y coordinación transversal entre áreas",
          "Levantamiento, modelado y documentación de procesos (BPMN) e indicadores de gestión",
          "Excel, Lark (bases de datos y seguimiento de proyectos) y tableros de gestión (Power BI): intermedio",
          "Odoo (ERP): básico (consulta)",
          "Herramientas de IA aplicadas a documentación de procesos y seguimiento de proyectos: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Profesionales (de apoyo)",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Proyectos (PMO)",
          "Innovación y Desarrollo de Productos, Mercadeo, Diseño y Estrategia de Marca y Comercial",
          "Operaciones y Logística, Compras, Postventa, Servicios Generales, TI y Recursos Humanos",
          "Gerencia de Administración y Finanzas (presupuesto y control de gasto de proyecto)"
        ],
        "externas": [
          "Proveedores y contratistas participantes en proyectos y lanzamientos (cotizaciones y cronogramas)",
          "Fábricas y socios comerciales en coordinación de muestras, tiempos de entrega y lanzamientos"
        ]
      },
      "marco_normativo": [
        "Metodología corporativa de gestión de proyectos, lanzamientos y documentación de procesos de Grupo Kenex",
        "Políticas internas de compras, cotizaciones mínimas y control presupuestario de proyectos",
        "Normas de confidencialidad de lanzamientos, precios, costos de desarrollo y documentos internos"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel; exposición eventual en visitas a tiendas o bodegas durante lanzamientos o aperturas.",
        "Psicosociales": "Carga mental por fechas comprometidas de lanzamientos, seguimiento simultáneo de múltiples áreas y preparación de reportes semanales; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de teclado y ratón, fatiga visual."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Especialista de producto y proyectos» (código 3519). Se asigna el escalón «Especialista» (equivale a Coordinador(a) I en la estructura patrón, nivel de competencias «Analistas y especialistas», sin personas a cargo).",
        "En el manual To-Be este perfil participa tanto en Macro 4 (PMO: ejecución de proyectos y lanzamientos de producto 4.4) como en Macro 3 y 6.2 (evaluación técnica de muestras/proveedores en Innovación y Desarrollo de Productos). Validar si en la estructura definitiva las funciones de desarrollo de producto se separan hacia Innovación y Desarrollo de Productos o se mantienen en este rol híbrido.",
        "El factor «Dinero y bienes» se fijó en «Administración presupuestaria» porque estima y controla el consumo presupuestario de los proyectos asignados (sin facultad de aprobación final, que corresponde a la Gerencia de Proyectos)."
      ]
    },
    "director-cadena-de-suministros": {
      "denominacion": "Director(a) Corporativo(a) de Cadena de Suministros",
      "nombre_v6": "Director de Cadena de Suministros",
      "codigo": "6015",
      "escalon": "Director(a)",
      "apellido": "Corporativo",
      "familias": [
        "Sin familia registrada"
      ],
      "unidad": "Dirección de Cadena de Suministro",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Presidente(a) · CEO",
      "supervisa_a": [
        "Gerente Corporativo(a) de Operaciones y Logística",
        "Gerente Corporativo(a) de Inventario"
      ],
      "objetivo": "Dirigir la estrategia corporativa de logística internacional, operaciones de almacén, distribución regional y control de inventarios de Grupo Kenex desde el embarque en origen hasta la entrega a países, tiendas y clientes, asegurando la exactitud del inventario, el cumplimiento de la promesa de entrega y la eficiencia del costo logístico.",
      "responsabilidades": [
        {
          "proceso": "Gobierno logístico, KPIs y excelencia operativa",
          "items": [
            "Definir y someter a la Presidencia y Junta Directiva el cuadro corporativo de indicadores logísticos y los estándares operativos comunes para todas las bodegas del grupo.",
            "Analizar desviaciones estructurales en exactitud de inventario, tiempos de puesta a disposición y costo logístico, acordando planes de mejora en las interfaces con Compras, Comercial y Finanzas.",
            "Impulsar la estandarización y réplica de mejores prácticas operativas desde el almacén principal hacia las bodegas de todos los países."
          ]
        },
        {
          "proceso": "Gestión y control de inventarios",
          "items": [
            "Definir la estrategia corporativa de inventarios, niveles de cobertura, mínimos por bodega y normas de conteo cíclico y ajustes aplicables a toda la región.",
            "Asegurar el cuadre confiable del stock físico contra el sistema en el hub principal y las filiales para entregar inventario depurado a la planificación de compras y reposición.",
            "Supervisar el análisis de diferencias recurrentes de inventario y aprobar planes de control preventivo en conjunto con Administración y Finanzas."
          ]
        },
        {
          "proceso": "Recepción de mercancía importada y costeo en destino",
          "items": [
            "Establecer lineamientos corporativos para la programación de arribos, recepción ágil por tramos y liberación oportuna de mercancía hacia los canales comerciales.",
            "Velar por la consistencia del costeo provisional y definitivo en destino en coordinación con Finanzas y Comercial para resguardar la integridad de los márgenes."
          ]
        },
        {
          "proceso": "Tráfico e importaciones",
          "items": [
            "Definir la estrategia regional de transporte internacional, consolidación de carga y relación con navieras, aerolíneas, agentes de carga y corredores aduanales.",
            "Asegurar la previsibilidad de los tiempos de tránsito y la optimización de los costos de flete, almacenaje y nacionalización entre origen, hub y países."
          ]
        },
        {
          "proceso": "Despacho y última milla",
          "items": [
            "Asegurar el cumplimiento de la promesa de entrega desde el hub principal y las bodegas locales hacia filiales, tiendas, mayoristas y clientes de comercio electrónico.",
            "Establecer criterios corporativos de gestión de flota propia, operadores de última milla, seguridad de despacho y confirmación de entregas."
          ]
        },
        {
          "proceso": "Gestión de reposición inter-compañía (país-hub)",
          "items": [
            "Asegurar la capacidad operativa de preparación, cubicaje y despacho de los pedidos de reposición país-hub conforme a las órdenes de reparto definidas por Compras.",
            "Supervisar la trazabilidad de embarques intercompañía y la confirmación oportuna de cada entrega entre el almacén principal y las filiales."
          ]
        },
        {
          "proceso": "Devoluciones y no conformidades a proveedor",
          "items": [
            "Establecer los criterios corporativos de clasificación y escalamiento de incidencias en recepción y tránsito internacional para evitar pérdidas de plazo en reclamos.",
            "Respaldar la gestión de reclamos de alto impacto ante navieras, operadores logísticos o aduanas y coordinar con Compras los casos atribuibles a proveedores."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Dirigir, desarrollar y evaluar a las gerencias de Operaciones y Logística y de Inventario en el hub principal y los países.",
            "Formular y controlar el presupuesto anual de operaciones logísticas, infraestructura de bodegas, fletes y distribución de la dirección.",
            "Integrar el Comité Directivo y participar en los comités ampliados de Calidad y Mejora Continua, Gobierno del Dato e IA, Finanzas y Riesgos y Comercial."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Industrial, Logística, Administración, Comercio Internacional o carrera afín, y maestría en Cadena de Suministro (Supply Chain), Operaciones o Administración de Empresas (MBA).",
        "experiencia": "Más de 15 años en operaciones logísticas, comercio exterior, gestión de almacenes y cadena de suministro multipaís, incluyendo 5 años o más dirigiendo áreas de cadena de suministro o logística en distribución o retail.",
        "habilidades": [
          "Diseño y dirección de cadenas de suministro multipaís, centros de distribución (hub) y logística internacional",
          "Estrategia y control de inventarios, conteos cíclicos, cobertura y costeo en destino (landed cost)",
          "Comercio exterior, Incoterms, aduanas, regímenes de zona libre y negociación de fletes internacionales",
          "Sistemas de gestión de almacenes (WMS), seguridad industrial en bodega y excelencia operativa",
          "Excel intermedio y lectura ejecutiva de tableros de gestión (Power BI)",
          "Odoo (ERP): básico (consulta y gestión) y Lark: intermedio",
          "Herramientas de IA aplicadas a análisis logístico y productividad ejecutiva: intermedio",
          "Inglés: avanzado"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Excepcional",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Presidencia y Comité Directivo",
          "Dirección Corporativa de Compras (Planificación de Compras y Reabastecimiento)",
          "Dirección Corporativa Comercial (Ventas, Retail, Mayor, E-commerce y Postventa)",
          "Dirección Corporativa de Administración y Finanzas (contabilidad, tesorería e importaciones)",
          "Gerencia de Operaciones y Logística, PMO y Tecnología y Sistemas"
        ],
        "externas": [
          "Navieras, aerolíneas, operadores logísticos internacionales (freight forwarders) y agentes aduanales",
          "Empresas de transporte terrestre, couriers y operadores de última milla",
          "Proveedores de infraestructura de bodega, equipamiento logístico y seguros de carga",
          "Autoridades aduanales y portuarias (en instancias de alto nivel)"
        ]
      },
      "marco_normativo": [
        "Normativa aduanera, portuaria, de comercio exterior y de regímenes de zona libre vigente en los países de operación",
        "Normativa de seguridad y salud ocupacional aplicable a almacenes, transporte de carga y manejo de mercancía",
        "Políticas internas de control de inventarios, recepción, despachos, matriz de aprobación y confidencialidad de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas en oficina; exposición eventual a ruido, calor y caídas a distinto nivel durante inspecciones en bodegas y patios de carga.",
        "Mecánicos": "Exposición eventual a tránsito de montacargas, transpaletas y carga apilada durante visitas a centros de distribución.",
        "Psicosociales": "Alta responsabilidad por la continuidad del abastecimiento regional, picos estacionales de arribos y despachos, jornadas extendidas y viajes frecuentes entre países.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantallas y fatiga por traslados entre países y centros operativos."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Director de Cadena de Suministros» (código 6015). Se incorpora la forma inclusiva y el apellido «Corporativo» conforme a estructura-tobe-datos.js («Dirección de Cadena de Suministro»).",
        "Sin familia registrada en V6: figura bajo «Sin familia registrada» y con 0 ocupantes hoy («Sin ocupantes hoy») en reclasificacion-datos.js; validar su asignación definitiva a la familia «Dirección Corporativa» o «Logística, Bodega y Abastecimiento».",
        "En estructura-tobe-datos.js esta dirección supervisa las gerencias corporativas de Operaciones y Logística e Inventario (y las gerencias país de Operaciones y Logística), mientras que el catálogo V6 agrupa el nivel gerencial del área en el código 4513 («Gerente de Operaciones y Logística»). Validar si se incorporará una gerencia específica de Inventario.",
        "En el manual de procesos To-Be (Macro 7), la capa de gobierno aparece asignada al rol «Gerente de Operaciones y Logística»; al activarse la Dirección Corporativa (6015), las decisiones estratégicas, políticas de inventario y gobierno logístico se consolidan en este cargo."
      ]
    },
    "director-compras": {
      "denominacion": "Director(a) Corporativo(a) de Compras",
      "nombre_v6": "Director de Compras",
      "codigo": "6014",
      "escalon": "Director(a)",
      "apellido": "Corporativo",
      "familias": [
        "Sin familia registrada"
      ],
      "unidad": "Dirección de Compras",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Presidente(a) · CEO",
      "supervisa_a": [
        "Coordinador(a) de Compras",
        "Coordinador(a) Corporativo(a) de Planificación de Compras y Reabastecimiento"
      ],
      "objetivo": "Dirigir la estrategia corporativa de compras internacionales, abastecimiento de marcas propias y representadas, planificación de reabastecimiento país-hub y procura interna de Grupo Kenex en todos los países, asegurando la disponibilidad oportuna de producto, condiciones comerciales competitivas y el cumplimiento de una política única de compras en toda la región.",
      "responsabilidades": [
        {
          "proceso": "Planificación de demanda y S&OP",
          "items": [
            "Liderar junto con el Comité Comercial el ciclo periódico de planificación de demanda y S&OP integrando proyecciones comerciales, inventario cuadrado, mercancía en tránsito y techo presupuestario.",
            "Priorizar el plan de suministro por cobertura crítica y rotación cuando la demanda exceda la capacidad financiera aprobada, dejando trazabilidad de las decisiones.",
            "Aprobar y distribuir el plan consolidado de suministro separado por marca como base vinculante para las órdenes de compra internacionales."
          ]
        },
        {
          "proceso": "Gestión del ciclo de vida del proveedor (SRM)",
          "items": [
            "Definir la estrategia corporativa de búsqueda, calificación y diversificación de fábricas y proveedores internacionales y locales para mitigar riesgos de dependencia.",
            "Homologar nuevos proveedores junto con el Comité Comercial validando evaluación técnica de muestras, solidez documental y condiciones comerciales y de pago.",
            "Evaluar periódicamente el scorecard de desempeño de proveedores (entrega, calidad, precio y concentración) para decidir renovaciones, planes de mejora o salidas ordenadas."
          ]
        },
        {
          "proceso": "Compra internacional a marca representada (Casio)",
          "items": [
            "Dirigir la relación comercial y la colocación de pedidos mensuales de catálogo y repuestos de la marca representada conforme a las asignaciones de la casa matriz y el plan de suministro.",
            "Aprobar la composición final de las órdenes de compra, las cotizaciones de flete y las instrucciones de pago dentro del calendario pactado para habilitar el embarque hacia el hub."
          ]
        },
        {
          "proceso": "Compra internacional a marca propia (Cubitt)",
          "items": [
            "Dirigir la contratación y emisión de órdenes de producción, repuestos y material POP en origen para la marca propia con base en las especificaciones aprobadas por Innovación y Desarrollo de Productos.",
            "Negociar precios, volúmenes mínimos, tiempos de fabricación, condiciones de anticipo y modalidad de envío marítimo o aéreo junto con el Comité Comercial.",
            "Asegurar el seguimiento integral de las órdenes en producción hasta su embarque y la entrega oportuna de información de salida a Cadena de Suministro."
          ]
        },
        {
          "proceso": "Gestión de reposición inter-compañía (país-hub)",
          "items": [
            "Supervisar la planificación de compras y la asignación equitativa de inventario desde el hub de Panamá hacia cada país según cobertura objetivo, demanda y disponibilidad real.",
            "Asegurar la emisión oportuna de las órdenes de reparto y reabastecimiento que ejecuta Cadena de Suministro y validar el mantenimiento centralizado del maestro de precios."
          ]
        },
        {
          "proceso": "Compra local de bienes y servicios por país",
          "items": [
            "Dictar y mantener la política única de compras internas y procura para todos los países, definiendo reglas de cotización, homologación de proveedores locales y niveles de autorización.",
            "Autorizar compras locales que superen el umbral de aprobación del país o impliquen cambio de proveedor en rubros recurrentes, asegurando visibilidad regional del gasto."
          ]
        },
        {
          "proceso": "Gobierno, política y control de compras",
          "items": [
            "Conducir revisiones periódicas de cumplimiento de la política de compras, matriz de aprobación, desviaciones de gasto y márgenes de compra junto con Finanzas y Comercial.",
            "Proponer a la Junta Directiva actualizaciones de políticas, umbrales de autorización e indicadores de gestión de abastecimiento y asegurar su publicación en todos los países."
          ]
        },
        {
          "proceso": "Devoluciones y no conformidades a proveedor",
          "items": [
            "Conducir los reclamos comerciales de alto nivel ante fábricas o casas matrices cuando la no conformidad de mercancía sea responsabilidad del proveedor.",
            "Negociar y formalizar soluciones de reposición, notas de crédito o devolución de lotes en coordinación con Cadena de Suministro y Administración y Finanzas."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Dirigir, desarrollar y evaluar a las coordinaciones corporativas de compras de marcas, planificación de reabastecimiento y compras internas.",
            "Administrar el presupuesto de compra y abastecimiento dentro de los techos financieros aprobados, en estrecha coordinación con la Dirección de Finanzas.",
            "Integrar el Comité Directivo, el Comité Comercial y el Comité de Finanzas y Riesgos, asegurando la continuidad operativa y el respaldo de las decisiones clave de compra."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración de Empresas, Comercio Internacional, Ingeniería Industrial o carrera afín, y maestría en Cadena de Suministro, Comercio Internacional o Administración de Empresas (MBA).",
        "experiencia": "Más de 15 años en compras internacionales, abastecimiento estratégico, planificación de inventarios y negociación con fábricas y marcas globales, incluyendo 5 años o más dirigiendo áreas de compras en empresas de distribución o retail multipaís.",
        "habilidades": [
          "Planificación de ventas y operaciones (S&OP), abastecimiento estratégico y gestión de reposición multipaís",
          "Compras internacionales en Asia y casa matriz de marcas representadas, Incoterms y negociación contractual",
          "Gestión del ciclo de vida de proveedores (SRM), homologación, evaluación por scorecard y gestión de riesgos de suministro",
          "Análisis financiero de márgenes, flujo de caja de compras y procura corporativa de bienes y servicios",
          "Excel intermedio y lectura ejecutiva de tableros de gestión (Power BI)",
          "Odoo (ERP): intermedio y Lark: intermedio",
          "Herramientas de IA aplicadas a análisis de demanda, cotizaciones y negociación: intermedio",
          "Inglés: avanzado"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Excepcional",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Presidencia y Comité Directivo",
          "Comité Comercial y Comité de Finanzas y Riesgos",
          "Dirección Corporativa de Innovación y Desarrollo de Productos (especificaciones y muestras)",
          "Dirección Corporativa de Cadena de Suministros (inventario cuadrado, embarques y despachos)",
          "Dirección Corporativa Comercial y Dirección Corporativa de Administración y Finanzas"
        ],
        "externas": [
          "Casas matrices de marcas representadas (Casio) y fábricas proveedoras en Asia y otras regiones",
          "Proveedores internacionales de repuestos y material POP",
          "Proveedores locales calificados de insumos, equipamiento, mobiliario y servicios corporativos",
          "Agentes de sourcing en origen y asesores de comercio exterior"
        ]
      },
      "marco_normativo": [
        "Política corporativa de compras, matriz de aprobación y código de ética en la relación con proveedores de Grupo Kenex",
        "Normativa de comercio internacional, Incoterms, contratación mercantil y requisitos de importación vigentes en los países de operación",
        "Políticas internas de control presupuestario, propiedad intelectual sobre desarrollos propios y confidencialidad comercial"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por decisiones de compra de elevado impacto financiero, negociación en distintos husos horarios (Asia y región), jornadas extendidas y viajes internacionales frecuentes.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantallas y fatiga derivada de vuelos y desplazamientos largos."
      },
      "notas": [
        "Nombre literal en catálogo V6: «Director de Compras» (código 6014). Se incorpora la forma inclusiva y el apellido «Corporativo» conforme a estructura-tobe-datos.js («Dirección de Compras»).",
        "Sin familia registrada en V6: figura bajo «Sin familia registrada» y con 0 ocupantes hoy («Sin ocupantes hoy») en reclasificacion-datos.js; validar su asignación definitiva a la familia «Dirección Corporativa» o a una familia de Compras y Abastecimiento.",
        "En estructura-tobe-datos.js esta dirección supervisa las coordinaciones de Compras Casio, Compras Cubitt, Planificación de Compras y Reabastecimiento y Compras Internas · Procura, ninguna de las cuales cuenta aún con código individual en el catálogo V6; validar su creación o mapeo.",
        "En el manual de procesos To-Be (Macro 6), varias responsabilidades figuran asignadas al Comité Comercial o a la Dirección Comercial como situación transitoria; esta ficha consolida el rol de autoridad de compras bajo la Dirección Corporativa de Compras conforme a estructura-tobe-datos.js."
      ]
    },
    "consultor-juridico": {
      "denominacion": "Consultor(a) Jurídico(a)",
      "nombre_v6": "Consultor(a) Jurídico(a)",
      "codigo": "5010",
      "escalon": "Gerente",
      "apellido": "Corporativo",
      "familias": [
        "Dirección Corporativa"
      ],
      "unidad": "Presidencia · Consultoría Jurídica",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Presidente(a) · CEO",
      "supervisa_a": [],
      "objetivo": "Dirigir la asesoría jurídica corporativa, el marco contractual, la estructura societaria, la protección de propiedad intelectual y el cumplimiento regulatorio de Grupo Kenex en todos los países donde opera, asegurando la prevención de riesgos legales, la coherencia normativa entre sociedades y la defensa efectiva de los intereses patrimoniales y reputacionales del grupo ante la Presidencia y la Junta Directiva.",
      "responsabilidades": [
        {
          "proceso": "Gobierno de la política jurídica del grupo",
          "items": [
            "Definir y mantener vigente la política jurídica corporativa, incluyendo los criterios de contratación con terceros, los modelos de acuerdos de confidencialidad y los umbrales de delegación de firma en todas las sociedades del grupo.",
            "Coordinar la red de bufetes locales y asesores laborales, mercantiles y tributarios de cada país para garantizar criterios jurídicos homogéneos y respuestas oportunas a las direcciones corporativas y gerencias país."
          ]
        },
        {
          "proceso": "Gestión del ciclo de vida contractual",
          "items": [
            "Elaborar, revisar y negociar las cláusulas legales de los contratos estratégicos y operativos del grupo con fábricas, casas matrices de marcas representadas, socios, distribuidores, arrendadores, licenciantes y proveedores críticos.",
            "Validar jurídicamente los instrumentos contractuales antes de su suscripción por los apoderados facultados y asegurar el resguardo centralizado de originales y el control de vencimientos, renovaciones y penalidades."
          ]
        },
        {
          "proceso": "Gestión de la estructura societaria y de las representaciones legales",
          "items": [
            "Supervisar el mantenimiento legal de todas las sociedades operativas, intermediarias e inmobiliarias del grupo en cada jurisdicción, asegurando constituciones, reformas estatutarias, actas y obligaciones societarias anuales al día.",
            "Gestionar el otorgamiento, actualización y revocatoria de poderes y representaciones legales ante los registros mercantiles correspondientes en coordinación con los bufetes locales."
          ]
        },
        {
          "proceso": "Protección de la propiedad intelectual y de la marca",
          "items": [
            "Dirigir el registro, renovación y defensa de las marcas propias, diseños industriales, nombres comerciales y dominios del grupo en los mercados actuales y de expansión proyectada.",
            "Revisar las condiciones legales de uso de marca en contratos con franquiciados, socios, distribuidores y licencias de terceros, impulsando acciones legales ante usos indebidos o circulación de producto no autorizado."
          ]
        },
        {
          "proceso": "Cumplimiento regulatorio y atención de fiscalizaciones",
          "items": [
            "Supervisar el inventario corporativo de obligaciones regulatorias no tributarias por país —protección al consumidor, licencias de funcionamiento, permisología de producto y normativa laboral de personal extranjero— verificando su vigencia con las áreas responsables.",
            "Dirigir la estrategia jurídica y validar las respuestas formales ante requerimientos, inspecciones o fiscalizaciones de entes reguladores hasta el cierre documentado de cada hallazgo."
          ]
        },
        {
          "proceso": "Gestión de contingencias, litigios y asesoría legal especializada",
          "items": [
            "Evaluar tempranamente contingencias legales, reclamos formales y riesgos de exposición, recomendando a la Presidencia y a la Junta Directiva la estrategia de defensa o negociación más conveniente.",
            "Designar y supervisar a los abogados litigantes o especialistas externos, cuantificando la exposición financiera para reporte a Finanzas y documentando lecciones preventivas al cierre de cada caso."
          ]
        },
        {
          "proceso": "Gobierno de la relación familia-empresa",
          "items": [
            "Revisar jurídicamente las actualizaciones del protocolo familiar, los estatutos societarios y la documentación legal vinculada a las asambleas de accionistas y órganos de gobierno para asegurar su validez y exigibilidad."
          ]
        },
        {
          "proceso": "Gobierno de socios, distribuidores y operaciones tercerizadas",
          "items": [
            "Estructurar y validar los acuerdos societarios, contratos de distribución, franquicias y operaciones tercerizadas bajo marca, velando por la protección del negocio y el cumplimiento de cláusulas de reporte y salida."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Participar como integrante ampliado en el Comité de Finanzas y Riesgos y en el Comité de Gobierno del Dato e IA para aportar criterio legal sobre contratos de alto compromiso, privacidad, protección de datos y uso de inteligencia artificial.",
            "Administrar el presupuesto anual de asesoría jurídica externa, honorarios de bufetes, registros de propiedad intelectual y gastos notariales y registrales del grupo."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Derecho (Abogado con habilitación profesional vigente) y posgrado (especialización o maestría) en Derecho Corporativo, Mercantil, Internacional o Propiedad Intelectual.",
        "experiencia": "De 10 a 15 años en derecho corporativo, contratación internacional, propiedad intelectual y gobierno societario, incluyendo 5 años o más dirigiendo consultorías jurídicas o gerencias legales en grupos empresariales multipaís de retail, distribución o consumo masivo.",
        "habilidades": [
          "Derecho societario multipaís, contratación mercantil internacional, franquicias, licencias y distribución",
          "Propiedad intelectual, registro y defensa de marcas, protección de datos y cumplimiento regulatorio",
          "Gestión de litigios, resolución alternativa de conflictos y coordinación de bufetes externos internacionales",
          "Redacción jurídica de alta precisión, negociación contractual compleja y análisis de riesgos legales",
          "Excel y Lark (gestión documental y control de vencimientos contractuales): intermedio",
          "Odoo (ERP): básico (consulta)",
          "Herramientas de IA aplicadas a revisión documental, síntesis normativa y control de contratos: intermedio",
          "Inglés: avanzado (redacción y negociación de contratos internacionales con fábricas, casas matrices y licenciantes)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Ninguna",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Presidencia y Junta Directiva",
          "Comité de Finanzas y Riesgos y Comité de Gobierno del Dato e IA (formato ampliado)",
          "Direcciones Corporativas (Comercial, Compras, Cadena de Suministro, Innovación y Desarrollo de Productos, Diseño y Estrategia de Marca, Finanzas y Desarrollo Corporativo)",
          "Gerencias Corporativas de Staff (Tecnología, Gobernanza del Dato y Cumplimiento, Gobierno de IA y PMO) y Coordinación de Relaciones Corporativas",
          "Gerencias País de Administración y Finanzas y de Recursos Humanos"
        ],
        "externas": [
          "Bufetes jurídicos externos y asesores laborales, tributarios y registrales en cada país de operación",
          "Registros mercantiles, notarías, oficinas de propiedad intelectual y entes reguladores o fiscalizadores",
          "Representantes legales de casas matrices de marcas representadas, licenciantes, fábricas, socios, franquiciados y arrendadores"
        ]
      },
      "marco_normativo": [
        "Legislación mercantil, societaria, civil, laboral, aduanera, de protección al consumidor y de protección de datos vigente en cada país donde opera Grupo Kenex",
        "Convenios y normativa nacional e internacional de propiedad intelectual, marcas, derechos de autor y comercio exterior",
        "Estatutos societarios, protocolo familiar, política jurídica corporativa y matriz de delegación de firmas de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por la exposición legal, patrimonial y reputacional del grupo, manejo de contingencias y fiscalizaciones con plazos perentorios, confidencialidad estricta y coordinación simultánea en varias jurisdicciones.",
        "Disergonómicos": "Posturas sedentarias prolongadas, lectura intensiva de documentación extensa y uso continuo de pantalla."
      },
      "notas": [
        "Cargo incorporado desde la Estructura Organizativa To-Be (unidad de staff sobre la línea de la Presidencia, sin réplica por país) con código nuevo 5010 en serie de gerencias corporativas.",
        "En el manual de procesos To-Be (Macro 18) consolida las responsabilidades asignadas a la asesoría jurídica corporativa y la articulación de bufetes externos locales; el trabajo especializado por país se contrata externamente.",
        "No registra reportes directos en la estructura To-Be actual («Personas: Ninguna»); en caso de formalizarse una posición interna de asistencia jurídica o abogado de apoyo a tiempo parcial en nómina, actualizar «supervisa_a» y el factor «Personas»."
      ]
    },
    "coordinador-relaciones-corporativas": {
      "denominacion": "Coordinador(a) de Relaciones Corporativas",
      "nombre_v6": "Coordinador(a) de Relaciones Corporativas",
      "codigo": "3524",
      "escalon": "Coordinador(a) I",
      "apellido": "Corporativo",
      "familias": [
        "Dirección Corporativa"
      ],
      "unidad": "Presidencia · Coordinación de Relaciones Corporativas",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Presidente(a) · CEO",
      "supervisa_a": [],
      "objetivo": "Coordinar la agenda y el despacho ejecutivo de la Presidencia, el registro y seguimiento de los acuerdos de los órganos de gobierno, la comunicación institucional interna y externa con una sola voz y las relaciones públicas y gremiales de Grupo Kenex, asegurando alineación ejecutiva, trazabilidad de decisiones y coherencia reputacional en todos los países.",
      "responsabilidades": [
        {
          "proceso": "Preparación y conducción de las sesiones de los órganos de gobierno",
          "items": [
            "Coordinar el calendario anual, las convocatorias y la logística en las distintas zonas horarias para las sesiones de la Junta Directiva, el Comité Directivo y los órganos de gobierno que convoque la Presidencia.",
            "Integrar la agenda priorizada en formato ejecutivo con los insumos de las direcciones corporativas, circular oportunamente los soportes previos y levantar la minuta formal de cada sesión."
          ]
        },
        {
          "proceso": "Registro, seguimiento y cierre de los acuerdos de gobierno",
          "items": [
            "Documentar en el registro oficial todas las decisiones adoptadas en sesiones de gobierno o fuera de sesión, precisando responsable, plazo, entregable esperado y nivel de urgencia.",
            "Comunicar las conclusiones a los responsables, realizar seguimiento periódico de cumplimiento con las direcciones y la PMO, y reportar a la Presidencia los acuerdos cerrados o que requieran reescalamiento."
          ]
        },
        {
          "proceso": "Gobierno de la relación familia-empresa",
          "items": [
            "Coordinar la convocatoria, preparación documental y registro de actas de las sesiones del Consejo de Familia y de la asamblea anual de accionistas bajo los lineamientos de la Presidencia y del protocolo familiar.",
            "Custodiar de forma confidencial las versiones vigentes de la documentación de gobierno corporativo y familiar en los repositorios oficiales autorizados."
          ]
        },
        {
          "proceso": "Comunicación institucional interna y gestión de la cultura",
          "items": [
            "Actuar como canal único de comunicación institucional del grupo, recibiendo los requerimientos de las direcciones sobre hitos, proyectos, talento o cambios organizativos para redactar y emitir mensajes con una sola voz.",
            "Coordinar la difusión homogénea de comunicados corporativos en todos los países, apoyar la organización del encuentro anual con el personal y visitas institucionales, y gestionar los canales internos oficiales del grupo."
          ]
        },
        {
          "proceso": "Gestión de la identidad y del sistema de marca",
          "items": [
            "Velar por que todos los comunicados institucionales, presentaciones corporativas y piezas de relaciones públicas de Grupo Kenex respeten la identidad corporativa y el manual de marca vigente, distinguiendo la comunicación del grupo de la comunicación comercial de sus marcas."
          ]
        },
        {
          "proceso": "Gestión de solicitudes y tráfico creativo",
          "items": [
            "Canalizar mediante el formulario único las solicitudes de diseño gráfico o audiovisual para comunicaciones institucionales ante Diseño y Estrategia de Marca, verificando contenido, tono corporativo y fechas de publicación antes de su difusión."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Coordinar la agenda ejecutiva, la correspondencia de alto nivel y el despacho diario de la Presidencia, filtrando prioridades y asegurando respuesta oportuna a direcciones y actores externos.",
            "Gestionar las relaciones públicas corporativas y atender los vínculos institucionales del grupo con cámaras empresariales, gremios y organizaciones aliadas bajo la supervisión de la Presidencia.",
            "Integrar el Comité de Cultura Organizacional en su formato principal junto con Desarrollo Corporativo, Formación y Diseño y Estrategia de Marca."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Comunicación Social, Relaciones Públicas, Administración de Empresas, Relaciones Internacionales o carrera afín.",
        "experiencia": "De 5 a 7 años en comunicación corporativa, relaciones públicas, secretaría ejecutiva de juntas directivas o coordinación de despacho presidencial en empresas medianas o grupos multipaís.",
        "habilidades": [
          "Redacción ejecutiva e institucional, elaboración de actas de gobierno y vocería escrita corporativa",
          "Gestión de relaciones públicas, protocolo empresarial y vinculación con cámaras y gremios",
          "Planificación de agenda ejecutiva multipaís, gestión de comunicaciones internas y seguimiento de acuerdos",
          "Lark (documentos, calendarios, seguimiento de acuerdos y canales internos) y Excel: intermedio",
          "Herramientas de presentación ejecutiva y gestión de piezas comunicacionales: intermedio",
          "Herramientas de IA aplicadas a redacción institucional, síntesis de minutas y planificación editorial: intermedio",
          "Inglés: intermedio-avanzado (coordinación y comunicaciones con actores internacionales)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Ninguna",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Presidencia, Junta Directiva y Consejo de Familia",
          "Comité Directivo y Comité de Cultura Organizacional",
          "Direcciones Corporativas y Gerencias Corporativas de Staff (PMO, Tecnología y Gobierno de IA)",
          "Consultoría Jurídica y Dirección de Diseño y Estrategia de Marca (piezas institucionales)",
          "Equipos de Recursos Humanos y Mercadeo en todos los países (despliegue interno)"
        ],
        "externas": [
          "Cámaras empresariales, asociaciones gremiales y grupos empresariales",
          "Medios de comunicación institucionales, agencias de relaciones públicas y organizadores de eventos corporativos",
          "Despachos ejecutivos de casas matrices, socios estratégicos y entidades institucionales"
        ]
      },
      "marco_normativo": [
        "Estatutos societarios, protocolo familiar y lineamientos de gobierno corporativo de Grupo Kenex",
        "Políticas internas de comunicación institucional, manejo de crisis reputacional, confidencialidad y resguardo documental",
        "Manual de identidad corporativa y lineamientos de uso de marca de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel; desplazamientos ocasionales a eventos o sedes institucionales.",
        "Psicosociales": "Alta exigencia de confidencialidad, manejo simultáneo de prioridades ejecutivas de la Presidencia, coordinación en múltiples husos horarios y plazos ajustados para comunicaciones o sesiones de gobierno.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso intensivo de teclado y pantalla y fatiga visual."
      },
      "notas": [
        "Cargo incorporado desde la Estructura Organizativa To-Be (unidad sobre la línea de la Presidencia, al costado opuesto de Consultoría Jurídica) con código nuevo 3524 en escalón Coordinador(a) I corporativo.",
        "Evoluciona el rol previo de asistencia ejecutiva a la Presidencia sumando formalmente la comunicación institucional interna y externa, las relaciones públicas y los vínculos con grupos empresariales; la comunicación comercial de marcas permanece en Mercadeo y en Diseño y Estrategia de Marca.",
        "No supervisa posiciones en línea directa («Personas: Ninguna»); ejerce coordinación transversal con las direcciones para el seguimiento de acuerdos y la emisión unificada de mensajes corporativos."
      ]
    },
    "gerente-gobierno-ia": {
      "denominacion": "Gerente Corporativo(a) de Gobierno de IA",
      "nombre_v6": "Gerente Corporativo(a) de Gobierno de IA",
      "codigo": "5012",
      "escalon": "Gerente",
      "apellido": "Corporativo",
      "familias": [
        "Sistemas, Tecnología y Datos"
      ],
      "unidad": "Presidencia · Gobierno de IA",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Presidente(a) · CEO",
      "supervisa_a": [],
      "objetivo": "Dirigir el gobierno de la inteligencia artificial y la inteligencia de negocio (BI) de Grupo Kenex en todos los países, fijando la política y los estándares éticos y de calidad del dato, liderando el Comité de Gobierno del Dato e IA y convirtiendo los datos certificados en tableros, modelos analíticos y soluciones de automatización que generen valor medible sin comprometer la seguridad ni la integridad de la información.",
      "responsabilidades": [
        {
          "proceso": "Gobierno de la adopción de inteligencia artificial y de la información del grupo",
          "items": [
            "Definir y mantener vigente la política corporativa de adopción de inteligencia artificial, criterios éticos, niveles de autonomía permitidos y lineamientos de uso responsable de datos en todas las unidades y países.",
            "Velar por el principio de certificar el dato antes de habilitar cualquier agente o automatización, auditando el cumplimiento de la política y nivelando las expectativas ejecutivas sobre el alcance y retorno de la IA."
          ]
        },
        {
          "proceso": "Identificación, priorización y aprobación de casos de uso de IA y automatización",
          "items": [
            "Mantener el inventario único de casos de uso de IA y automatización propuestos y activos en el grupo, evaluando su valor de negocio, viabilidad, calidad de datos requeridos y perfil de riesgo.",
            "Someter al Comité de Gobierno del Dato e IA la priorización, aprobación y definición del nivel de autonomía de cada caso de uso, determinando su vía de construcción y remitiendo los aprobados a Tecnología para revisión técnica e implantación."
          ]
        },
        {
          "proceso": "Formación y certificación en competencias digitales y de inteligencia artificial",
          "items": [
            "Definir junto con Desarrollo Corporativo y Formación los contenidos técnicos, niveles de habilitación y criterios de certificación en inteligencia artificial y analítica para los distintos escalones del grupo.",
            "Acompañar la adopción real de las herramientas autorizadas, midiendo el uso efectivo frente a la formación impartida y promoviendo buenas prácticas a través de la red corporativa de constructores."
          ]
        },
        {
          "proceso": "Captación y normalización de datos de origen",
          "items": [
            "Establecer los estándares de normalización, homologación de nomenclaturas de producto y reglas de integración que deben cumplir las fuentes internas y de terceros para alimentar la fuente única de la verdad.",
            "Articular con Tecnología, Gobernanza del Dato y Cumplimiento la disponibilidad controlada, oportuna y segura de las extracciones de datos desde el ERP, puntos de venta y plataformas digitales."
          ]
        },
        {
          "proceso": "Control de calidad y gobierno de la fuente de la verdad",
          "items": [
            "Definir las reglas de calidad, validación de integridad y diccionario oficial de medidas e indicadores del repositorio corporativo, asegurando que exista una sola cifra oficial por dominio de negocio.",
            "Someter a decisión del Comité de Gobierno del Dato e IA la resolución de discrepancias sobre definiciones oficiales y dueños de dato, monitoreando la corrección de defectos en el origen."
          ]
        },
        {
          "proceso": "Gestión del calendario de entrega de datos con las fuentes",
          "items": [
            "Gobernar el calendario corporativo de entrega de información y las plantillas mínimas exigidas a cuentas de terceros y áreas internas, escalando ante las gerencias comerciales o funcionales los incumplimientos recurrentes que afecten la visibilidad del negocio."
          ]
        },
        {
          "proceso": "Desarrollo de modelos analíticos y reglas de negocio",
          "items": [
            "Dirigir el diseño, validación estadística y calibración periódica de los modelos analíticos de proyección de demanda, salud de inventario y desempeño comercial junto con las áreas usuarias.",
            "Asegurar la documentación rigurosa de heurísticas, supuestos y límites de cada modelo antes de su pase a producción y uso en decisiones ejecutivas."
          ]
        },
        {
          "proceso": "Construcción, publicación y mantenimiento de tableros",
          "items": [
            "Priorizar y gobernar la cartera única de productos analíticos y tableros corporativos por área y país, definiendo frecuencias de actualización, arquitectura visual y criterios de acceso por rol.",
            "Coordinar con Tecnología la administración de la capacidad de cómputo, las licencias analíticas y el desempeño sostenido del entorno de inteligencia de negocio."
          ]
        },
        {
          "proceso": "Documentación, habilitación y medición del uso de los productos analíticos",
          "items": [
            "Asegurar que cada tablero o modelo liberado cuente con manual de usuario, diccionario de medidas y habilitación a usuarios clave en los países.",
            "Medir periódicamente la adopción real de los productos analíticos en la plataforma para impulsar acciones de refuerzo o retirar reportes en desuso."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Liderar y convocar el Comité de Gobierno del Dato e IA, asegurando la separación de funciones entre la aprobación de usos de IA (Gobierno de IA) y su implantación y operación técnica (Tecnología, Gobernanza del Dato y Cumplimiento).",
            "Dirigir por misiones el trabajo de la red corporativa de constructores de IA con base en las prioridades del Comité, emitiendo retroalimentación escrita sobre su desempeño al jefe funcional de cada participante sin duplicar líneas de mando.",
            "Administrar el presupuesto de herramientas analíticas, consultorías especializadas en datos e IA y pilotos aprobados por el Comité y la Presidencia."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería de Sistemas, Ciencias de la Computación, Ciencia de Datos, Estadística, Ingeniería Industrial o carrera afín, y posgrado (especialización o maestría) en Inteligencia Artificial, Analítica de Datos, Gobierno de Datos o Transformación Digital.",
        "experiencia": "De 10 a 15 años en inteligencia de negocio, gobierno de datos, analítica avanzada o adopción empresarial de inteligencia artificial, incluyendo 5 años o más dirigiendo áreas de datos, analítica o transformación digital en empresas comerciales, de retail o grupos multipaís.",
        "habilidades": [
          "Gobierno de inteligencia artificial (marcos éticos, gestión de riesgos, niveles de autonomía y evaluación de retorno)",
          "Gobierno del dato, calidad de información, diccionarios de indicadores y arquitectura de inteligencia de negocio (BI)",
          "Modelado analítico, estadística aplicada, procesos ETL y diseño de soluciones de automatización y agentes de IA",
          "Power BI (o plataforma BI equivalente), SQL y modelado de datos: avanzado",
          "Excel avanzado, Lark: intermedio y Odoo (ERP): básico (entendimiento de estructura de datos)",
          "Herramientas y ecosistemas de IA generativa y agentes empresariales: avanzado",
          "Inglés: avanzado (lectura técnica, evaluación de plataformas y relación con partners internacionales)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Ninguna",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Presidencia y Junta Directiva",
          "Comité de Gobierno del Dato e IA (que lidera y convoca) y Comité Directivo",
          "Gerencia Corporativa de Tecnología, Gobernanza del Dato y Cumplimiento (par operativo e implantador)",
          "Direcciones Corporativas (Comercial, Finanzas, Compras, Cadena de Suministro, Innovación y Desarrollo de Productos, Diseño y Estrategia de Marca y Desarrollo Corporativo) y PMO",
          "Consultoría Jurídica (privacidad y cumplimiento) y red corporativa de constructores de IA en todos los países"
        ],
        "externas": [
          "Proveedores y partners de plataformas de inteligencia de negocio, analítica avanzada e inteligencia artificial",
          "Consultores especializados en gobierno del dato, ética de IA y arquitectura analítica",
          "Comunidades técnicas y referentes de mejores prácticas en adopción responsable de IA"
        ]
      },
      "marco_normativo": [
        "Política corporativa de gobierno de inteligencia artificial, gobierno del dato y uso responsable de herramientas digitales de Grupo Kenex",
        "Leyes de protección de datos personales, privacidad, propiedad intelectual y seguridad de la información vigentes en los países de operación",
        "Marcos internacionales de referencia en gestión de riesgos de IA y gobierno de datos, y políticas internas de seguridad tecnológica y matriz de aprobación"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta exigencia analítica y estratégica, presión por confiabilidad de cifras ejecutivas y decisiones de adopción tecnológica transversal, coordinación simultánea con múltiples áreas y países.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de múltiples pantallas y fatiga visual."
      },
      "notas": [
        "Cargo incorporado desde la Estructura Organizativa To-Be (gerencia corporativa de staff que reporta directamente a la Presidencia, al lado de Tecnología, Gobernanza del Dato y Cumplimiento) con código nuevo 5012.",
        "Posición sin ocupante actual («Sin ocupantes hoy»); concentra tanto el gobierno de IA (Macro 5) como la inteligencia de negocio corporativa (Macro 15) bajo el principio de separación de funciones: aprueba los usos de IA junto con el Comité, mientras Tecnología los implanta y opera.",
        "No cuenta con reportes jerárquicos directos iniciales («Personas: Ninguna»); conduce por misiones la red de constructores de IA sin alterar su dependencia orgánica. Validar a futuro la adscripción de analistas de BI."
      ]
    },
    "gerente-desarrollo-calidad-productos": {
      "denominacion": "Gerente Corporativo(a) de Desarrollo y Calidad de Productos",
      "nombre_v6": "Gerente Corporativo(a) de Desarrollo y Calidad de Productos",
      "codigo": "5013",
      "escalon": "Gerente",
      "apellido": "Corporativo",
      "familias": [
        "Innovación y Producto"
      ],
      "unidad": "Dirección de Innovación y Desarrollo de Productos · Desarrollo y Calidad de Productos",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) Corporativo(a) de Innovación y Desarrollo de Productos",
      "supervisa_a": [
        "Coordinador(a) Corporativo(a) de Diseño Industrial"
      ],
      "objetivo": "Dirigir el desarrollo integral, el diseño físico, digital y de empaque, la validación de muestras, las licencias de marca de terceros y el aseguramiento de calidad en mercado de los productos de marca propia de Grupo Kenex, actuando como dueño único de la especificación para entregar productos listos para compra y lanzamiento que cumplan el sistema de marca, los costos objetivo y los estándares de calidad.",
      "responsabilidades": [
        {
          "proceso": "Generación y evaluación de oportunidades de producto",
          "items": [
            "Recibir y analizar el brief de consumidor entregado por Mercadeo junto con oportunidades de fabricantes, evaluando viabilidad de diseño, costos estimados, empaque, licencias y calendario de desarrollo.",
            "Proponer anualmente el plan de productos nuevos y sus fechas de desarrollo para someter la colección al Comité Comercial y habilitar el calendario de lanzamientos."
          ]
        },
        {
          "proceso": "Diseño y especificación del producto",
          "items": [
            "Dirigir la elaboración de especificaciones completas de producto y colecciones —variantes, materiales, colores, acabados, empaques, manuales y costos objetivo— integrando las especificaciones técnicas de Innovación y Tecnología de Productos y el sistema de marca de Diseño y Estrategia de Marca.",
            "Firmar y cerrar el paquete definitivo de diseño y especificación que se entrega a fábrica y a Compras Cubitt, asegurando que ningún área modifique especificaciones sin validación formal de la gerencia."
          ]
        },
        {
          "proceso": "Gestión de muestras y aprobación del producto",
          "items": [
            "Gobernar el registro, trazabilidad y evaluación integral de cada muestra física recibida de fábrica contra la lista de verificación de diseño, calidad, empaque y pruebas técnicas.",
            "Consolidar las iteraciones de mejora con fábrica hasta la aprobación final y congelamiento de especificación para producción, definiendo además la disposición ordenada de las muestras descartadas."
          ]
        },
        {
          "proceso": "Gestión de licencias de marca de terceros",
          "items": [
            "Proponer modelos, colecciones y personajes bajo licencias de propiedad intelectual de terceros con base en el desempeño histórico de ventas y rentabilidad de cada licencia.",
            "Conducir el proceso de presentación de artes y muestras ante el licenciante hasta obtener su aprobación formal, controlando el cumplimiento de las condiciones de uso durante la producción y la disposición de unidades no aprobadas."
          ]
        },
        {
          "proceso": "Diseño de producto digital (webs, correos y app)",
          "items": [
            "Dirigir el diseño de experiencia e interfaz de usuario (UX/UI) de las aplicaciones móviles, interfaces de relojes, correos transaccionales y sitios web del grupo en coherencia con el manual de marca.",
            "Aprobar prototipos y pruebas de usabilidad antes de su entrega a Innovación y Tecnología de Productos o a Tecnología para implementación, verificando el resultado final y manteniendo actualizado el sistema de diseño digital."
          ]
        },
        {
          "proceso": "Gestión de lanzamientos de producto",
          "items": [
            "Crear y gobernar los códigos maestros de producto nuevo y conducir el lanzamiento desde el desarrollo hasta la llegada de la mercancía, emitiendo el aviso formal a Comercial y Mercadeo para la apertura de preventa.",
            "Cerrar cada lanzamiento con una retrospectiva conjunta frente a Comercial y Mercadeo contrastando el costo total de desarrollo contra el desempeño real de ventas."
          ]
        },
        {
          "proceso": "Gestión de casos técnicos y reporte de calidad con fábrica",
          "items": [
            "Analizar los reportes consolidados de fallas recurrentes por producto, serial y lote remitidos por la gerencia corporativa de Postventa para identificar problemas estructurales de fabricación o diseño.",
            "Gestionar ante las fábricas los reclamos de calidad por lote, las acciones correctivas para próximas producciones y las propuestas de mejora de especificación o descontinuación de referencias ante el Comité Comercial."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Dirigir, desarrollar y evaluar a la Coordinación Corporativa de Diseño Industrial y coordinar el trabajo del personal interno y freelancers de diseño gráfico, empaque y diseño digital asignados a la unidad.",
            "Participar en el Comité Comercial en formato ampliado y asegurar el relevo oportuno de especificaciones aprobadas hacia Compras Cubitt y de atributos de producto hacia Mercadeo.",
            "Administrar el presupuesto anual de desarrollo de muestras, diseño externo, empaques, pruebas de calidad y regalías o aprobaciones asociadas a licencias de producto."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Diseño Industrial, Ingeniería Industrial, Ingeniería de Producción, Administración o carrera afín, y posgrado (especialización o maestría) en Gestión de Producto, Calidad, Innovación o Administración de Empresas.",
        "experiencia": "De 10 a 15 años en desarrollo de productos de consumo, electrónica o accesorios, aseguramiento de calidad con fábricas internacionales y gestión de lanzamientos, incluyendo 5 años o más dirigiendo áreas de desarrollo de producto, diseño o calidad.",
        "habilidades": [
          "Gestión integral del ciclo de vida de producto físico y digital (especificaciones, empaque, UX/UI, muestras y lanzamientos)",
          "Aseguramiento de calidad con fabricantes asiáticos, análisis de fallas por lote y gestión de acciones correctivas",
          "Administración de licencias de marca de terceros, costos de desarrollo y calendarios de colección",
          "Excel intermedio-avanzado y Lark (control de muestras, lanzamientos y flujos de aprobación): intermedio",
          "Odoo (ERP): intermedio (creación y consulta de códigos y maestros de producto)",
          "Tableros de gestión (Power BI) y herramientas de revisión de diseño (Figma / archivos de especificaciones): intermedio",
          "Herramientas de IA aplicadas a análisis de calidad, documentación técnica y seguimiento de lanzamientos: intermedio",
          "Inglés: avanzado (coordinación técnica directa con fábricas en Asia y licenciantes internacionales)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos responsables de un subproceso",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa de Innovación y Desarrollo de Productos",
          "Coordinación Corporativa de Diseño Industrial y colaboradores internos o freelancers de diseño gráfico, empaque y UX/UI",
          "Gerencia Corporativa de Innovación y Tecnología de Productos (especificaciones técnicas y desarrollo de app)",
          "Dirección de Diseño y Estrategia de Marca (sistema de marca) y Dirección de Compras (Compras Cubitt)",
          "Gerencias Corporativas de Mercadeo, E-commerce y Growth, Postventa, Tecnología y PMO, y Comité Comercial ampliado"
        ],
        "externas": [
          "Fábricas y proveedores de manufactura y empaque en origen internacional",
          "Empresas licenciantes de marcas y propiedades intelectuales de terceros",
          "Diseñadores digitales freelance, laboratorios de ensayo y proveedores de prototipado y certificaciones"
        ]
      },
      "marco_normativo": [
        "Normas técnicas de calidad, etiquetado, empaque y certificación aplicables a productos electrónicos y accesorios en los mercados de destino",
        "Contratos de licencias de propiedad intelectual de terceros, acuerdos de confidencialidad y manuales de marca de Grupo Kenex",
        "Políticas internas de desarrollo de producto, manejo y disposición de muestras, creación de códigos maestros y gestión de lanzamientos"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel; exposición eventual a entornos fabriles durante visitas a plantas en el exterior.",
        "Psicosociales": "Alta responsabilidad por la calidad y puntualidad de los lanzamientos de marca propia, coordinación simultánea con múltiples áreas y husos horarios de Asia, y presión por resolución de fallas por lote.",
        "Disergonómicos": "Posturas sedentarias prolongadas, revisión visual detallada de muestras y pantallas, y fatiga asociada a viajes internacionales eventuales."
      },
      "notas": [
        "Cargo incorporado desde la Estructura Organizativa To-Be (gerencia corporativa de la Dirección de Innovación y Desarrollo de Productos) con código nuevo 5013 en la familia «Innovación y Producto».",
        "Concentra la propiedad única de la especificación del producto —físico, empaque y diseño digital UX/UI (proceso 16.12)— aplicando el sistema de marca que fija Diseño y Estrategia de Marca; la inteligencia de mercado corresponde a Mercadeo y la orden a fábrica a Compras Cubitt.",
        "Supervisa directamente a la Coordinación Corporativa de Diseño Industrial («Personas: Equipos responsables de un subproceso») y coordina recursos internos de diseño gráfico y freelancers de diseño digital; puede escalar en subunidades por categoría de producto."
      ]
    },
    "gerente-innovacion-tecnologia-productos": {
      "denominacion": "Gerente Corporativo(a) de Innovación y Tecnología de Productos",
      "nombre_v6": "Gerente Corporativo(a) de Innovación y Tecnología de Productos",
      "codigo": "5015",
      "escalon": "Gerente",
      "apellido": "Corporativo",
      "familias": [
        "Innovación y Producto"
      ],
      "unidad": "Dirección de Innovación y Desarrollo de Productos · Innovación y Tecnología de Productos",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) Corporativo(a) de Innovación y Desarrollo de Productos",
      "supervisa_a": [],
      "objetivo": "Dirigir la estrategia tecnológica, la arquitectura de hardware, firmware y aplicaciones móviles, y la cartera de innovación de los productos conectados de Grupo Kenex, fijando las especificaciones técnicas de cada desarrollo, homologando capacidades tecnológicas de fabricantes y patrocinando los proyectos de innovación hasta el piloto para asegurar productos confiables, competitivos y escalables.",
      "responsabilidades": [
        {
          "proceso": "Generación y evaluación de oportunidades de producto",
          "items": [
            "Investigar tendencias tecnológicas emergentes, sensores, chipsets, plataformas de conectividad y ecosistemas de bienestar para proponer innovaciones de producto alineadas con las tendencias de consumo suministradas por Mercadeo.",
            "Evaluar la factibilidad técnica, madurez tecnológica, costos de ingeniería y riesgos de desarrollo de las oportunidades propuestas antes de su aprobación en el portafolio de producto."
          ]
        },
        {
          "proceso": "Sourcing y homologación de fábricas de desarrollo",
          "items": [
            "Evaluar técnicamente la capacidad de ingeniería electrónica, desarrollo de firmware, control de calidad de software y laboratorios de prueba de fábricas y socios ODM en origen.",
            "Emitir el dictamen de homologación tecnológica de nuevos fabricantes y socios de desarrollo, velando por reducir riesgos de dependencia tecnológica y asegurar continuidad de suministro de componentes."
          ]
        },
        {
          "proceso": "Diseño y especificación del producto",
          "items": [
            "Definir y firmar la arquitectura y las especificaciones técnicas de cada producto —electrónica, sensores, autonomía, conectividad, firmware y requisitos de seguridad— entregándolas a Desarrollo y Calidad de Productos para su integración en el paquete de diseño.",
            "Establecer los protocolos de validación técnica y criterios de aceptación de precisión, desempeño y fiabilidad en condiciones reales de uso antes de aprobar un desarrollo para producción."
          ]
        },
        {
          "proceso": "Desarrollo y evolución del software y de la aplicación de marca",
          "items": [
            "Definir la hoja de ruta tecnológica y priorizar el desarrollo evolutivo de la aplicación móvil de las marcas y del firmware de los dispositivos conectados, integrando el diseño UX/UI provisto por Desarrollo y Calidad de Productos.",
            "Dirigir las pruebas técnicas previas a cada liberación, la integración con ecosistemas y plataformas deportivas de terceros, y la estrategia de resguardo y progresiva independencia del código fuente frente a proveedores externos."
          ]
        },
        {
          "proceso": "Planificación, ejecución y cierre de proyectos",
          "items": [
            "Actuar como patrocinador técnico de los proyectos de innovación de producto gestionados por la PMO desde la idea hasta el piloto, definiendo alcance, criterios de éxito y aceptación de entregables técnicos sin duplicar la gestión operativa del proyecto.",
            "Sustentar con resultados de pilotos y validación técnica las decisiones de inversión e incorporación de nuevos productos a la colección ante la Dirección y el Comité Comercial."
          ]
        },
        {
          "proceso": "Gestión de proveedores y partners tecnológicos",
          "items": [
            "Identificar, evaluar y gestionar proveedores especializados de ingeniería electrónica, desarrollo de firmware, software móvil, nube de dispositivos y laboratorios de validación técnica de producto.",
            "Definir junto con Consultoría Jurídica y Compras los niveles de servicio técnico, acuerdos de confidencialidad, propiedad intelectual del código y planes de salida en contratos con partners tecnológicos de producto."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Coordinar con Tecnología, Gobernanza del Dato y Cumplimiento los controles de ciberseguridad, privacidad y protección de datos cuando un producto o aplicación se conecte con sistemas o datos de clientes del grupo, y con Gobierno de IA cuando incorpore funciones de inteligencia artificial.",
            "Administrar el presupuesto de investigación tecnológica, prototipado electrónico, desarrollo de software de producto y certificaciones técnicas, rindiendo cuentas a la Dirección de Innovación y Desarrollo de Productos."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Electrónica, Ingeniería en Computación, Ingeniería de Sistemas, Ingeniería Mecatrónica o carrera afín, y posgrado (especialización o maestría) en Gestión de Innovación, Arquitectura de Software, Electrónica de Consumo o Dirección Tecnológica.",
        "experiencia": "De 10 a 15 años en ingeniería de productos electrónicos de consumo conectados (wearables, IoT, audio), firmware y aplicaciones móviles, incluyendo 5 años o más dirigiendo áreas de tecnología de producto, I+D o equipos de ingeniería del prototipo al mercado.",
        "habilidades": [
          "Arquitectura integral de productos conectados (electrónica, sensores biométricos, conectividad BLE/Wi-Fi, firmware y apps iOS/Android)",
          "Validación técnica, protocolos de prueba de precisión y fiabilidad (estándares IEEE para wearables) y certificaciones internacionales (FCC, CE, RoHS)",
          "Gestión de partners ODM/OEM de ingeniería en Asia, propiedad intelectual de software y gobierno técnico de pilotos con PMO",
          "Excel intermedio y Lark (gestión de proyectos y documentación técnica): intermedio",
          "Herramientas de gestión de ciclo de desarrollo de software (repositorios de código, seguimiento de incidencias y versiones): avanzado",
          "Herramientas de IA aplicadas a investigación tecnológica, prototipado y análisis de telemetría o desempeño de producto: avanzado",
          "Inglés: avanzado (interlocución técnica directa con equipos de ingeniería, ODM y laboratorios internacionales)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Ninguna",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa de Innovación y Desarrollo de Productos",
          "Gerencia Corporativa de Desarrollo y Calidad de Productos (especificaciones técnicas, diseño UX/UI de la app y pruebas de muestras)",
          "PMO (patrocinio de proyectos de innovación de la idea al piloto)",
          "Gerencias Corporativas de Tecnología, Gobernanza del Dato y Cumplimiento (privacidad y seguridad) y Gobierno de IA (funciones de IA en producto)",
          "Gerencias Corporativas de Mercadeo (Insights y ROI), Compras (Compras Cubitt) y Postventa (fallas de firmware y software)"
        ],
        "externas": [
          "Fábricas ODM/OEM y equipos de ingeniería de hardware y firmware en Asia",
          "Proveedores y desarrolladores externos de aplicaciones móviles, servicios en la nube y plataformas de ecosistemas deportivos",
          "Laboratorios internacionales de certificación técnica y pruebas de dispositivos electrónicos de consumo"
        ]
      },
      "marco_normativo": [
        "Estándares técnicos internacionales de dispositivos electrónicos de consumo y wearables (seguridad eléctrica, compatibilidad electromagnética, baterías de litio, radiofrecuencia)",
        "Normativa de privacidad, protección de datos de usuarios de aplicaciones móviles y requisitos de tiendas digitales (App Store / Google Play)",
        "Contratos de propiedad intelectual de software y firmware, acuerdos de confidencialidad y políticas corporativas de seguridad tecnológica y gobierno de IA de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina y banco de pruebas; exposición eventual a entornos fabriles y equipos electrónicos en prueba durante visitas técnicas.",
        "Psicosociales": "Alta responsabilidad técnica por el desempeño y fiabilidad tecnológica de los productos conectados, presión por plazos de pilotos y lanzamientos, coordinación en husos horarios internacionales y viajes periódicos al exterior.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantallas para revisión técnica y código, y fatiga asociada a traslados aéreos prolongados."
      },
      "notas": [
        "Cargo incorporado desde la Estructura Organizativa To-Be (gerencia corporativa de la Dirección de Innovación y Desarrollo de Productos, equivalente al rol de CTO de producto) con código nuevo 5015 en la familia «Innovación y Producto».",
        "Su ámbito es exclusivamente la tecnología incorporada en los productos y su aplicación móvil, diferenciándose claramente de Tecnología, Gobernanza del Dato y Cumplimiento (sistemas corporativos y TI del grupo) y de la PMO (gestión operativa de proyectos).",
        "No registra reportes jerárquicos directos iniciales («Personas: Ninguna»); actúa como autoridad técnica y patrocinador de pilotos gestionados con la PMO y coordina equipos de ingeniería de proveedores externos."
      ]
    },
    "coordinador-diseno-industrial": {
      "denominacion": "Coordinador(a) Corporativo(a) de Diseño Industrial",
      "nombre_v6": "Coordinador(a) Corporativo(a) de Diseño Industrial",
      "codigo": "3525",
      "escalon": "Coordinador(a) I",
      "apellido": "Corporativo",
      "familias": [
        "Innovación y Producto"
      ],
      "unidad": "Dirección de Innovación y Desarrollo de Productos · Diseño Industrial",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Gerente Corporativo(a) de Desarrollo y Calidad de Productos",
      "supervisa_a": [],
      "objetivo": "Coordinar y ejecutar el diseño industrial de los productos físicos de marca propia de Grupo Kenex —relojes, dispositivos de audio, correas, termos y accesorios—, desarrollando propuestas de forma, materiales, colores y acabados, elaborando las especificaciones técnicas de diseño para fábrica y verificando muestras físicas bajo el sistema de marca vigente y el calendario de lanzamientos.",
      "responsabilidades": [
        {
          "proceso": "Diseño y especificación del producto",
          "items": [
            "Traducir el brief de producto en propuestas de diseño industrial —bocetos, modelado 3D, ergonomía, proporciones, materiales, texturas, colores y acabados— para relojes, audio y accesorios de la marca propia.",
            "Elaborar los paquetes de especificaciones de diseño industrial, planos técnicos, fichas CMF (color, material y acabado) y archivos CAD que se entregan a fábrica para cotización, desarrollo de moldes y muestreo.",
            "Ajustar propuestas de diseño en conjunto con fábricas e Innovación y Tecnología de Productos para garantizar factibilidad de manufactura, compatibilidad con componentes internos y cumplimiento del costo objetivo."
          ]
        },
        {
          "proceso": "Gestión de muestras y aprobación del producto",
          "items": [
            "Inspeccionar dimensional, estética y ergonómicamente las muestras físicas recibidas de fábrica frente a los planos técnicos, códigos de color y acabados aprobados en el paquete de diseño.",
            "Documentar observaciones detalladas de ajuste visual, tolerancias, texturas o acabados para la iteración con fábrica hasta validar la conformidad del diseño previo a la aprobación final de la Gerencia."
          ]
        },
        {
          "proceso": "Gestión de la identidad y del sistema de marca",
          "items": [
            "Aplicar rigurosamente el manual de marca, el lenguaje formal y el sistema de diseño definido por la Dirección de Diseño y Estrategia de Marca en cada producto físico y accesorio desarrollado.",
            "Someter oportunamente las propuestas de forma, identidad visual sobre producto y acabados a las revisiones de coherencia de marca acordadas con Diseño y Estrategia de Marca antes del cierre de especificación."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Mantener ordenada y actualizada la biblioteca corporativa de archivos CAD, modelos 3D, fichas de materiales, muestrarios de color y estándares ergonómicos de la marca propia.",
            "Investigar tendencias internacionales de diseño industrial, nuevos materiales, acabados sostenibles y procesos de manufactura para enriquecer las colecciones de la unidad.",
            "Coordinar con el equipo de empaque y diseño gráfico de la gerencia la coherencia física y dimensional entre cada producto y su empaque."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Diseño Industrial, Ingeniería de Diseño de Producto o carrera afín.",
        "experiencia": "De 5 a 7 años en diseño industrial de productos de consumo, electrónica portátil, relojería, audio o accesorios, incluyendo experiencia en modelado 3D, definición CMF y coordinación técnica con fábricas o proveedores de prototipado.",
        "habilidades": [
          "Diseño industrial de productos de consumo, ergonomía, diseño para manufactura (DFM) y definición de color, material y acabado (CMF)",
          "Modelado 3D paramétrico y de superficies (SolidWorks, Rhino, Fusion 360 o equivalente) y renderizado fotorrealista (KeyShot o Blender)",
          "Elaboración de planos técnicos de fabricación, tolerancias dimensionales, fichas técnicas de producto y revisión de muestras de moldes",
          "Suite gráfica (Adobe Illustrator / Photoshop) para fichas visuales y documentación de diseño: intermedio",
          "Lark y Excel (control de especificaciones, versiones y seguimiento de muestras): intermedio",
          "Herramientas de IA aplicadas a exploración conceptual, moodboards e ideación industrial: intermedio",
          "Inglés: intermedio-avanzado (lectura y elaboración de especificaciones técnicas y comunicación con fábricas en Asia)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia Corporativa de Desarrollo y Calidad de Productos",
          "Gerencia Corporativa de Innovación y Tecnología de Productos (compatibilidad entre diseño físico y componentes electrónicos)",
          "Dirección de Diseño y Estrategia de Marca (alineación con el sistema de marca)",
          "Equipos de diseño gráfico, empaque y diseño digital de la unidad, y Compras Cubitt (traspaso de especificaciones)"
        ],
        "externas": [
          "Equipos de diseño e ingeniería de manufactura de fábricas en origen internacional",
          "Proveedores de prototipado rápido, impresión 3D y muestrarios de materiales y acabados"
        ]
      },
      "marco_normativo": [
        "Manual de marca, sistema de diseño y lineamientos de propiedad industrial de Grupo Kenex",
        "Estándares de ergonomía, seguridad física de materiales en contacto con la piel y regulaciones de productos de consumo en los mercados de destino",
        "Políticas internas de desarrollo de producto, confidencialidad de diseños inéditos y control de muestras"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina o taller de prototipos, caídas al mismo nivel.",
        "Mecánicos": "Cortes leves, pinchazos o golpes menores durante la manipulación de herramientas de medición, maquetas, prototipos físicos o muestras en revisión.",
        "Psicosociales": "Presión por plazos de entrega de paquetes de diseño frente al calendario de lanzamientos, iteraciones técnicas con fábricas en distintos husos horarios y exigencia de precisión estética y dimensional.",
        "Disergonómicos": "Posturas sedentarias prolongadas, movimientos repetitivos de mano y muñeca en modelado CAD y fatiga visual por trabajo de detalle en pantalla."
      },
      "notas": [
        "Cargo incorporado desde la Estructura Organizativa To-Be (coordinación corporativa creada dentro de Desarrollo y Calidad de Productos) con código nuevo 3525 en escalón Coordinador(a) I y familia «Innovación y Producto».",
        "Posición sin titular confirmado en su ubicación definitiva («Sin ocupantes hoy»); integra formalmente el diseño del producto físico bajo el mismo calendario de desarrollo de producto, aplicando el sistema de marca de Diseño y Estrategia de Marca.",
        "No registra reportes directos en la estructura inicial («Personas: Ninguna»); en caso de asignarse personal interno de diseño industrial bajo su mando, actualizar «supervisa_a» y el factor «Personas»."
      ]
    },
    "coordinador-compras": {
      "denominacion": "Coordinador(a) de Compras",
      "nombre_v6": "Coordinador(a) de Compras",
      "codigo": "3526",
      "escalon": "Coordinador(a) I",
      "apellido": "Corporativo",
      "familias": [
        "Compras y Abastecimiento"
      ],
      "unidad": "Dirección de Compras · Compras Casio / Compras Cubitt / Compras Internas · Procura",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) Corporativo(a) de Compras",
      "supervisa_a": [],
      "objetivo": "Coordinar y ejecutar el proceso integral de compras de su frente asignado —marca representada (Casio), marca propia (Cubitt) o procura local por país— dentro de la Dirección de Compras de Grupo Kenex, asegurando la disponibilidad oportuna de productos, repuestos, bienes y servicios, condiciones comerciales competitivas, gestión estructurada de proveedores y estricto apego a la política única de compras del grupo.",
      "responsabilidades": [
        {
          "proceso": "Gobierno, política y control de compras",
          "items": [
            "Aplicar rigurosamente la política corporativa de compras, la matriz de aprobación por monto y tipo y las reglas de cotización y expediente en todas las adquisiciones bajo su ámbito.",
            "Registrar oportunamente órdenes de compra, condiciones pactadas y actualizaciones de estatus en el ERP y en Lark, reportando desviaciones de costo, plazo o alcance a la Dirección Corporativa de Compras.",
            "Consolidar los indicadores operativos de cumplimiento de órdenes, tiempos de ciclo y desempeño de gasto de su frente para alimentar el tablero de control de la dirección."
          ]
        },
        {
          "proceso": "Gestión del ciclo de vida del proveedor (SRM)",
          "items": [
            "Mantener actualizado el expediente documental, comercial y técnico de los proveedores asignados a su cartera y verificar la vigencia de requisitos de homologación.",
            "Recopilar periódicamente los datos de cumplimiento en entregas, calidad, precios y nivel de servicio para sustentar el scorecard de evaluación de proveedores y proponer planes de mejora, renovación o sustitución."
          ]
        },
        {
          "proceso": "Devoluciones y no conformidades a proveedor",
          "items": [
            "Abrir y conducir formalmente los reclamos ante proveedores cuando Cadena de Suministro o las unidades usuarias documenten defectos, faltantes o incumplimientos atribuibles al proveedor.",
            "Dar seguimiento a cada caso hasta concretar la reposición de mercancía, nota de crédito o devolución acordada y cerrar la no conformidad en coordinación con Administración y Finanzas."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Articular con Planificación de Compras y Reabastecimiento, Cadena de Suministro y Administración y Finanzas la entrega oportuna de documentos de embarque, instrucciones de pago y soportes de cierre.",
            "Resguardar la confidencialidad de precios negociados, especificaciones técnicas, acuerdos comerciales y datos de proveedores del grupo."
          ]
        }
      ],
      "matices": [
        {
          "unidad": "Compras Casio (Corporativo)",
          "codigo": "3526",
          "reporta_a": "Director(a) Corporativo(a) de Compras",
          "responsabilidades": [
            {
              "proceso": "Compra internacional a marca representada (Casio)",
              "items": [
                "Recibir la hoja de pedido y las asignaciones mensuales de la casa matriz Casio, validar las cantidades de catálogo y repuestos contra el plan de suministro aprobado por país y consolidar la propuesta de compra para autorización de la Dirección Corporativa de Compras.",
                "Confirmar la orden de compra ante la casa matriz, coordinar las cotizaciones de flete y las instrucciones de pago con Administración y Finanzas dentro del calendario pactado.",
                "Dar seguimiento integral a cada pedido hasta el embarque hacia el hub de Kenex Panamá y transferir oportunamente el aviso de embarque y la documentación comercial a Cadena de Suministro."
              ]
            },
            {
              "proceso": "Gestión del ciclo de vida del proveedor (SRM)",
              "items": [
                "Sostener la relación operativa periódica con la casa matriz Casio y sus proveedores autorizados de repuestos, monitoreando asignaciones, tiempos de despacho, novedades de catálogo y cumplimiento de acuerdos comerciales."
              ]
            },
            {
              "proceso": "Devoluciones y no conformidades a proveedor",
              "items": [
                "Gestionar ante la casa matriz los expedientes de faltantes, mercancía defectuosa o discrepancias en embarque respaldados por el acta de recepción del hub hasta obtener la reposición o nota de crédito correspondiente."
              ]
            }
          ]
        },
        {
          "unidad": "Compras Cubitt (Corporativo)",
          "codigo": "3526",
          "reporta_a": "Director(a) Corporativo(a) de Compras",
          "responsabilidades": [
            {
              "proceso": "Compra internacional a marca propia (Cubitt)",
              "items": [
                "Emitir y negociar las órdenes de producción de producto terminado, repuestos y material POP en origen con las fábricas asignadas con base en las muestras y especificaciones aprobadas por Innovación y Desarrollo de Productos.",
                "Negociar precios, cantidades mínimas de orden, cronogramas de fabricación, anticipos y modalidad de envío (marítimo o aéreo) dentro de los techos financieros aprobados.",
                "Seguir cada orden durante su fabricación hasta el embarque y mantener actualizada la información de salidas hacia el hub de Kenex Panamá —detalle de referencias, buque o vuelo y fecha estimada de llegada— en coordinación estrecha con Cadena de Suministro."
              ]
            },
            {
              "proceso": "Sourcing y homologación de fábricas de desarrollo",
              "items": [
                "Gestionar el contacto operativo con fabricantes en origen y apoyar la búsqueda, calificación y homologación de nuevas fábricas para las categorías de marca propia junto con Innovación y Desarrollo de Productos y el enlace de sourcing en origen.",
                "Validar condiciones comerciales, capacidad productiva, cumplimiento de muestras y requisitos documentales previos a la incorporación de una fábrica a la cartera aprobada."
              ]
            },
            {
              "proceso": "Gestión del ciclo de vida del proveedor (SRM)",
              "items": [
                "Evaluar continuamente el desempeño de las fábricas en cumplimiento de tiempos de producción, calidad de lotes y competitividad de costos, alertando riesgos de dependencia o incumplimiento recurrente."
              ]
            },
            {
              "proceso": "Devoluciones y no conformidades a proveedor",
              "items": [
                "Conducir los reclamos ante fábricas por defectos de calidad, desviaciones respecto a muestras aprobadas o faltantes en embarque, formalizando acuerdos de refabricación, reposición o nota de crédito."
              ]
            }
          ]
        },
        {
          "unidad": "Compras Internas · Procura (País)",
          "codigo": "3526",
          "reporta_a": "Director(a) Corporativo(a) de Compras",
          "responsabilidades": [
            {
              "proceso": "Compra local de bienes y servicios por país",
              "items": [
                "Centralizar y ejecutar la compra local de insumos y material de oficina, material POP local, mobiliario, equipos informáticos y servicios que sostienen sedes, tiendas y bodegas del país, evitando adquisiciones dispersas por área.",
                "Solicitar cotizaciones comparativas y muestras según los umbrales de la política única de compras, gestionar la aprobación correspondiente, emitir la orden en el ERP local y entregar el expediente completo a Administración y Finanzas para el pago."
              ]
            },
            {
              "proceso": "Gestión del ciclo de vida del proveedor (SRM)",
              "items": [
                "Calificar, homologar y mantener actualizada la cartera de proveedores locales por rubro en el país, evaluando calidad, plazos de entrega, condiciones de crédito y competitividad de precios."
              ]
            },
            {
              "proceso": "Gestión de contratistas y proveedores de servicios generales",
              "items": [
                "Articular con la Coordinación País de Servicios Generales la búsqueda, cotización comparativa, calificación y contratación formal de contratistas de mantenimiento, limpieza, obra civil y montaje de tiendas conforme a la matriz de aprobación y a los estándares contractuales del grupo."
              ]
            }
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración de Empresas, Comercio Internacional, Ingeniería Industrial o carrera afín.",
        "experiencia": "De 5 a 7 años en gestión de compras internacionales, abastecimiento de marcas propias o representadas, sourcing de proveedores o procura corporativa de bienes y servicios en empresas comerciales, de distribución o retail.",
        "habilidades": [
          "Gestión del ciclo de compras, cotización comparativa, negociación comercial y control de órdenes",
          "Comercio exterior, Incoterms, logística de embarque y seguimiento de producción en origen (en Compras Casio y Compras Cubitt)",
          "Gestión del ciclo de vida de proveedores (SRM), homologación, evaluación por scorecard y manejo de reclamos (NCR)",
          "Procura local de insumos, mobiliario, material POP, equipos y contratación de servicios (en Compras Internas · Procura)",
          "Excel avanzado (cuadros comparativos, costos y seguimiento de órdenes)",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a análisis de cotizaciones, redacción comercial y seguimiento de compras: intermedio",
          "Inglés: avanzado (en Compras Casio y Compras Cubitt) o intermedio deseable (en Compras Internas · Procura)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa de Compras",
          "Coordinación Corporativa de Planificación de Compras y Reabastecimiento",
          "Dirección Corporativa de Cadena de Suministros, Operaciones y Logística y Tráfico e Importaciones",
          "Dirección Corporativa de Innovación y Desarrollo de Productos (especificaciones y muestras en Cubitt)",
          "Dirección de Administración y Finanzas (presupuesto, anticipos y pagos) y Coordinación País de Servicios Generales (en Procura)"
        ],
        "externas": [
          "Casa matriz de marca representada (Casio) y proveedores autorizados de repuestos",
          "Fábricas proveedoras en origen (Asia y otras regiones) y agentes de sourcing (en Cubitt)",
          "Proveedores locales de insumos, mobiliario, equipos, material POP y contratistas de servicios (en Compras Internas · Procura)"
        ]
      },
      "marco_normativo": [
        "Política corporativa única de compras, matriz de aprobación y código de ética en la relación con proveedores de Grupo Kenex",
        "Normativa de comercio internacional, Incoterms, contratación mercantil y requisitos documentales de importación vigentes",
        "Políticas internas de control presupuestario, propiedad intelectual sobre desarrollos propios y confidencialidad comercial"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel y desplazamientos ocasionales para visitas a proveedores o verificación de entregas.",
        "Psicosociales": "Carga mental por cumplimiento de calendarios mensuales de pedido, negociación en distintos husos horarios (Asia y región), gestión simultánea de órdenes y presión por disponibilidad oportuna de producto o insumos.",
        "Disergonómicos": "Posturas sedentarias prolongadas y uso intensivo de teclado, ratón y pantallas durante la jornada laboral."
      },
      "riesgos_nota": "En «Compras Casio (Corporativo)» y «Compras Cubitt (Corporativo)» predomina el trabajo en oficina con coordinación internacional en distintos husos horarios y viajes eventuales a ferias o fábricas; en «Compras Internas · Procura (País)» se añaden desplazamientos locales ocasionales para evaluación de proveedores, muestras o verificación de suministros.",
      "notas": [
        "Cargo nuevo del catálogo (código 3526, escalón Coordinador(a) I) que consolida bajo una sola ficha con matices las tres coordinaciones de ejecución de compra definidas en estructura-tobe-datos.js dentro de la Dirección de Compras: Compras Casio (Corporativo), Compras Cubitt (Corporativo) y Compras Internas · Procura (País).",
        "Aunque el cargo matriz adopta apellido «Corporativo» por el alcance regional de los frentes de marca, el matiz «Compras Internas · Procura (País)» opera con alcance local por país aplicando la política única corporativa de compras; la Dirección de Finanzas mantiene la ejecución del pago.",
        "En estructura-tobe-datos.js se prevé que Compras Internas · Procura pueda contar con apoyo analítico local a medida que se consolide la centralización de compras por país; validar la eventual incorporación de un Analista de Compras en `supervisa_a` cuando se formalice."
      ]
    },
    "coordinador-planificacion-compras": {
      "denominacion": "Coordinador(a) Corporativo(a) de Planificación de Compras y Reabastecimiento",
      "nombre_v6": "Coordinador(a) Corporativo(a) de Planificación de Compras y Reabastecimiento",
      "codigo": "3527",
      "escalon": "Coordinador(a) I",
      "apellido": "Corporativo",
      "familias": [
        "Compras y Abastecimiento"
      ],
      "unidad": "Dirección de Compras · Planificación de Compras y Reabastecimiento",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) Corporativo(a) de Compras",
      "supervisa_a": [],
      "objetivo": "Planificar las compras que cada país realiza al hub de Kenex Panamá y programar el reabastecimiento y la distribución hacia países, canales y puntos de venta con base en el inventario cuadrado, las metas comerciales y el comportamiento de ventas, asegurando cobertura óptima de surtido, equilibrio de stock entre mercados y emisión oportuna de las órdenes de reparto para su ejecución por Cadena de Suministro.",
      "responsabilidades": [
        {
          "proceso": "Planificación de demanda y S&OP",
          "items": [
            "Consolidar mensualmente el inventario cuadrado entregado por la Gerencia Corporativa de Inventario, la mercancía en tránsito y el histórico de sell-in y sell-out por referencia, país y canal.",
            "Elaborar las propuestas cuantitativas de necesidad de compra y cobertura para la sesión mensual de S&OP partiendo de las metas comerciales de país, canal y tienda, integrando alertas de quiebre y sobrestock.",
            "Traducir el plan único de suministro aprobado en requerimientos estructurados de compra por marca y en parámetros de asignación para el período."
          ]
        },
        {
          "proceso": "Asignación de inventario y planificación de la preventa por mercado",
          "items": [
            "Distribuir el inventario disponible y planificado en el hub entre mercados y canales conforme al forecast aprobado, reservando stock para cuentas clave, lanzamientos y campañas comerciales.",
            "Registrar y controlar la preventa comprometida contra contenedores en tránsito, verificando que no exceda las unidades confirmadas ni afecte el colchón de cobertura objetivo.",
            "Presentar alternativas de reasignación ante la Dirección Corporativa de Compras y el Comité Comercial cuando la demanda de un mercado supere su cuota asignada."
          ]
        },
        {
          "proceso": "Gestión de reposición inter-compañía (país-hub)",
          "items": [
            "Planificar periódicamente cuánto de cada modelo y color necesita comprar cada país al hub de Kenex Panamá según venta, rotación, tránsito activo y cobertura objetivo.",
            "Depurar los pedidos sugeridos corrigiendo distorsiones por quiebres históricos o estacionalidad y someter la asignación inter-compañía a aprobación conforme a la política de compras.",
            "Emitir formalmente la orden de reparto hacia la Coordinación Corporativa de Despacho de Cadena de Suministro y dar seguimiento hasta recibir la confirmación de entrega por país."
          ]
        },
        {
          "proceso": "Gestión de reposición a punto de venta",
          "items": [
            "Calcular y consolidar las propuestas de reposición hacia los canales comerciales y puntos de venta de cada país a partir de ventas recientes, rotación ABC y disponibilidad real.",
            "Emitir las órdenes de reparto aprobadas hacia Operaciones y Logística indicando qué sale, hacia dónde, en qué cantidad y en qué fecha, sin asumir la ejecución física del movimiento."
          ]
        },
        {
          "proceso": "Reposición de tiendas y kioscos",
          "items": [
            "Generar semanalmente el sugerido de reposición por tienda y kiosco integrando inventario cuadrado, velocidad de venta y reglas comerciales por punto de venta.",
            "Incorporar los ajustes de capacidad física o demanda puntual validados con las supervisiones comerciales locales antes de liberar la orden definitiva de reparto a despacho."
          ]
        },
        {
          "proceso": "Transferencias entre tiendas dentro del país",
          "items": [
            "Planificar y recomendar transferencias de rebalanceo de inventario entre puntos de venta de un mismo país para cerrar quiebres urgentes, optimizar rotación y reducir capital inmovilizado.",
            "Emitir la instrucción de traslado correspondiente para su ejecución por Operaciones y Logística y verificar el cierre reflejado en el sistema."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Ejecutar la carga y el mantenimiento actualizado del maestro de precios en el ERP conforme a las listas aprobadas por la Dirección Comercial y Finanzas.",
            "Resolver oportunamente las devoluciones de orden de reparto reportadas por la Coordinación Corporativa de Despacho cuando existan faltantes de stock o necesidad de ajustar asignaciones.",
            "Mantener visibilidad regional de indicadores de nivel de servicio de abastecimiento, quiebres de stock y cumplimiento del plan de reparto."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Industrial, Administración, Economía, Logística, Estadística o carrera afín.",
        "experiencia": "De 5 a 7 años en planificación de compras, abastecimiento multipaís, modelos de reposición de retail y distribución, análisis de demanda y gestión de cobertura de surtido en empresas comerciales o de consumo masivo.",
        "habilidades": [
          "Planificación de compras, modelos de reabastecimiento (país-hub y punto de venta), clasificación ABC y S&OP",
          "Análisis de rotación, cobertura de inventario, sell-in/sell-out y asignación de stock por canal y mercado",
          "Administración de catálogos, maestros de productos y carga de listas de precios en ERP",
          "Excel avanzado (modelos de proyección, cruces de grandes volúmenes de datos, tablas dinámicas y fórmulas avanzadas)",
          "Odoo (ERP) y Lark: avanzado en módulos de compras, inventarios y listas de precios",
          "Tableros de gestión (Power BI): intermedio-avanzado (análisis y cruce de indicadores)",
          "Herramientas de IA aplicadas a proyección de demanda, análisis de series y optimización de surtido: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa de Compras y coordinaciones de Compras Casio y Compras Cubitt",
          "Gerencia Corporativa de Inventario (recepción de inventario cuadrado como base única de planificación)",
          "Coordinación Corporativa de Despacho y Gerencias de Operaciones y Logística (envío de órdenes de reparto y confirmación de entregas)",
          "Gerencia Corporativa de Planificación de la Demanda y Nuevos Mercados, Gerentes Comerciales, Retail y E-Commerce",
          "Dirección de Administración y Finanzas y Tecnología y Sistemas (precios, costos y datos maestros)"
        ],
        "externas": [
          "Proveedores de soporte funcional de ERP o herramientas de planificación (de forma puntual en coordinación con Tecnología)"
        ]
      },
      "marco_normativo": [
        "Política corporativa de compras, reglas de asignación de stock y calendario S&OP de Grupo Kenex",
        "Lineamientos corporativos de fijación y carga de precios, márgenes y control de preventas",
        "Políticas de gobernanza de datos maestros, seguridad de la información y trazabilidad en ERP"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina y caídas al mismo nivel.",
        "Psicosociales": "Alta carga mental y presión por cortes semanales de reposición, ciclos mensuales de S&OP, atención simultánea a requerimientos de múltiples países y canales, y prevención de quiebres de stock en temporadas pico.",
        "Disergonómicos": "Posturas sedentarias prolongadas y uso intensivo de teclado, ratón y múltiples pantallas de análisis."
      },
      "notas": [
        "Cargo nuevo del catálogo (código 3527, escalón Coordinador(a) I, apellido Corporativo), correspondiente a la unidad «Planificación de Compras y Reabastecimiento» de la Dirección de Compras en estructura-tobe-datos.js.",
        "Frontera operativa clave del modelo To-Be: esta coordinación decide el plan de compra país-hub y la orden de reparto (qué sale, a dónde, cuánto y cuándo), pero no ejecuta el movimiento físico (responsabilidad de Coordinación Corporativa de Despacho) ni controla ni cuenta el inventario físico (responsabilidad de Gerencia Corporativa de Inventario, que le entrega el inventario cuadrado).",
        "Mantiene actualmente la carga y actualización de precios en el sistema; en estructura-tobe-datos.js figura como decisión pendiente confirmar si la administración de precios permanece en esta coordinación o se transfiere al área Comercial."
      ]
    },
    "gerente-corporativo-operaciones-logistica": {
      "denominacion": "Gerente Corporativo(a) de Operaciones y Logística",
      "nombre_v6": "Gerente Corporativo(a) de Operaciones y Logística",
      "codigo": "5017",
      "escalon": "Gerente",
      "apellido": "Corporativo",
      "familias": [
        "Logística, Bodega y Abastecimiento"
      ],
      "unidad": "Dirección de Cadena de Suministro · Operaciones y Logística Corporativa",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) Corporativo(a) de Cadena de Suministros",
      "supervisa_a": [
        "Coordinador(a) Corporativo(a) de Despacho",
        "Gerente de Operaciones y Logística"
      ],
      "objetivo": "Dirigir la operación corporativa de logística internacional, el almacén principal (hub) y la red de operaciones logísticas de país de Grupo Kenex, asegurando el cumplimiento integral de la promesa de entrega desde el embarque en origen hasta la recepción en países, tiendas y clientes, la estandarización operativa entre bodegas y la eficiencia del costo logístico conforme a la estrategia de la Dirección de Cadena de Suministros.",
      "responsabilidades": [
        {
          "proceso": "Gobierno logístico, KPIs y excelencia operativa",
          "items": [
            "Traducir la estrategia de Cadena de Suministro en estándares operativos comunes, procedimientos unificados y niveles de servicio (OTIF, tiempos de preparación, dock-to-stock y costo logístico) para el hub y todas las bodegas país.",
            "Replicar las mejores prácticas de operación de almacén, uso de WMS y productividad logística del hub principal hacia las operaciones de cada país, reduciendo la variabilidad operativa regional.",
            "Analizar mensualmente el desempeño consolidado del tablero logístico multipaís, resolver brechas en las interfaces con Compras, Comercial y Finanzas y rendir cuentas ante la Dirección Corporativa de Cadena de Suministros."
          ]
        },
        {
          "proceso": "Tráfico e importaciones",
          "items": [
            "Dirigir la operación regional de transporte internacional marítimo y aéreo, consolidación de carga y gestión de agentes de carga, navieras y corredores aduanales desde origen hasta el hub y los países destino.",
            "Supervisar el cumplimiento de tiempos de tránsito, trámites de nacionalización y permisología específica por país, optimizando costos de flete, almacenaje portuario y demoras."
          ]
        },
        {
          "proceso": "Recepción de mercancía importada y costeo en destino",
          "items": [
            "Establecer y supervisar el cumplimiento de los estándares de programación de arribos, descarga, recepción ágil por tramos y liberación oportuna de mercancía en el hub y en las bodegas país.",
            "Asegurar la consistencia operativa del costeo provisional y definitivo en destino (landed cost) en coordinación con Administración y Finanzas para resguardar la integridad de los costos y márgenes."
          ]
        },
        {
          "proceso": "Preparación de pedidos (picking, packing y embalaje)",
          "items": [
            "Definir y supervisar los estándares regionales de preparación de pedidos en WMS, control de calidad en embalaje y cumplimiento de acuerdos de nivel de servicio para pedidos regulares, urgentes y de reposición regional.",
            "Planificar la capacidad instalada, dotación y equipamiento del hub y de las bodegas país para absorber picos estacionales y lanzamientos de alto volumen."
          ]
        },
        {
          "proceso": "Facturación logística y transferencia a despacho",
          "items": [
            "Garantizar la estandarización y el control del paso de pedidos verificados a facturación logística y su entrega documental completa a despacho, eliminando reprocesos y discrepancias entre almacén y administración."
          ]
        },
        {
          "proceso": "Despacho y última milla",
          "items": [
            "Responder como dueño único de la promesa de entrega regional, asegurando la ejecución oportuna de las órdenes de reparto emitidas por Planificación de Compras y Reabastecimiento hacia países, tiendas, mayoristas y clientes web.",
            "Definir criterios corporativos para la gestión de flota propia, contratación y evaluación de operadores de última milla y couriers, seguridad en ruta y trazabilidad de confirmación de entregas."
          ]
        },
        {
          "proceso": "Gestión de logística inversa (garantías y devoluciones de cliente)",
          "items": [
            "Establecer los lineamientos operativos regionales de recepción, segregación física y trazabilidad de devoluciones, garantías y mercancía no recuperable en las bodegas del grupo en coordinación con Postventa.",
            "Supervisar el cumplimiento de los cortes de procesamiento y la disposición ordenada de mercancía de desecho o baja contable."
          ]
        },
        {
          "proceso": "Traslados internos entre bodegas y áreas",
          "items": [
            "Asegurar reglas claras de autorización, registro y control operativo para traslados internos entre bodegas, tiendas y áreas internas en todos los países, evitando movimientos sin trazabilidad."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Dirigir, desarrollar y evaluar a la Coordinación Corporativa de Despacho y a las Gerencias País de Operaciones y Logística bajo una línea única corporativa, asegurando que los canales comerciales reciban un servicio ágil sin duplicidad de mando.",
            "Operar el almacén principal y las bodegas país bajo la norma corporativa de control de inventario fijada por la Gerencia Corporativa de Inventario, garantizando la disciplina de conteos y registros.",
            "Formular y controlar el presupuesto corporativo de operaciones logísticas, transporte, infraestructura de almacenes y equipamiento, negociando contratos regionales con operadores estratégicos."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Industrial, Logística, Administración, Comercio Internacional o carrera afín, y posgrado (especialización o maestría) en Cadena de Suministro (Supply Chain), Operaciones o Gerencia.",
        "experiencia": "De 10 a 15 años en gestión logística internacional, operaciones de centros de distribución (hub), comercio exterior y distribución multipaís, incluyendo 5 años o más dirigiendo áreas operativas de logística y almacenes en empresas comerciales, de distribución o retail.",
        "habilidades": [
          "Dirección de operaciones logísticas multipaís, gestión de centros de distribución (hub) y excelencia operativa",
          "Comercio exterior, importaciones, regímenes de zona libre, Incoterms, negociación de fletes internacionales y costeo en destino",
          "Sistemas de gestión de almacenes (WMS), logística inversa, gestión de flotas, última milla y seguridad industrial en bodegas",
          "Gestión presupuestaria, negociación con operadores logísticos y análisis de indicadores logísticos (OTIF, fill rate, costo logístico)",
          "Excel avanzado",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación ejecutiva)",
          "Herramientas de IA aplicadas a optimización logística, productividad operativa y análisis de capacidad: intermedio",
          "Inglés: avanzado"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa de Cadena de Suministros",
          "Gerencia Corporativa de Inventario (aplicación de la norma de control de inventario en todas las bodegas)",
          "Coordinación Corporativa de Despacho y Gerencias País de Operaciones y Logística",
          "Dirección Corporativa de Compras y Coordinación Corporativa de Planificación de Compras y Reabastecimiento",
          "Dirección Corporativa Comercial (Ventas al Mayor, Retail, E-Commerce y Postventa), Administración y Finanzas y Tecnología y Sistemas"
        ],
        "externas": [
          "Navieras, aerolíneas, freight forwarders y agentes aduanales en origen, hub y países destino",
          "Empresas de transporte terrestre, couriers y operadores de última milla",
          "Proveedores de infraestructura de bodega, estanterías, montacargas, WMS y seguros de carga",
          "Autoridades portuarias, aduanales y de zonas francas"
        ]
      },
      "marco_normativo": [
        "Normativa aduanera, portuaria, de zonas francas y de comercio exterior vigente en el hub y en los países de operación",
        "Normativa de seguridad y salud ocupacional, manejo de cargas y seguridad industrial aplicable a centros de distribución y transporte",
        "Políticas corporativas de Cadena de Suministro, control de inventarios, compras, costeo y matriz de aprobación de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Ruido ambiental, calor y humedad en muelles, contenedores y bodegas, caídas al mismo y distinto nivel durante inspecciones en almacenes; condiciones de oficina en trabajo gerencial.",
        "Mecánicos": "Tránsito de montacargas, transpaletas y carga apilada durante recorridos de supervisión en centros de distribución y desplazamientos vehiculares.",
        "Psicosociales": "Alta responsabilidad por la continuidad del abastecimiento regional y la promesa de entrega en múltiples países, gestión de contingencias portuarias o aduanales, jornadas extendidas y viajes frecuentes.",
        "Disergonómicos": "Alternancia entre posturas sedentarias prolongadas frente a pantalla, recorridos extendidos de pie en almacenes y fatiga por traslados entre países."
      },
      "notas": [
        "Cargo nuevo del catálogo (código 5017, escalón Gerente, apellido Corporativo), correspondiente a la gerencia corporativa de «Operaciones y Logística» dentro de la Dirección de Cadena de Suministro en estructura-tobe-datos.js.",
        "En el modelo To-Be ejerce una línea de mando única sobre la Coordinación Corporativa de Despacho y las Gerencias País de Operaciones y Logística (código 4513), mientras los canales comerciales de cada país actúan como clientes internos de servicio.",
        "Trabaja de forma coordinada e independiente respecto a la Gerencia Corporativa de Inventario (5018): esta gerencia ejecuta la operación física de bodegas y movimientos bajo la norma de inventario que fija Inventario."
      ]
    },
    "gerente-corporativo-inventario": {
      "denominacion": "Gerente Corporativo(a) de Inventario",
      "nombre_v6": "Gerente Corporativo(a) de Inventario",
      "codigo": "5018",
      "escalon": "Gerente",
      "apellido": "Corporativo",
      "familias": [
        "Logística, Bodega y Abastecimiento"
      ],
      "unidad": "Dirección de Cadena de Suministro · Inventario",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Director(a) Corporativo(a) de Cadena de Suministros",
      "supervisa_a": [],
      "objetivo": "Dirigir la estrategia corporativa y el sistema independiente de control de inventarios de Grupo Kenex en el hub principal, las bodegas país, las tiendas y los almacenes de comercio electrónico, definiendo políticas de cobertura, mínimos, conteos y conciliación para asegurar la exactitud del stock físico frente al sistema y entregar inventario cuadrado como base única de decisión a Compras, Comercial y Finanzas.",
      "responsabilidades": [
        {
          "proceso": "Gestión y control de inventarios",
          "items": [
            "Diseñar y mantener la norma corporativa de control de inventarios, clasificación ABC, cadencia de conteos cíclicos, inventarios generales semestrales y umbrales de tolerancia y ajuste aplicables al hub y a todas las bodegas país.",
            "Auditar periódicamente la exactitud del inventario físico contra el ERP y el WMS, liderando la investigación de diferencias recurrentes y determinando sus causas raíz (recepción, movimiento, facturación, traslado o merma).",
            "Validar los ajustes de inventario conforme a la matriz de aprobación, coordinar su registro contable con Administración y Finanzas y presentar los reportes de inventario conciliado y mermas ante la Dirección de Cadena de Suministros y la Junta Directiva."
          ]
        },
        {
          "proceso": "Planificación de demanda y S&OP",
          "items": [
            "Definir la estrategia corporativa de cobertura y niveles mínimos y máximos de inventario por país, marca y bodega, vigilando permanentemente la relación inventario-venta para evitar quiebres y sobreinventario.",
            "Entregar oportunamente el inventario cuadrado y depurado por referencia y ubicación a la Coordinación Corporativa de Planificación de Compras y Reabastecimiento como base única y confiable para el ciclo mensual de S&OP y el plan de reparto."
          ]
        },
        {
          "proceso": "Inventarios selectivos y general de tienda",
          "items": [
            "Establecer el estándar corporativo de conteos selectivos semanales y de inventario general anual en tiendas y kioscos —incluyendo conteos previos y posteriores a temporadas comerciales fuertes— impulsando el uso homologado de WMS y dispositivos móviles en todos los países.",
            "Consolidar el registro histórico de diferencias y mermas de puntos de venta para identificar patrones de riesgo y proponer controles preventivos junto con Retail y Finanzas."
          ]
        },
        {
          "proceso": "Reposición e inventario del almacén e-commerce",
          "items": [
            "Definir las reglas de segregación, conciliación mensual y sincronización de stock de los almacenes de comercio electrónico frente a los almacenes principales y canales digitales para prevenir sobreventas y descuadres.",
            "Auditar la exactitud de inventario de las operaciones web multipaís y validar los criterios de reserva de seguridad para campañas y fechas de alta demanda digital."
          ]
        },
        {
          "proceso": "Gobierno logístico, KPIs y excelencia operativa",
          "items": [
            "Definir y monitorear los indicadores corporativos de salud de inventario —exactitud de inventario (inventory accuracy), días de cobertura, rotación, stock de lenta rotación u obsoleto y tasa de merma— en el tablero ejecutivo regional.",
            "Asegurar la eliminación de inventarios paralelos entre áreas, promoviendo una fuente única de verdad en el ERP y el WMS y liderando planes de mejora continua en disciplina transaccional."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Preservar la independencia del control de inventario respecto a la operación física de bodegas, articulando con Operaciones y Logística para que los equipos de almacén ejecuten conteos y movimientos conforme a la norma corporativa.",
            "Administrar el presupuesto de la gerencia y estructurar el plan de incorporación y desarrollo del equipo analítico de inventario previsto en el crecimiento de la unidad.",
            "Participar en los comités de S&OP, Calidad y Mejora Continua y Finanzas y Riesgos aportando análisis de capital de trabajo inmovilizado, antigüedad de stock y riesgos de merma."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Industrial, Logística, Administración, Estadística o carrera afín, y posgrado (especialización o maestría) en Cadena de Suministro, Gestión de Inventarios, Operaciones o Gerencia.",
        "experiencia": "De 10 a 15 años en gestión estratégica de inventarios, control de stock multipaís, auditoría de almacenes y cadena de suministro, incluyendo 5 años o más dirigiendo áreas de inventario, control de operaciones o suministro en empresas comerciales, de distribución o retail.",
        "habilidades": [
          "Estrategia de inventarios, cálculo de coberturas, stocks de seguridad, rotación, obsolescencia y clasificación ABC",
          "Diseño y gobierno de sistemas de conteos cíclicos, inventarios generales (World-to-Work), auditoría transaccional y control de mermas",
          "Conciliación física-contable de inventarios y gobierno de datos maestros de stock en entornos multialmacén y omnicanal",
          "Excel avanzado (modelamiento de inventarios, auditoría de grandes bases y conciliaciones)",
          "Odoo (ERP), WMS y Lark: avanzado en módulos de inventario y trazabilidad",
          "Tableros de gestión (Power BI): avanzado (diseño e interpretación de KPIs de inventario)",
          "Herramientas de IA aplicadas a detección de anomalías de stock, análisis de cobertura y previsión de quiebres: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Ninguna",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa de Cadena de Suministros",
          "Gerencia Corporativa de Operaciones y Logística y Gerencias País de Operaciones y Logística (cumplimiento de la norma de inventario)",
          "Dirección Corporativa de Compras y Coordinación Corporativa de Planificación de Compras y Reabastecimiento (entrega de inventario cuadrado)",
          "Gerencias de Retail, E-Commerce, Ventas al Mayor y Postventa (inventarios de tiendas, bodegas web y garantías)",
          "Dirección de Administración y Finanzas (Contabilidad y control de ajustes), Tecnología y Sistemas y Gobierno del Dato"
        ],
        "externas": [
          "Auditores externos (soporte en tomas físicas y validación de saldos de inventario)",
          "Proveedores de soluciones WMS, captura móvil o servicios especializados de conteo físico (cuando aplique)"
        ]
      },
      "marco_normativo": [
        "Norma corporativa de control de inventarios, conteos cíclicos, ajustes y bajas contables de Grupo Kenex",
        "Normas internacionales de información financiera aplicables a valuación, deterioro y control de inventarios",
        "Políticas corporativas de gobernanza del dato, trazabilidad en ERP/WMS y matriz de aprobación"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas en oficina; exposición eventual a ruido, calor y caídas al mismo o distinto nivel durante auditorías físicas en bodegas y centros de distribución.",
        "Mecánicos": "Exposición eventual al tránsito de montacargas, transpaletas y mercancía apilada durante inspecciones y conteos de verificación en almacén.",
        "Psicosociales": "Alta responsabilidad por la confiabilidad de cifras de inventario de alto valor financiero, cierres periódicos de auditoría, investigación de discrepancias sensibles y viajes entre países.",
        "Disergonómicos": "Posturas sedentarias prolongadas frente a pantallas de análisis alternadas con recorridos de pie durante verificaciones físicas en bodegas y tiendas."
      },
      "notas": [
        "Cargo nuevo del catálogo (código 5018, escalón Gerente, apellido Corporativo, situación «Sin ocupantes hoy»), correspondiente a la gerencia corporativa de «Inventario» creada en estructura-tobe-datos.js dentro de la Dirección de Cadena de Suministro.",
        "Principio de segregación de funciones del modelo To-Be: reporta directamente a la Dirección Corporativa de Cadena de Suministros al lado de Operaciones y Logística, de modo que quien controla el inventario no depende de quien lo mueve físicamente. Entrega el inventario cuadrado a Planificación de Compras y Reabastecimiento (Compras) y no administra el maestro de precios.",
        "Actualmente figura sin reportes directos (`supervisa_a: []`); en estructura-tobe-datos.js se contempla incorporar un Analista de Inventario bajo esta gerencia, momento en el cual deberá actualizarse `supervisa_a` y el factor `Personas`."
      ]
    },
    "coordinador-despacho": {
      "denominacion": "Coordinador(a) Corporativo(a) de Despacho",
      "nombre_v6": "Coordinador(a) Corporativo(a) de Despacho",
      "codigo": "3528",
      "escalon": "Coordinador(a) I",
      "apellido": "Corporativo",
      "familias": [
        "Logística, Bodega y Abastecimiento"
      ],
      "unidad": "Dirección de Cadena de Suministro · Despacho",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Gerente Corporativo(a) de Operaciones y Logística",
      "supervisa_a": [
        "Analista de Tráfico y Despacho"
      ],
      "objetivo": "Coordinar la ejecución física y documental de los despachos desde el almacén principal (hub) hacia los países, tiendas y clientes de Grupo Kenex con base en las órdenes de reparto emitidas por Planificación de Compras y Reabastecimiento, asegurando la correcta preparación, cubicaje, embarque, programación de transporte, confirmación de entregas y estandarización de las prácticas de despacho con las operaciones país.",
      "responsabilidades": [
        {
          "proceso": "Preparación de pedidos (picking, packing y embalaje)",
          "items": [
            "Recibir las órdenes de reparto aprobadas por Planificación de Compras y Reabastecimiento y programar las olas de picking, packing, verificación de calidad y embalaje en el hub principal dentro de los acuerdos de nivel de servicio.",
            "Verificar la integridad física, etiquetado y cubicaje de cada despacho antes de su pase a zona de carga, coordinando con bodega la atención prioritaria de pedidos urgentes y de temporada."
          ]
        },
        {
          "proceso": "Facturación logística y transferencia a despacho",
          "items": [
            "Asegurar el cotejo exacto entre los pedidos pistoleados por almacén y las órdenes originales —cantidades, referencias y colores— antes de emitir la factura o documento de transferencia inter-compañía.",
            "Verificar que cada despacho cuente con su paquete documental completo (factura, lista de empaque, guías y permisología aplicable) previo a la liberación física hacia tránsito."
          ]
        },
        {
          "proceso": "Despacho y última milla",
          "items": [
            "Programar y coordinar el transporte terrestre, aéreo, marítimo o courier desde el hub hacia países, tiendas y clientes, asignando rutas, consolidaciones y ventanas de carga.",
            "Dar seguimiento activo a cada despacho hasta la entrega efectiva y remitir oportunamente la confirmación formal de entrega a Planificación de Compras y Reabastecimiento y a las áreas solicitantes.",
            "Acordar y desplegar junto con las gerencias país de Operaciones y Logística procedimientos comunes de despacho, trazabilidad y registro en Lark y ERP."
          ]
        },
        {
          "proceso": "Tráfico e importaciones",
          "items": [
            "Coordinar con agentes de carga, navieras, aerolíneas y corredores aduanales la reserva de espacio, consolidación de contenedores o carga aérea y liquidación aduanal de los embarques que salen del hub hacia las filiales.",
            "Entregar oportunamente el aviso de embarque y la documentación aduanal completa a las coordinaciones logísticas de los países destino para agilizar su nacionalización y recepción."
          ]
        },
        {
          "proceso": "Traslados internos entre bodegas y áreas",
          "items": [
            "Coordinar la ejecución física, documentación y seguimiento de traslados aprobados entre bodegas del hub, tiendas y áreas internas, asegurando su registro exacto en el ERP y el cierre de entregas."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Devolver de inmediato a Planificación de Compras y Reabastecimiento cualquier orden de reparto que presente insuficiencia de stock o requiera modificación de cantidades o destinos, sin alterar unilateralmente la asignación.",
            "Planificar, asignar y evaluar el desempeño operativo y técnico del Analista de Tráfico y Despacho a su cargo.",
            "Reportar semanalmente a la Gerencia Corporativa de Operaciones y Logística los indicadores de cumplimiento de despacho, tiempos de ciclo, costos de transporte e incidencias en tránsito."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Industrial, Logística, Comercio Exterior, Administración o carrera afín.",
        "experiencia": "De 5 a 7 años en coordinación de despachos, preparación de pedidos, tráfico internacional, gestión de transporte y operación de centros de distribución (hub), incluyendo 1 a 2 años conduciendo equipos de tráfico o soporte logístico.",
        "habilidades": [
          "Coordinación de operaciones de despacho, cubicaje de contenedores, consolidación de carga y última milla",
          "Tráfico internacional, documentación de exportación/reexportación, zonas francas e interlocución con operadores de carga",
          "Operación de sistemas de gestión de almacenes (WMS), control de SLA de despacho y trazabilidad de entregas",
          "Excel avanzado (programación de despachos, cubicaje y seguimiento de KPIs)",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a programación de rutas, seguimiento de embarques y reportes operativos: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Un equipo responsable de una función",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia Corporativa de Operaciones y Logística",
          "Analista de Tráfico y Despacho y supervisión de bodega del hub",
          "Coordinación Corporativa de Planificación de Compras y Reabastecimiento (recepción de órdenes de reparto y confirmación de entregas)",
          "Gerencias País de Operaciones y Logística y Coordinaciones de Operaciones e Importaciones",
          "Gerencia Corporativa de Inventario, Facturación y equipos comerciales de los países"
        ],
        "externas": [
          "Navieras, aerolíneas, agentes de carga (freight forwarders) y corredores aduanales",
          "Empresas de transporte terrestre, couriers y operadores de última milla"
        ]
      },
      "marco_normativo": [
        "Políticas corporativas de despacho, preparación de pedidos, seguridad de carga y control documental de Grupo Kenex",
        "Normativa aduanera, de reexportación, regímenes de zona libre y transporte de carga vigente",
        "Normativa de seguridad y salud ocupacional aplicable a muelles de carga y operaciones de almacén"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas en oficina; exposición periódica a ruido, calor y caídas al mismo o distinto nivel durante verificaciones en muelles de despacho y bodega.",
        "Mecánicos": "Exposición ocasional al tránsito de montacargas, transpaletas, vehículos de carga y caída de mercancía durante la supervisión de cargue y despacho.",
        "Psicosociales": "Carga mental por cumplimiento estricto de ventanas de embarque, cortes diarios de despacho, coordinación con operadores externos y picos de volumen en temporadas comerciales.",
        "Disergonómicos": "Alternancia entre posturas sedentarias prolongadas frente a pantalla y desplazamientos frecuentes de pie en áreas de empaque y muelles."
      },
      "notas": [
        "Cargo nuevo del catálogo (código 3528, escalón Coordinador(a) I, apellido Corporativo, situación «Sin ocupantes hoy»), correspondiente a la unidad «Despacho» dentro de Operaciones y Logística Corporativa en estructura-tobe-datos.js.",
        "Frontera operativa clave del modelo To-Be: ejecuta el movimiento físico y documental del despacho (preparar, cargar, transportar, embarcar y confirmar entrega), pero no decide qué mercancía va a cada país o tienda; ante cualquier faltante o cambio requerido devuelve la orden a Planificación de Compras y Reabastecimiento (3527).",
        "Supervisa al Analista de Tráfico y Despacho (2017) en el frente corporativo/hub y articula con las gerencias país de Operaciones y Logística para mantener estándares comunes de despacho."
      ]
    },
    "coordinador-servicios-generales": {
      "denominacion": "Coordinador(a) País de Servicios Generales",
      "nombre_v6": "Coordinador(a) País de Servicios Generales",
      "codigo": "3529",
      "escalon": "Coordinador(a) I",
      "apellido": "País",
      "familias": [
        "Logística, Bodega y Abastecimiento"
      ],
      "unidad": "Operaciones y Logística País · Servicios Generales",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente de Operaciones y Logística",
      "supervisa_a": [],
      "objetivo": "Coordinar el mantenimiento preventivo y correctivo de oficinas, bodegas y tiendas, la administración de servicios de sede, suministros internos, mensajería administrativa, seguridad física y supervisión en sitio de contratistas en el país, garantizando la continuidad operativa, seguridad y adecuadas condiciones físicas de todas las instalaciones de Grupo Kenex.",
      "responsabilidades": [
        {
          "proceso": "Mantenimiento de infraestructura e instalaciones",
          "items": [
            "Planificar y coordinar el mantenimiento preventivo y la atención oportuna de fallas en oficinas, bodegas y puntos de venta, abarcando sistema eléctrico, alumbrado, climatización, circuito cerrado de televisión, alarmas contra incendio e intrusión e infraestructura general.",
            "Ejecutar directamente intervenciones menores dentro de su alcance técnico o activar y supervisar contratistas especializados cuando el trabajo requiera terceros, verificando que cada instalación quede plenamente operativa."
          ]
        },
        {
          "proceso": "Gestión de la sede y relación con el arrendador o condominio",
          "items": [
            "Atender la relación operativa con la administración de edificios, parques industriales y centros comerciales donde operan las sedes y bodegas del país, coordinando permisos de trabajo e intervenciones en áreas comunes.",
            "Dar seguimiento mensual al cumplimiento de cuotas de condominio, servicios básicos (agua, electricidad, aseo, telecomunicaciones de respaldo) y gestión de contingencias de suministro para evitar interrupciones."
          ]
        },
        {
          "proceso": "Mantenimiento e incidencias de infraestructura de tienda",
          "items": [
            "Atender y resolver oportunamente las incidencias físicas de tiendas y kioscos —vitrinas, pisos, iluminación, señalización, sistemas de alarma, cámaras en coordinación con TI y órdenes de chequeo del centro comercial.",
            "Llevar el calendario y control de vigencia de permisos municipales, certificaciones de bomberos y requisitos de operación exigidos por las administraciones de centros comerciales."
          ]
        },
        {
          "proceso": "Gestión de suministros de oficina y consumibles",
          "items": [
            "Controlar el inventario interno de insumos de oficina, papelería, consumibles y material de limpieza de cada sede, detectando oportunamente las necesidades de reposición.",
            "Canalizar las requisiciones de compra a través de Compras Internas · Procura, recibir y verificar los suministros en el depósito interno y entregarlos con control a las áreas solicitantes."
          ]
        },
        {
          "proceso": "Mensajería, correspondencia y transporte administrativo",
          "items": [
            "Programar y controlar las rutas diarias de mensajería y transporte administrativo para la distribución de correspondencia, documentación ante bancos y entes públicos y recolección de soportes y valores desde puntos de venta hacia la sede principal.",
            "Verificar el registro de constancias de entrega y el cumplimiento de normas de seguridad y tiempos en cada movimiento administrativo."
          ]
        },
        {
          "proceso": "Seguridad física y control de acceso a las sedes",
          "items": [
            "Administrar las rutinas de apertura y cierre de instalaciones, custodia controlada de llaves y claves de acceso y operatividad de las centrales de alarma de intrusión e incendio.",
            "Coordinar con la vigilancia del inmueble o servicios de monitoreo externo la respuesta inmediata y el reporte documentado ante cualquier evento o incidente de seguridad."
          ]
        },
        {
          "proceso": "Gestión de contratistas y proveedores de servicios generales",
          "items": [
            "Definir el alcance técnico de los trabajos de obra civil, plomería, pintura, limpieza, mantenimiento general o montaje de tienda y solicitar cotizaciones comparativas en articulación con Compras Internas · Procura.",
            "Supervisar en sitio la ejecución de los contratistas, exigir el cumplimiento de normas de seguridad y calidad, emitir la recepción conforme del trabajo y entregar la documentación a Administración y Finanzas para el trámite de pago."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Mantener actualizado el registro de incidencias, cronogramas de mantenimiento preventivo, expedientes de contratistas y presupuestos ejecutados de servicios generales del país.",
            "Apoyar a Operaciones y Logística y a PMO en las adecuaciones físicas, aperturas, remodelaciones o cierres de tiendas, bodegas y oficinas en el país."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Ingeniería Industrial, Ingeniería Civil, Arquitectura o carrera afín.",
        "experiencia": "De 5 a 7 años en administración de servicios generales, mantenimiento de instalaciones, supervisión de contratistas, seguridad física y soporte a múltiples sedes o tiendas en empresas comerciales, de distribución o retail.",
        "habilidades": [
          "Mantenimiento preventivo y correctivo de instalaciones eléctricas, climatización, CCTV, alarmas e infraestructura física",
          "Supervisión de contratistas de mantenimiento, limpieza, obra civil y adecuación de puntos de venta",
          "Gestión administrativa de sedes, relación con arrendadores y centros comerciales, permisos municipales y de bomberos",
          "Control de inventarios de suministros de oficina, logística de mensajería y protocolos de seguridad física",
          "Excel intermedio (cronogramas de mantenimiento, control de presupuestos e inventarios de insumos)",
          "Odoo (ERP) y Lark: intermedio",
          "Herramientas de IA aplicadas a planificación de mantenimiento, redacción de reportes y control de incidencias: básico-intermedio",
          "Licencia de conducir vigente y conocimiento de normativa local de seguridad ocupacional"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Manejo general de bienes",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia de Operaciones y Logística (país)",
          "Coordinación de Compras Internas · Procura (solicitud y contratación de contratistas e insumos)",
          "Gerencia de Administración y Finanzas (trámite de pagos de contratistas, condominios y servicios)",
          "Gerentes y Supervisores de Tienda, Bodegas, Soporte Técnico de TI, Visual Merchandising y PMO"
        ],
        "externas": [
          "Contratistas de mantenimiento eléctrico, climatización, obra civil, plomería, pintura, limpieza y seguridad",
          "Administraciones de edificios, centros comerciales y arrendadores de locales y bodegas",
          "Empresas de servicios públicos, monitoreo de alarmas, mensajería externa y autoridades municipales o de bomberos"
        ]
      },
      "marco_normativo": [
        "Normativa nacional y municipal de seguridad industrial, prevención de incendios, higiene y salud ocupacional aplicable a oficinas, tiendas y bodegas",
        "Reglamentos internos de centros comerciales, parques industriales y contratos de arrendamiento vigentes",
        "Política corporativa única de compras, matriz de aprobación y lineamientos de seguridad física y control de activos de Grupo Kenex"
      ],
      "riesgos_laborales": {
        "Físicos": "Exposición a ruido, polvo, cambios de temperatura, riesgo eléctrico en inspecciones de tableros o luminarias y caídas al mismo o distinto nivel en techos, bodegas y áreas en mantenimiento.",
        "Químicos": "Exposición ocasional a productos de limpieza, solventes, pinturas o gases durante la supervisión de trabajos de mantenimiento y adecuación.",
        "Mecánicos": "Riesgo en manipulación de herramientas menores, trabajos cercanos a escaleras o equipos en reparación y accidentes viales durante desplazamientos entre sedes, bodegas y tiendas.",
        "Psicosociales": "Carga mental por atención simultánea de emergencias de infraestructura en múltiples puntos de venta y sedes, disponibilidad ante alarmas o fallas fuera de horario y coordinación de varios contratistas.",
        "Disergonómicos": "Desplazamientos frecuentes de pie, levantamiento eventual de suministros o materiales y posturas forzadas durante inspecciones técnicas, alternados con trabajo administrativo en oficina."
      },
      "notas": [
        "Cargo nuevo del catálogo (código 3529, escalón Coordinador(a) I, apellido País), correspondiente a la unidad «Servicios Generales» ubicada bajo la Gerencia País de Operaciones y Logística en estructura-tobe-datos.js.",
        "En el modelo To-Be se formaliza esta coordinación en cada país bajo Operaciones y Logística (anteriormente dispersa en Administración o Recursos Humanos), separando la gestión operativa y supervisión en sitio (Servicios Generales) de la compra formal de servicios e insumos (Compras Internas · Procura) y del pago a proveedores (Administración y Finanzas).",
        "Supervisa operativamente en sitio a contratistas externos y personal motorizado o de apoyo asignado a rutas administrativas; validar por país si en adelante tendrá personal propio de mantenimiento o mensajería en nómina para actualizar `supervisa_a` y el factor `Personas`."
      ]
    },
    "gerente-planificacion-demanda": {
      "denominacion": "Gerente Corporativo(a) de Planificación de la Demanda y Nuevos Mercados",
      "nombre_v6": "Gerente Corporativo(a) de Planificación de la Demanda y Nuevos Mercados",
      "codigo": "5019",
      "escalon": "Gerente",
      "apellido": "Corporativo",
      "familias": [
        "Comercial (Mayoreo / KAM / Cubitt)"
      ],
      "unidad": "Dirección Comercial · Planificación de la Demanda y Nuevos Mercados",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) Corporativo(a) Comercial",
      "supervisa_a": [],
      "objetivo": "Dirigir la planificación de la demanda de la marca propia Cubitt, consolidar el plan regional de demanda de todas las marcas del grupo, asignar las metas comerciales por país, canal y tienda, y estructurar el estudio y la entrada a nuevos mercados y canales de Grupo Kenex, asegurando una línea base única y confiable para la toma de decisiones comerciales, financieras y de abastecimiento.",
      "responsabilidades": [
        {
          "proceso": "Inteligencia de mercado y análisis competitivo",
          "items": [
            "Definir, contratar y analizar junto con Mercadeo las fuentes externas de datos de sell-out, precios competitivos y tendencias por categoría y país para sustentar las proyecciones de demanda y expansión.",
            "Elaborar estudios de viabilidad comercial de nuevos países y canales donde el grupo aún no opera, identificando el formato de entrada óptimo y el potencial de volumen y rentabilidad."
          ]
        },
        {
          "proceso": "Construcción y aprobación del forecast comercial regional",
          "items": [
            "Construir el forecast anual y mensualizado de demanda de Cubitt por país, canal, cliente y familia de producto con base en históricos de venta, cobertura y metas de crecimiento.",
            "Integrar la proyección de demanda de Casio generada por la Gerencia Corporativa de Marca Casio para consolidar el plan único de demanda regional de Grupo Kenex ante el Comité Comercial.",
            "Desagregar y asignar las metas anuales y trimestrales aprobadas por país, canal y punto de venta, entregando a las unidades de Ventas el plan comercial sin asumir su dirección operativa."
          ]
        },
        {
          "proceso": "Definición de la política de precios y de márgenes por mercado",
          "items": [
            "Modelar escenarios de precios de referencia, márgenes objetivo y elasticidad competitiva por país y canal para soportar las decisiones de política comercial de la Dirección Corporativa Comercial.",
            "Evaluar la estructura de precios y rentabilidad esperada al diseñar el ingreso a nuevos mercados o tipologías de canal."
          ]
        },
        {
          "proceso": "Planificación del portafolio comercial y depuración del surtido",
          "items": [
            "Analizar la rotación, el aporte al Pareto y el ciclo de vida de cada referencia, modelo y color para proponer incorporaciones, refuerzos y depuraciones de surtido por mercado.",
            "Definir el peso planificado por categoría y variante que orienta el desarrollo de colecciones y el plan anual de compras."
          ]
        },
        {
          "proceso": "Asignación de inventario y planificación de la preventa por mercado",
          "items": [
            "Establecer los criterios de distribución y cobertura objetivo del inventario planificado entre países y canales conforme al forecast aprobado y a las prioridades estratégicas.",
            "Incorporar en los modelos de demanda el registro de demanda no atendida y las preventas comprometidas contra tránsito para recalibrar cuotas y recomendaciones de asignación."
          ]
        },
        {
          "proceso": "Consolidación del desempeño comercial regional y ajuste del plan",
          "items": [
            "Monitorear mensualmente el cumplimiento consolidado de ventas y demanda por país, canal, marca y familia frente al plan aprobado, proyectando cierres y detectando brechas relevantes.",
            "Proponer ajustes trimestrales al forecast, a la mezcla de surtido o a la distribución de metas en el Comité Comercial."
          ]
        },
        {
          "proceso": "Planificación de demanda y S&OP",
          "items": [
            "Consolidar el estado de inventarios, sell-in, sell-out y proyección de demanda por SKU, país y canal como insumo central de la sesión mensual de S&OP.",
            "Alinear con Compras, Cadena de Suministro y Finanzas el plan único de demanda y suministro aprobado, distinguiendo la planificación de metas comerciales de la reposición operativa de tiendas."
          ]
        },
        {
          "proceso": "Gobierno de socios, distribuidores y operaciones tercerizadas",
          "items": [
            "Preparar el modelo comercial, las metas iniciales y el plan de despliegue gradual para la entrada a nuevos mercados mediante grandes superficies, socios locales, distribuidores o tiendas propias.",
            "Integrar los reportes de venta e inventario de socios, distribuidores y mercados emergentes al tablero consolidado de demanda regional."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Estandarizar metodologías, plantillas y modelos analíticos de proyección de demanda en coordinación con Tecnología y Gobierno de IA.",
            "Acompañar la etapa inicial de apertura comercial de nuevos mercados hasta su transferencia ordenada a las gerencias de canal y gerencias país correspondientes."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Ingeniería Industrial, Economía, Administración, Estadística o carrera afín, y posgrado (especialización o maestría) en Planificación de la Demanda, Inteligencia Comercial, Cadena de Suministro o Gerencia.",
        "experiencia": "De 10 a 15 años en planificación de la demanda, planeación comercial, S&OP, inteligencia de mercado y desarrollo de nuevos mercados en empresas multipaís de consumo masivo, retail o electrónica de consumo.",
        "habilidades": [
          "Modelado estadístico de demanda, forecasting multicanal, S&OP y planificación de surtido",
          "Evaluación financiera y comercial de nuevos mercados, casos de negocio y modelos de entrada",
          "Análisis de sell-in, sell-out, rotación, cobertura de inventario, precios y márgenes",
          "Excel avanzado y modelado analítico de datos",
          "Tableros de gestión (Power BI): avanzado (diseño y análisis)",
          "Odoo (ERP) y Lark: intermedio",
          "Herramientas de IA aplicadas a proyecciones de demanda y análisis de mercado: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Ninguna",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa Comercial y Comité Comercial",
          "Gerencia Corporativa de Marca Casio y Gerencia Corporativa Comercial (Ventas)",
          "Gerencias de Unidad de Negocio de Ventas al Mayor, Retail y E-commerce y Growth",
          "Dirección de Compras (Planificación de Compras y Reabastecimiento) y Dirección de Cadena de Suministro (Inventario)",
          "Dirección de Innovación y Desarrollo de Productos, Mercadeo (Insights y ROI), Finanzas y Gobierno de IA"
        ],
        "externas": [
          "Proveedores externos de fuentes de inteligencia de mercado, auditorías de retail y datos de sell-out",
          "Potenciales socios comerciales, cadenas y distribuidores en mercados objetivo de expansión",
          "Consultores locales y cámaras de comercio en países bajo evaluación comercial"
        ]
      },
      "marco_normativo": [
        "Políticas corporativas de planificación comercial, S&OP, precios, márgenes y asignación de inventario de Grupo Kenex",
        "Lineamientos de gobierno del dato, confidencialidad y contratación de fuentes de información externa",
        "Normativa comercial, arancelaria y de entrada a mercados aplicable en los países donde opera o proyecta expandirse el grupo"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por la exactitud del forecast regional y la viabilidad de nuevos mercados, presión en cierres de planificación y S&OP, y viajes periódicos de prospección.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso intensivo de pantallas y teclado, y fatiga visual."
      },
      "notas": [
        "Cargo incorporado al catálogo optimizado desde la estructura organizativa To-Be (código 5019). Se clasifica en el escalón «Gerente» con apellido «Corporativo» por su reporte directo a la Dirección Corporativa Comercial y alcance regional.",
        "Esta gerencia fija y reparte las metas comerciales y planifica la demanda de Cubitt consolidando también la de Casio; se distingue claramente de Planificación de Compras y Reabastecimiento (en la Dirección de Compras), que compra al hub de Panamá y planifica el reabastecimiento físico de tiendas.",
        "En estructura-tobe-datos.js permanecen abiertas las decisiones sobre mantener Planificación de la Demanda y Nuevos Mercados en una sola unidad o dividirla en dos, así como confirmar su denominación definitiva frente a «Planificación Comercial»."
      ]
    },
    "gerente-marca-casio": {
      "denominacion": "Gerente Corporativo(a) de Marca Casio",
      "nombre_v6": "Gerente Corporativo(a) de Marca Casio",
      "codigo": "5020",
      "escalon": "Gerente",
      "apellido": "Corporativo",
      "familias": [
        "Comercial (Mayoreo / KAM / Cubitt)"
      ],
      "unidad": "Dirección Comercial · Marca Casio",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) Corporativo(a) Comercial",
      "supervisa_a": [],
      "objetivo": "Dirigir la estrategia regional de la marca representada Casio en Grupo Kenex, traduciendo los lineamientos de la casa matriz en el plan anual de marca, el presupuesto de coinversión, las normas de gestión para los países y la planificación de la demanda por modelo, país y canal, para maximizar el posicionamiento, el cumplimiento de acuerdos con la casa matriz y el desempeño comercial de la marca.",
      "responsabilidades": [
        {
          "proceso": "Construcción y aprobación del forecast comercial regional",
          "items": [
            "Planificar la demanda regional de Casio por línea de producto, modelo, país y canal en coherencia con el catálogo y los compromisos anuales acordados con la casa matriz.",
            "Entregar oportunamente el plan de demanda de Casio a la Gerencia Corporativa de Planificación de la Demanda y Nuevos Mercados para su consolidación en el plan de demanda del grupo."
          ]
        },
        {
          "proceso": "Planificación del portafolio comercial y depuración del surtido",
          "items": [
            "Evaluar los lanzamientos de catálogo, ediciones especiales y discontinuaciones comunicados por la casa matriz para definir el surtido óptimo de Casio por país y canal.",
            "Recomendar en el Comité Comercial ajustes de mezcla, refuerzos de referencias clave y planes de salida para referencias de baja rotación de la marca."
          ]
        },
        {
          "proceso": "Planificación del calendario promocional y de campañas comerciales",
          "items": [
            "Estructurar el calendario regional de lanzamientos, temporadas clave y campañas comerciales de Casio integrando los lineamientos globales de la casa matriz con las prioridades de cada país.",
            "Coordinar con Ventas y Compras la disponibilidad de inventario y el apoyo promocional requeridos para cada hito del calendario de la marca."
          ]
        },
        {
          "proceso": "Consolidación del desempeño comercial regional y ajuste del plan",
          "items": [
            "Analizar mensualmente el desempeño de sell-in, sell-out, participación y cumplimiento de metas de Casio por país, canal y línea de producto.",
            "Preparar y sustentar los informes periódicos de gestión, inversión y resultados exigidos por la casa matriz de Casio y por la Dirección Corporativa Comercial."
          ]
        },
        {
          "proceso": "Planificación del plan anual de mercadeo y del presupuesto",
          "items": [
            "Elaborar el plan anual de mercadeo de Casio para la región y negociar con la casa matriz los presupuestos de coinversión, fondos de apoyo y metas asociadas.",
            "Administrar y controlar la ejecución del presupuesto regional y los soportes documentales exigidos por la casa matriz para el reconocimiento de la coinversión."
          ]
        },
        {
          "proceso": "Desarrollo y ejecución de campañas",
          "items": [
            "Estructurar el paquete regional de campañas de Casio a partir de los activos, guías de comunicación y prioridades globales definidas por la casa matriz.",
            "Emitir los lineamientos de ejecución, tono y mezcla de medios para las campañas regionales de la marca, verificando el cumplimiento de estándares de identidad."
          ]
        },
        {
          "proceso": "Adaptación local y despliegue por país de la comunicación regional",
          "items": [
            "Emitir las normas e indicaciones de gestión de Marca Casio hacia las coordinaciones de Marca Casio adscritas a Mercadeo país, asegurando consistencia en la ejecución local.",
            "Validar las adaptaciones locales de piezas, activaciones y evidencias de despliegue remitidas por los países antes de consolidar el reporte a la casa matriz."
          ]
        },
        {
          "proceso": "Gestión de franquicias Casio",
          "items": [
            "Acompañar la relación estratégica con las franquicias Casio en lo referente a estándares de marca, remodelaciones, provisión de material POP y marquesinas, y capacitación de producto.",
            "Elevar y gestionar ante la casa matriz las solicitudes de presupuestos de apoyo y planes de renovación para la red de franquicias vigentes."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Actuar como enlace técnico-comercial y de marca ante la casa matriz de Casio en coordinación con la Dirección Corporativa Comercial y la Dirección de Compras (Compras Casio).",
            "Velar por el cumplimiento estricto de los acuerdos de representación, guías de marca y políticas de exhibición de Casio en tiendas propias, franquicias y canales digitales."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Mercadeo, Administración, Comercio Internacional, Publicidad o carrera afín, y posgrado (especialización o maestría) en Gerencia de Marca, Dirección Comercial o Mercadeo.",
        "experiencia": "De 10 a 15 años en gestión de marcas internacionales representadas (brand management), planificación de demanda y mercadeo regional en electrónica de consumo, relojería o retail multipaís.",
        "habilidades": [
          "Brand management regional, gestión de contratos de representación y negociación de coinversión con casas matrices",
          "Planificación de demanda por catálogo, gestión de surtido y análisis de sell-in y sell-out",
          "Planificación de campañas de mercadeo, trade marketing, estándares de exhibición y franquicias",
          "Excel intermedio-avanzado y manejo de presupuestos de coinversión",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a análisis de portafolio y documentación ejecutiva: intermedio",
          "Inglés: avanzado (interlocución fluida con casa matriz)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Ninguna",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa Comercial y Comité Comercial",
          "Gerencia Corporativa de Planificación de la Demanda y Nuevos Mercados",
          "Dirección de Compras (Coordinación de Compras Casio) y Gerencia Corporativa Comercial (Ventas)",
          "Mercadeo corporativo, Visual Merchandising y Coordinaciones de Marca Casio en Mercadeo país",
          "Gerencias de Unidad de Negocio de Retail, E-commerce y Growth y Postventa"
        ],
        "externas": [
          "Casa matriz de Casio (Japón y oficinas regionales de la marca)",
          "Franquiciados de la marca Casio y clientes clave seleccionados",
          "Agencias locales de medios, producción y activaciones vinculadas a campañas de Casio"
        ]
      },
      "marco_normativo": [
        "Acuerdos de distribución, lineamientos globales de marca, manuales de identidad y políticas de coinversión de Casio",
        "Políticas corporativas comerciales, de planificación de demanda, precios, presupuestos y mercadeo de Grupo Kenex",
        "Contratos de franquicia Casio y normativa de propiedad intelectual y publicidad aplicable en los países donde opera el grupo"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por el cumplimiento de metas y estándares ante la casa matriz, coordinación en múltiples husos horarios, cierres de coinversión y viajes regionales e internacionales.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantallas y fatiga asociada a traslados frecuentes."
      },
      "notas": [
        "Cargo incorporado al catálogo optimizado desde la estructura organizativa To-Be (código 5020; anteriormente denominado Brand Management). Reporta directamente a la Dirección Corporativa Comercial.",
        "Esta gerencia planifica el mercadeo regional y la demanda de la marca Casio, pero no dirige operativamente a la fuerza de ventas ni a los equipos locales: se relaciona funcionalmente por norma con las coordinaciones de Marca Casio ubicadas dentro de Mercadeo país."
      ]
    },
    "gerente-pais": {
      "denominacion": "Gerente País",
      "nombre_v6": "Gerente País",
      "codigo": "5021",
      "escalon": "Gerente",
      "apellido": "País",
      "familias": [
        "Comercial (Mayoreo / KAM / Cubitt)"
      ],
      "unidad": "Dirección Comercial · Gerencia País (CO / US / GT)",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) Corporativo(a) Comercial",
      "supervisa_a": [],
      "objetivo": "Coordinar la ejecución comercial integral y la articulación operativa de Grupo Kenex en el mercado asignado (filiales propias o mercados con operación tercerizada), enlazando a los equipos locales y operadores con la Dirección Corporativa Comercial y las áreas regionales para asegurar el cumplimiento de resultados, la coherencia operativa y, cuando corresponda, el respaldo de la representación legal local.",
      "responsabilidades": [
        {
          "proceso": "Gobierno de socios, distribuidores y operaciones tercerizadas",
          "items": [
            "Supervisar el cumplimiento de los acuerdos operativos, metas comerciales y niveles de servicio en mercados operados mediante terceros o alianzas locales.",
            "Coordinar con el operador local los asuntos de inventario, reposición, logística, exhibición y reportería periódica conforme a los estándares definidos por Grupo Kenex."
          ]
        },
        {
          "proceso": "Consolidación del desempeño comercial regional y ajuste del plan",
          "items": [
            "Participar en la planificación comercial mensual del país junto con las áreas regionales de Comercial, Retail, Marketplace y Mercadeo para alinear prioridades y presupuestos.",
            "Recibir, analizar y dar seguimiento a los informes de resultados comerciales y financieros del mercado asignado, elevando alertas y propuestas de ajuste a la Dirección Corporativa Comercial."
          ]
        },
        {
          "proceso": "Torre de control retail regional y consolidación de KPIs",
          "items": [
            "Dar seguimiento a los indicadores clave de desempeño de las tiendas y puntos de venta del país (ventas, conversión, ticket promedio y cobertura) para impulsar acciones oportunas de mejora.",
            "Asegurar la entrega oportuna y confiable de la información operativa del mercado para su integración en los tableros regionales."
          ]
        },
        {
          "proceso": "Gestión de socios y partners regionales retail",
          "items": [
            "Mantener una interlocución continua con operadores, socios y aliados comerciales del país para trasladar estándares regionales de metas, servicio, exhibición y seguimiento.",
            "Monitorear la rentabilidad operativa por punto de venta o acuerdo y proponer ajustes comerciales ante desviaciones frente al plan."
          ]
        },
        {
          "proceso": "Adaptación local y despliegue por país de la comunicación regional",
          "items": [
            "Coordinar con los equipos locales la ejecución oportuna de actividades de Mercadeo, eventos y Visual Merchandising alineadas con el calendario comercial del país.",
            "Apoyar a Mercadeo regional en la revisión de requisitos regulatorios y comerciales locales aplicables a promociones, presupuestos de eventos y comunicaciones."
          ]
        },
        {
          "proceso": "Gestión de la estructura societaria y de las representaciones legales",
          "items": [
            "Ejercer la representación legal de la filial local cuando le haya sido formalmente otorgada, suscribiendo actos y gestiones dentro de los límites de poder y la matriz de aprobación del grupo.",
            "Coordinar con Consultoría Jurídica, Finanzas y los bufetes locales la atención oportuna de obligaciones societarias, regulatorias, permisos y gestiones ante entidades del país."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Servir de enlace ejecutivo entre los equipos funcionales del país y las gerencias corporativas para destrabar asuntos transversales que involucren logística local, administración, mercadeo y ventas.",
            "Revisar presupuestos locales de eventos, iniciativas comerciales y gastos operativos del mercado dentro de su ámbito de coordinación antes de su aprobación correspondiente."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración de Empresas, Ingeniería Industrial, Economía, Comercio Internacional o carrera afín, y posgrado (especialización o maestría) en Dirección Comercial, Administración o Gerencia.",
        "experiencia": "De 10 a 15 años en gestión comercial, dirección operativa de filiales o desarrollo de negocios en retail, consumo masivo o distribución, incluyendo experiencia coordinando equipos multidisciplinarios y operadores locales.",
        "habilidades": [
          "Gestión comercial integral de país, coordinación interáreas y supervisión de operadores tercerizados",
          "Lectura de estados de resultados (P&L) de filial, control presupuestario y análisis de KPIs comerciales",
          "Conocimiento práctico del marco mercantil, tributario, aduanero y regulatorio del país de operación",
          "Negociación con aliados comerciales, centros comerciales, proveedores logísticos y actores locales",
          "Excel intermedio y lectura ejecutiva de tableros de gestión (Power BI)",
          "Odoo (ERP) y Lark: intermedio",
          "Herramientas de IA aplicadas a seguimiento de gestión y análisis ejecutivo: intermedio",
          "Inglés: intermedio (avanzado en mercados de habla inglesa)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Ninguna",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa Comercial y Gerencia Corporativa Comercial (Ventas)",
          "Gerencias de Unidad de Negocio (Retail, Ventas al Mayor, E-commerce y Growth, Postventa)",
          "Equipos funcionales locales del país (Comercial, Logística, Mercadeo, Visual Merchandising y Administración)",
          "Direcciones Corporativas de Cadena de Suministro, Finanzas, Desarrollo Corporativo y Consultoría Jurídica"
        ],
        "externas": [
          "Operadores tercerizados, socios comerciales y aliados estratégicos en el país",
          "Bufetes jurídicos locales, administradores de centros comerciales y operadores logísticos",
          "Entidades gubernamentales, cámaras de comercio y autoridades regulatorias locales"
        ]
      },
      "marco_normativo": [
        "Políticas corporativas comerciales, de gobierno de socios, matriz de aprobación y cumplimiento de Grupo Kenex",
        "Estatutos societarios y poderes de representación legal de la entidad local cuando aplique",
        "Legislación mercantil, tributaria, aduanera, laboral y de protección al consumidor vigente en el país asignado"
      ],
      "riesgos_laborales": {
        "Biológicos": "Contacto frecuente con público general durante visitas a tiendas, centros comerciales y reuniones externas.",
        "Físicos": "Iluminación y temperatura inadecuadas en oficina, desplazamientos urbanos y traslados frecuentes a tiendas y bodegas, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por la coordinación transversal del mercado y la representación institucional local, manejo de incidencias simultáneas y viajes periódicos a casa matriz.",
        "Disergonómicos": "Combinación de posturas sedentarias prolongadas en oficina con recorridos frecuentes en visitas operativas y traslados."
      },
      "notas": [
        "Cargo incorporado al catálogo optimizado desde la estructura organizativa To-Be (código 5021). Aplica con alcance adaptado a la realidad de cada mercado donde opera esta figura (filial propia en Colombia, operación en Estados Unidos y supervisión de operación tercerizada en Guatemala).",
        "En estructura-tobe-datos.js se mantiene como decisión abierta precisar el alcance definitivo de la Gerencia País, su articulación exacta con las gerencias funcionales locales (para evitar doble línea de mando) y su posible extensión a otros mercados."
      ]
    },
    "gun-ventas-mayor": {
      "denominacion": "Gerente de Unidad de Negocio de Ventas al Mayor",
      "nombre_v6": "Gerente de Unidad de Negocio de Ventas al Mayor",
      "codigo": "4810",
      "escalon": "Gerente de unidad de negocio",
      "apellido": "Corporativo",
      "familias": [
        "Comercial (Mayoreo / KAM / Cubitt)"
      ],
      "unidad": "Dirección Comercial · Ventas · Ventas al Mayor",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Gerente Corporativo(a) Comercial",
      "supervisa_a": [
        "Gerente Comercial"
      ],
      "objetivo": "Dirigir la estrategia regional, el gobierno de política comercial y el desempeño integral de la unidad de negocio de Ventas al Mayor de la marca Cubitt en todos los países donde opera Grupo Kenex y en los mercados de exportación sin operación propia, asegurando el cumplimiento de cuotas, la rentabilidad por cuenta y el desarrollo sostenido de las gerencias país del canal.",
      "responsabilidades": [
        {
          "proceso": "Planificación comercial anual y trimestral",
          "items": [
            "Definir junto con las gerencias país el plan comercial anual y trimestral del canal mayorista de Cubitt por país, vendedor y tipología de cliente.",
            "Desplegar las cuotas mensuales y trimestrales del canal y ejecutar reajustes periódicos en función del avance de ventas, estacionalidad y lanzamientos."
          ]
        },
        {
          "proceso": "Construcción y aprobación del forecast comercial regional",
          "items": [
            "Consolidar y validar los requerimientos de demanda del canal mayorista de todos los países y mercados regionales de exportación como insumo del forecast regional.",
            "Sustentar ante Planificación de la Demanda y el Comité Comercial los supuestos de crecimiento, cartera activa y nuevos clientes del canal."
          ]
        },
        {
          "proceso": "Segmentación de clientes y gobierno de política comercial",
          "items": [
            "Mantener actualizada la segmentación regional de clientes mayoristas de Cubitt por volumen, frecuencia y formato de canal (cadenas, grandes superficies, distribuidores y clientes corporativos).",
            "Velar por la aplicación homogénea de listas de precios, matrices de descuento, condiciones de crédito y esquemas de comisiones del canal en todos los países."
          ]
        },
        {
          "proceso": "Gestión de preventa contra tránsito y demanda no cumplida",
          "items": [
            "Establecer reglas regionales de asignación de preventas contra embarques confirmados para evitar concentración excesiva de inventario en un solo cliente.",
            "Asegurar la captura sistemática de la demanda no atendida en todos los países del canal mayorista para retroalimentar el ciclo de S&OP."
          ]
        },
        {
          "proceso": "Gestión de cuentas clave y grandes superficies (KAM)",
          "items": [
            "Liderar la estrategia regional y acompañar la negociación de acuerdos anuales con grandes superficies, cadenas y distribuidores ancla de Cubitt.",
            "Coordinar con Cuentas Clave y Trade, Visual Merchandising y las gerencias país los planes de exhibición, promotoría, semanas de cobertura y activaciones en cuentas clave."
          ]
        },
        {
          "proceso": "Gestión de venta corporativa",
          "items": [
            "Estructurar los lineamientos comerciales, márgenes mínimos y tiempos de respuesta para cotizaciones de venta corporativa y proyectos de co-branding o personalización de producto.",
            "Aprobar propuestas corporativas de alto volumen y coordinar con Compras, Mercadeo y Desarrollo de Productos la viabilidad de producción especial."
          ]
        },
        {
          "proceso": "Gestión de línea blanca / marca privada",
          "items": [
            "Evaluar y conducir las oportunidades comerciales de fabricación bajo marca privada para clientes estratégicos, articulando el brief con Desarrollo de Productos y el costeo con Compras.",
            "Asegurar la formalización de proformas, condiciones de pago, plazos de entrega y rentabilidad objetivo en cada proyecto de línea blanca."
          ]
        },
        {
          "proceso": "Reportería comercial y toma de decisión basada en data",
          "items": [
            "Consolidar y analizar semanal y mensualmente los indicadores de venta al mayor por país, cartera, familia de producto, cobranza y proyección de cierre.",
            "Conducir sesiones semanales de seguimiento con los Gerentes Comerciales país y presentar el desempeño y planes de acción del canal a la Gerencia Corporativa Comercial."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Atender y desarrollar directamente la cartera de distribuidores mayoristas de Cubitt en Centroamérica, el Caribe y demás mercados regionales sin operación propia despachados desde Panamá.",
            "Dirigir, desarrollar y evaluar el desempeño de los Gerentes Comerciales país, homologando estándares y mejores prácticas de venta B2B."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Mercadeo, Comercio Internacional, Economía o carrera afín, y posgrado (especialización o maestría) en Dirección Comercial, Ventas B2B o Gerencia.",
        "experiencia": "De 8 a 12 años en gestión comercial B2B, distribución mayorista y cuentas clave (KAM), incluyendo experiencia dirigiendo equipos comerciales multipaís y mercados de exportación en consumo masivo o electrónica.",
        "habilidades": [
          "Gestión de canales mayoristas (wholesale), distribuidores internacionales y negociación con grandes superficies",
          "Gobierno de políticas de precios, descuentos, crédito comercial, preventa y comisiones",
          "Gestión de negocios B2B especializados (venta corporativa, co-branding y proyectos de marca privada)",
          "Excel intermedio-avanzado y análisis de márgenes y rentabilidad por cliente",
          "Odoo (ERP) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a seguimiento de cartera y análisis comercial: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Excepcional",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia Corporativa Comercial (Ventas) y Dirección Corporativa Comercial",
          "Gerentes Comerciales país (Ventas al Mayor)",
          "Gerencia Corporativa de Planificación de la Demanda y Nuevos Mercados",
          "Dirección de Compras, Cadena de Suministro (Inventario y Logística), Innovación y Desarrollo de Productos y Finanzas (Crédito y Cobranza)",
          "Mercadeo (Cuentas Clave y Trade y Visual Merchandising) y Postventa"
        ],
        "externas": [
          "Distribuidores mayoristas regionales de Cubitt en Centroamérica, el Caribe y mercados de exportación",
          "Directivos comerciales de grandes superficies, cadenas y cuentas clave",
          "Clientes corporativos y aliados de proyectos de marca privada"
        ]
      },
      "marco_normativo": [
        "Políticas comerciales, de segmentación, precios, descuentos, crédito, cobranza y comisiones de Grupo Kenex",
        "Normativa de comercio exterior, exportación desde zona franca y acuerdos comerciales regionales",
        "Contratos de distribución mayorista, consignación, marca privada y confidencialidad vigentes"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por metas regionales de venta al mayor y margen del canal, negociaciones exigentes con grandes cadenas y viajes frecuentes entre países.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantallas y fatiga por traslados aéreos y terrestres frecuentes."
      },
      "notas": [
        "Cargo incorporado al catálogo optimizado desde la estructura organizativa To-Be (código 4810, escalón «Gerente de unidad de negocio», apellido «Corporativo»). Actualmente figura sin ocupante confirmado («Sin ocupantes hoy»).",
        "Conforme a estructura-tobe-datos.js, el canal Ventas al Mayor atiende exclusivamente la marca propia Cubitt tanto a nivel regional como en los países.",
        "Permanece como decisión organizativa abierta definir junto con la Dirección Comercial la frontera operativa exacta entre la cartera regional de exportación de Cubitt y la cartera atendida por cada país."
      ]
    },
    "gun-retail": {
      "denominacion": "Gerente de Unidad de Negocio de Retail",
      "nombre_v6": "Gerente de Unidad de Negocio de Retail",
      "codigo": "4811",
      "escalon": "Gerente de unidad de negocio",
      "apellido": "Corporativo",
      "familias": [
        "Retail - Tiendas"
      ],
      "unidad": "Dirección Comercial · Ventas · Retail",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente Corporativo(a) Comercial",
      "supervisa_a": [
        "Gerente de Ventas"
      ],
      "objetivo": "Dirigir la línea rectora, la estrategia comercial, la rentabilidad y el estándar operativo de toda la red de tiendas y kioscos propios, franquicias Cubitt y formatos retail asociados de Grupo Kenex en la región, asegurando una experiencia homogénea de servicio, la disciplina en indicadores de punto de venta, la ejecución ordenada de aperturas y remodelaciones y el desarrollo de las gerencias país de Retail.",
      "responsabilidades": [
        {
          "proceso": "Planificación comercial retail y forecast por tienda",
          "items": [
            "Consolidar y validar el forecast anual y mensual de ventas retail de todos los países propios, franquicias y socios en coordinación con Planificación de la Demanda.",
            "Revisar el despliegue individualizado de metas por tienda y proponer reajustes regionales ante cambios de tráfico, aperturas o estacionalidad."
          ]
        },
        {
          "proceso": "Torre de control retail regional y consolidación de KPIs",
          "items": [
            "Dirigir la evolución y operación de la Torre de Control retail regional consolidando ventas, conversión, ticket promedio, unidades por transacción (UPT), cobertura de inventario y dotación por país.",
            "Evaluar semanal y mensualmente el desempeño de cada país y tienda, acordando planes correctivos con las gerencias país de Retail."
          ]
        },
        {
          "proceso": "Supervisión y visitas periódicas a tiendas",
          "items": [
            "Definir el modelo común de supervisión de puntos de venta, rutinas operativas, protocolo de servicio al cliente y formación de equipos de tienda para todos los países.",
            "Realizar visitas periódicas de calibración a las redes de tiendas de los distintos países para verificar estándares, acompañar a los gerentes locales y homologar buenas prácticas."
          ]
        },
        {
          "proceso": "Apertura de tienda o kiosco propio",
          "items": [
            "Evaluar nuevas ubicaciones y sustentar el análisis comercial y financiero de cada propuesta de apertura (proyección de ventas, gastos, margen y retorno) ante la Dirección Comercial y Finanzas.",
            "Acompañar la ejecución de cada proyecto de apertura junto con la PMO, Visual Merchandising, Sistemas y las gerencias país hasta la puesta en marcha conforme al formato estándar."
          ]
        },
        {
          "proceso": "Remodelación y renovación de imagen de tienda",
          "items": [
            "Planificar y priorizar el calendario regional de remodelaciones y renovaciones de imagen agrupando intervenciones para maximizar el retorno y minimizar interrupciones de venta.",
            "Validar junto con Visual Merchandising y la PMO la alineación de cada punto renovado con el estándar visual y operativo del grupo."
          ]
        },
        {
          "proceso": "Gestión de franquicias Cubitt",
          "items": [
            "Estructurar y operar el modelo regional de franquicias Cubitt, incluyendo estándares operativos, protocolo de reportería obligatoria, transferencia de herramientas de gestión y acompañamiento continuo.",
            "Supervisar el cumplimiento contractual y de imagen de los franquiciados, coordinando auditorías y planes de mejora."
          ]
        },
        {
          "proceso": "Gestión de socios y partners regionales retail",
          "items": [
            "Coordinar operativamente las unidades retail gestionadas con socios y partners regionales, monitoreando su estado de resultados (P&L) por punto de venta y su cobertura de inventario.",
            "Trasladar estándares regionales de metas, seguimiento, esquemas de incentivos y experiencia en tienda a los operadores asociados."
          ]
        },
        {
          "proceso": "Auditoría de tienda y autoauditoría del gerente",
          "items": [
            "Establecer el sistema regional de auditoría y autoauditoría de tiendas para verificar estándar operativo, mantenimiento, exhibición y cumplimiento normativo en todos los mercados.",
            "Dar seguimiento a los planes de cierre de hallazgos críticos y validar el cumplimiento de los ciclos de inspección."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Asegurar la ejecución en tienda de las campañas comerciales y coordinar los servicios de montaje de Visual Merchandising con Mercadeo para su mantenimiento diario en sala.",
            "Impulsar la homologación regional de esquemas de comisiones e incentivos de tienda atados a KPIs clave en coordinación con Desarrollo Corporativo y Finanzas.",
            "Dirigir, formar y evaluar el desempeño de los Gerentes de Ventas país de Retail, liberando a la Gerencia Corporativa Comercial de la operatividad diaria de tiendas."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración de Empresas, Mercadeo, Ingeniería Industrial o carrera afín, y posgrado (especialización o maestría) en Retail Management, Dirección Comercial o Gerencia.",
        "experiencia": "De 8 a 12 años en dirección de cadenas de tiendas y gestión regional de retail en moda, accesorios, relojería o electrónica de consumo, incluyendo liderazgo de operaciones multitienda en más de un país y expansión de formatos.",
        "habilidades": [
          "Dirección regional de retail multitienda, rentabilidad por metro cuadrado y gobierno de KPIs (conversión, ticket promedio, UPT, VPT)",
          "Expansión de tiendas, evaluación financiera de locales (payback), remodelaciones y modelos de franquicia",
          "Estándares de operación de tienda, experiencia al cliente, control de inventarios y esquemas de incentivos retail",
          "Excel intermedio-avanzado y lectura de P&L por punto de venta",
          "Tableros de gestión (Power BI / Torre de Control): intermedio-avanzado",
          "Odoo (ERP / POS) y Lark: intermedio",
          "Herramientas de IA aplicadas a analítica de retail y seguimiento operativo: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Excepcional",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia Corporativa Comercial (Ventas) y Dirección Corporativa Comercial",
          "Gerentes de Ventas país (Retail) y Gerentes País en mercados con operación asociada",
          "Gerencia Corporativa de Planificación de la Demanda y Nuevos Mercados y Gerencia Corporativa de Marca Casio",
          "PMO (aperturas y remodelaciones), Mercadeo (Visual Merchandising y campañas), Compras (Reabastecimiento), Cadena de Suministro (Inventario), Postventa, Finanzas y Desarrollo Corporativo"
        ],
        "externas": [
          "Franquiciados de Cubitt y socios u operadores retail regionales",
          "Directivos y gerentes comerciales de grupos de centros comerciales en la región",
          "Proveedores especializados de arquitectura comercial, mobiliario y auditoría de punto de venta"
        ]
      },
      "marco_normativo": [
        "Políticas corporativas de operación de tiendas, inventarios, manejo de efectivo, comisiones, auditoría y servicio al cliente de Grupo Kenex",
        "Contratos de franquicia Cubitt, acuerdos con socios retail y contratos de arrendamiento en centros comerciales",
        "Normativa comercial, laboral, fiscal de punto de venta, municipal y de protección al consumidor vigente en los países donde opera la red"
      ],
      "riesgos_laborales": {
        "Biológicos": "Contacto frecuente con público general durante visitas de auditoría y supervisión a tiendas y centros comerciales.",
        "Físicos": "Iluminación y temperatura inadecuadas, caídas al mismo nivel en tiendas, bodegas o locales en obra de apertura y remodelación.",
        "Mecánicos": "Exposición eventual a golpes o cortes durante inspecciones en locales en proceso de montaje o remodelación.",
        "Psicosociales": "Alta responsabilidad por resultados de la red regional de tiendas, aperturas simultáneas, coordinación multipaís y viajes frecuentes.",
        "Disergonómicos": "Posturas sedentarias prolongadas combinadas con largos recorridos a pie en centros comerciales y traslados frecuentes."
      },
      "notas": [
        "Cargo incorporado al catálogo optimizado desde la estructura organizativa To-Be (código 4811, escalón «Gerente de unidad de negocio», apellido «Corporativo»).",
        "Asume la línea rectora regional de tiendas y kioscos propios, franquicias Cubitt y socios retail, supervisando a los Gerentes de Ventas país (código 4521) y descargando a la Gerencia Corporativa Comercial de tareas operativas de tienda."
      ]
    },
    "gun-ecommerce-growth": {
      "denominacion": "Gerente de Unidad de Negocio de E-commerce y Growth",
      "nombre_v6": "Gerente de Unidad de Negocio de E-commerce y Growth",
      "codigo": "4812",
      "escalon": "Gerente de unidad de negocio",
      "apellido": "Corporativo",
      "familias": [
        "E-commerce y Ventas Web"
      ],
      "unidad": "Dirección Comercial · Ventas · E-commerce y Growth",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente Corporativo(a) Comercial",
      "supervisa_a": [
        "Gerente de E-Commerce"
      ],
      "objetivo": "Dirigir la estrategia regional, el crecimiento rentable y la línea rectora de todos los canales digitales de venta de Grupo Kenex —sitios propios, marketplaces en Latinoamérica y Estados Unidos, ventas asistidas y ventas en vivo—, integrando la optimización de conversión (CRO), la pauta de performance y la gestión de CRM y recompra para maximizar las ventas en línea, controlar el costo de adquisición y consolidar la operación de las gerencias país de E-commerce.",
      "responsabilidades": [
        {
          "proceso": "Planificación comercial de e-commerce y forecast por canal",
          "items": [
            "Construir y consolidar el forecast anual y trimestral de ventas digitales por país y subcanal (sitios propios, marketplaces, chat y ventas en vivo) en coordinación con Planificación de la Demanda.",
            "Planificar y administrar el presupuesto regional de pauta de performance para adquisición y conversión, asegurando su consolidación presupuestaria con Finanzas y su sincronización con la pauta de marca de Mercadeo."
          ]
        },
        {
          "proceso": "Onboarding y expansión de marketplaces",
          "items": [
            "Evaluar y priorizar la expansión hacia nuevos marketplaces en Latinoamérica y Estados Unidos, definiendo el caso de negocio, criterios de margen y requisitos técnicos de integración.",
            "Fijar el estándar regional de incorporación, publicación de catálogos, pruebas de flujo y reactivación de cuentas de marketplaces."
          ]
        },
        {
          "proceso": "Gestión operativa de sitios propios Shopify",
          "items": [
            "Establecer la línea rectora de operación, arquitectura comercial, catálogo, promociones y medios de pago de las tiendas propias en Shopify para todos los países.",
            "Liderar la hoja de ruta de optimización de conversión (CRO), pruebas A/B y mejoras de experiencia de compra en los sitios propios."
          ]
        },
        {
          "proceso": "Gestión operativa de marketplaces LATAM",
          "items": [
            "Definir estándares regionales de operación, participación en campañas estructurales, niveles de servicio y reputación en los marketplaces de Latinoamérica.",
            "Supervisar junto con las gerencias país la sincronización de inventarios y el control de sobreventa entre marketplaces y sitios propios."
          ]
        },
        {
          "proceso": "Gestión operativa de marketplaces USA",
          "items": [
            "Dirigir la estrategia comercial, la rentabilidad por plataforma y la optimización de publicidad y posicionamiento en los marketplaces de Estados Unidos.",
            "Alinear con la gerencia local y agencias especializadas las políticas de catálogo, reposición a centros logísticos de terceros (FBA), devoluciones y salud de cuentas."
          ]
        },
        {
          "proceso": "Planificación de temporadas altas y capacidad operativa",
          "items": [
            "Establecer el marco regional de preparación anticipada para temporadas pico digitales (Black Friday, cierre de año y eventos de marketplaces), integrando proyección de demanda, inventario, pauta y capacidad de atención y despacho.",
            "Transferir mejores prácticas de dimensionamiento operativo entre países para sostener niveles de servicio durante picos de volumen."
          ]
        },
        {
          "proceso": "Reportería y KPIs de e-commerce",
          "items": [
            "Diseñar y operar el tablero regional de KPIs digitales consolidando ventas por canal, tasa de conversión, costo de adquisición (CAC), retorno de inversión publicitaria (ROAS), recompra, tasa de devolución y niveles de servicio.",
            "Presentar mensualmente los resultados y el P&L del canal digital a la Gerencia Corporativa Comercial y la Dirección Comercial, liderando planes de optimización."
          ]
        },
        {
          "proceso": "Desarrollo y ejecución de campañas",
          "items": [
            "Planificar y ejecutar las campañas de pauta de performance, audiencias, automatizaciones de correo y programas de CRM orientados a conversión y recompra.",
            "Articular el calendario de campañas digitales de conversión con las campañas de posicionamiento y lanzamientos lideradas por Mercadeo."
          ]
        },
        {
          "proceso": "Diseño de producto digital (webs, correos y app)",
          "items": [
            "Priorizar los requerimientos funcionales y de experiencia de compra para sitios web, correos automatizados y flujos digitales con base en analítica de comportamiento y conversión.",
            "Validar desde la perspectiva de negocio los prototipos UX/UI elaborados por Desarrollo y Calidad de Productos y coordinar su implementación técnica con Tecnología."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Gobernar la estrategia de CRM, segmentación de bases de clientes digitales, automatizaciones de ciclo de vida y palancas de retención y recompra en todos los mercados.",
            "Dirigir, desarrollar y evaluar el desempeño de los Gerentes de E-Commerce país, articulando además la separación ordenada entre venta digital y atención postventa junto con la unidad de Postventa."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Mercadeo, Administración, Ingeniería, Comunicación o carrera afín, y posgrado (especialización o maestría) en Comercio Electrónico, Growth Marketing, Negocios Digitales o Gerencia.",
        "experiencia": "De 8 a 12 años en comercio electrónico, growth marketing, pauta digital de performance y gestión de marketplaces multipaís, incluyendo experiencia liderando equipos regionales de e-commerce y estrategias de CRO y CRM.",
        "habilidades": [
          "Estrategia multicanal de e-commerce (Shopify, marketplaces LATAM y Estados Unidos, venta asistida y en vivo)",
          "Growth marketing: pauta de performance (Meta Ads, Google Ads, Amazon Ads), atribución, ROAS, CAC y embudos de conversión",
          "Optimización de conversión (CRO), analítica digital (GA4 y herramientas de mapas de calor), CRM y marketing de retención",
          "Excel intermedio-avanzado y lectura de P&L de canales digitales",
          "Tableros de gestión (Power BI y plataformas analíticas de marketplaces): intermedio-avanzado",
          "Odoo (ERP) y Lark: intermedio",
          "Herramientas de IA aplicadas a segmentación, automatización, análisis de conversión y proyección de demanda: intermedio",
          "Inglés: avanzado (gestión de marketplaces y agencias en Estados Unidos)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia Corporativa Comercial (Ventas) y Dirección Corporativa Comercial",
          "Gerentes de E-Commerce país (LATAM y Estados Unidos)",
          "Mercadeo (pauta de marca, calendario de campañas, Insights y ROI y Social y Contenido)",
          "Innovación y Desarrollo de Productos (diseño UX/UI web y correos) y Tecnología, Gobernanza del Dato y Cumplimiento (implementación y datos)",
          "Planificación de la Demanda y Nuevos Mercados, Finanzas (consolidación de pauta y pagos), Cadena de Suministro y Postventa"
        ],
        "externas": [
          "Plataformas de comercio electrónico (Shopify) y ejecutivos de marketplaces de Latinoamérica y Estados Unidos",
          "Agencias especializadas en pauta de performance, gestión de Amazon/marketplaces, CRO y CRM",
          "Proveedores de pasarelas de pago, herramientas de analítica digital y operadores de última milla"
        ]
      },
      "marco_normativo": [
        "Políticas corporativas comerciales, de precios, pauta digital, validación de pagos, devoluciones y gobierno del dato de Grupo Kenex",
        "Términos de servicio, políticas de desempeño, publicidad y acuerdos de nivel de servicio de marketplaces y plataformas digitales",
        "Normativa de comercio electrónico, protección de datos personales, publicidad digital, facturación fiscal y protección al consumidor vigente en los países donde opera el grupo"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por metas regionales de venta digital y retorno de inversión publicitaria, presión durante campañas masivas y temporadas pico, y coordinación en múltiples zonas horarias.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantallas, teclado y ratón, y fatiga visual."
      },
      "notas": [
        "Cargo incorporado al catálogo optimizado desde la estructura organizativa To-Be (código 4812, escalón «Gerente de unidad de negocio», apellido «Corporativo»).",
        "Reúne la dirección regional de canales digitales con la pauta de performance, la conversión (CRO) y el CRM; la pauta de marca corresponde a Mercadeo, el diseño UX/UI a Desarrollo y Calidad de Productos y la implementación técnica a Tecnología.",
        "Supervisa funcional y jerárquicamente a los Gerentes de E-Commerce país (código 4520)."
      ]
    },
    "gun-postventa": {
      "denominacion": "Gerente de Unidad de Negocio de Postventa",
      "nombre_v6": "Gerente de Unidad de Negocio de Postventa",
      "codigo": "4813",
      "escalon": "Gerente de unidad de negocio",
      "apellido": "Corporativo",
      "familias": [
        "Postventa y Servicio al Cliente"
      ],
      "unidad": "Dirección Comercial · Ventas · Postventa",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Gerente Corporativo(a) Comercial",
      "supervisa_a": [
        "Gerente de Servicio al Cliente",
        "Gerente de Servicio Técnico"
      ],
      "objetivo": "Dirigir la línea rectora regional de postventa de Grupo Kenex —abarcando atención omnicanal al cliente, garantías, devoluciones, servicio técnico y recuperación de clientes— en todos los países donde opera el grupo, estableciendo estándares homogéneos de servicio, controlando el impacto de las garantías sobre el margen comercial y retroalimentando a Producto y Comercial para sostener la satisfacción del cliente y la reputación de las marcas.",
      "responsabilidades": [
        {
          "proceso": "Gestión de la atención omnicanal al cliente",
          "items": [
            "Definir la arquitectura operativa y los estándares corporativos de atención omnicanal para todos los canales digitales y presenciales del grupo, antes de parametrizar o seleccionar herramientas tecnológicas.",
            "Establecer los criterios de clasificación de contactos, preguntas de entrada, plantillas de respuesta y reglas de bifurcación entre la ruta comercial y la ruta de soporte técnico en todos los países.",
            "Supervisar el cumplimiento regional de los acuerdos de nivel de servicio (SLA) de primera respuesta, resolución y calidad de chats y llamadas, articulando con E-commerce la separación operativa entre venta en línea y atención al cliente."
          ]
        },
        {
          "proceso": "Gestión de garantías y reemplazo de producto de marca propia",
          "items": [
            "Gobernar las políticas y criterios homogéneos de elegibilidad, diagnóstico, reemplazo y auditoría de garantías de la marca propia para tiendas, oficinas y canales digitales en todos los países.",
            "Velar por la trazabilidad integral en Odoo y en los registros compartidos de cada reemplazo ejecutado, verificando la conciliación con bodega de desecho y el control del impacto en el margen comercial.",
            "Aprobar ajustes de procedimiento en los flujos de garantía cuando cambien las líneas de producto, los canales de venta o la normativa local de protección al consumidor."
          ]
        },
        {
          "proceso": "Gestión de casos técnicos y reporte de calidad con fábrica",
          "items": [
            "Consolidar regionalmente los patrones de fallas de hardware y software por referencia, serial y lote reportados por las gerencias país para su escalamiento oportuno ante Desarrollo y Calidad de Productos y las fábricas.",
            "Monitorear el cumplimiento de los ciclos de diagnóstico y corrección de software con los fabricantes, así como la efectividad de las actualizaciones aplicadas antes de devolver producto al cliente.",
            "Participar con Innovación y Desarrollo de Productos, Compras y Comercial en decisiones de cobertura extendida, revisión preventiva de inventario o retiro de lotes afectados por defectos recurrentes."
          ]
        },
        {
          "proceso": "Servicio técnico y reparación de marca representada",
          "items": [
            "Establecer los lineamientos regionales de operación, tiempos comprometidos y calidad técnica para los talleres de servicio técnico y relojería de la marca representada en cada país.",
            "Validar criterios homogéneos de presupuestación fuera de garantía, abastecimiento de repuestos y control de órdenes de servicio, asegurando el cumplimiento de los estándares de la casa matriz."
          ]
        },
        {
          "proceso": "Gestión de garantías en mercados sin operación propia",
          "items": [
            "Dirigir el modelo de atención de garantías para clientes en países sin operación propia o con compras en tránsito, definiendo acuerdos operativos con agentes de servicio y esquemas de reposición periódica de stock.",
            "Controlar los costos logísticos internacionales, la documentación de despacho y los tiempos de resolución de reemplazos en mercados remotos en coordinación con Logística y Finanzas."
          ]
        },
        {
          "proceso": "Escalamiento y recuperación del cliente insatisfecho",
          "items": [
            "Definir la matriz regional de niveles de escalamiento y los umbrales de autorización para soluciones excepcionales de recuperación ante casos críticos, reincidentes o de alta sensibilidad reputacional.",
            "Evaluar y aprobar excepciones de alto impacto —como cambios de generación, reembolsos o compensaciones fuera de política— asegurando su registro documentado y el análisis de causa raíz para prevenir recurrencias."
          ]
        },
        {
          "proceso": "Gobierno del modelo de servicio, estándares y base de conocimiento",
          "items": [
            "Emitir y mantener actualizada la carta de garantía corporativa, los protocolos de atención, los guiones de comunicación y la base de conocimiento oficial en el wiki para países propios, socios y distribuidores.",
            "Homologar los programas de inducción y evaluación de calidad del personal de postventa entre países, en coordinación con Desarrollo Corporativo y Formación.",
            "Conducir la agenda regional de mejora continua del macroproceso de postventa y liderar la coordinación con PMO y Tecnología para la implantación de nuevas capacidades de servicio."
          ]
        },
        {
          "proceso": "Medición de la experiencia del cliente y reportería de postventa",
          "items": [
            "Definir el cuadro regional de indicadores de postventa —SLA de atención y reparación, índice de garantías sobre sell-out, reincidencia técnica, satisfacción y reputación digital— y supervisar sus tableros operativos.",
            "Consolidar y presentar el reporte mensual de desempeño de postventa ante la Gerencia Corporativa Comercial, la Dirección Comercial y la Junta Directiva, cuantificando el costo de garantías y las tendencias por producto y país.",
            "Traducir los hallazgos de experiencia del cliente en planes de acción conjuntos con Retail, E-commerce, Mercadeo e Innovación y Desarrollo de Productos."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Dirigir, desarrollar y evaluar el desempeño de las gerencias país de Servicio al Cliente y de Servicio Técnico, arbitrando prioridades y recursos entre países.",
            "Administrar el presupuesto consolidado de la unidad de negocio de Postventa, velando por la eficiencia en costos de garantías, reembolsos, plataformas y servicio en mercados remotos.",
            "Coordinar con Consultoría Jurídica y las gerencias país la atención de reclamos regulatorios relevantes ante entes de protección al consumidor."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Administración, Ingeniería Industrial, Mercadeo, Comunicación o carrera afín, y posgrado (especialización o maestría) en Experiencia del Cliente (CX), Gerencia de Operaciones, Calidad o Dirección de Negocios.",
        "experiencia": "De 8 a 12 años en gestión de postventa, servicio al cliente omnicanal, políticas de garantía o soporte técnico en empresas de retail, consumo electrónico o distribución con operación en más de un país, incluyendo experiencia conduciendo equipos o gerencias país.",
        "habilidades": [
          "Diseño y gobierno de modelos de experiencia del cliente (CX), atención omnicanal y acuerdos de nivel de servicio (SLA)",
          "Gestión regional de garantías, devoluciones, servicio técnico, análisis de fallas y control de impacto sobre margen",
          "Negociación de soluciones críticas, manejo de crisis reputacionales y normativa comparada de protección al consumidor",
          "Administración presupuestaria e indicadores de calidad y satisfacción de postventa",
          "Excel intermedio a avanzado",
          "Odoo (ERP), Lark y plataformas omnicanal de atención al cliente: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación ejecutiva)",
          "Herramientas de IA aplicadas a clasificación de casos, análisis de sentimiento y aseguramiento de calidad: intermedio",
          "Inglés: intermedio (interlocución técnica con fábricas y casas matrices)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos de un área o dirección",
        "Atención a clientes": "Excepcional",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Gerencia Corporativa Comercial y Dirección Corporativa Comercial",
          "Gerencias país de Servicio al Cliente y de Servicio Técnico (y operaciones de postventa en otros países)",
          "Gerencias de Unidad de Negocio de Retail, E-commerce y Growth, y Ventas al Mayor",
          "Dirección de Innovación y Desarrollo de Productos (Desarrollo y Calidad de Productos) y Dirección de Compras",
          "Cadena de Suministro (Operaciones y Logística e Inventario), Dirección de Finanzas, Tecnología, PMO y Consultoría Jurídica"
        ],
        "externas": [
          "Fábricas y proveedores técnicos de la marca propia (escalamiento de calidad y correcciones de software)",
          "Casa matriz de marcas representadas (estándares de servicio técnico y garantías)",
          "Agentes externos de servicio en mercados sin operación propia y proveedores de plataformas omnicanal",
          "Clientes clave o finales en escalamientos excepcionales y entes de protección al consumidor (con Consultoría Jurídica)"
        ]
      },
      "marco_normativo": [
        "Políticas corporativas de garantía, devoluciones, reembolsos, servicio técnico y disposición de producto defectuoso de Grupo Kenex",
        "Normativa de protección y defensa del consumidor, comercio electrónico y privacidad de datos vigente en los países donde opera el grupo",
        "Estándares técnicos y condiciones de garantía de marcas representadas y lineamientos internos de control presupuestario y confidencialidad"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina y visitas ocasionales a centros de servicio técnico o bodegas, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por la satisfacción del cliente, la reputación de las marcas y el impacto financiero de las garantías en varios países; desgaste emocional por escalamientos críticos, jornadas extendidas y viajes periódicos entre mercados.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantalla y dispositivos móviles, fatiga visual y traslados aéreos o terrestres."
      },
      "notas": [
        "Posición incorporada al catálogo para cubrir la Gerencia de Unidad de Negocio de Postventa definida en estructura-tobe-datos.js (código 4813, bajo Dirección Comercial · Ventas · Postventa).",
        "En el manual de procesos To-Be (Macro 11) concentra las responsabilidades asignadas a «Gerente de Postventa (corporativo)», mientras las gerencias país de Servicio al Cliente (4516) y Servicio Técnico (4517) ejecutan la operación local.",
        "Validar con Comercial y Desarrollo Corporativo la convergencia en cada país entre las gerencias país separadas del catálogo V6 (4516 y 4517) y la gerencia país integrada de Postventa dibujada en estructura-tobe-datos.js."
      ]
    },
    "gerente-diseno-creatividad": {
      "denominacion": "Gerente Corporativo(a) de Diseño y Creatividad",
      "nombre_v6": "Gerente Corporativo(a) de Diseño y Creatividad",
      "codigo": "5016",
      "escalon": "Gerente",
      "apellido": "Corporativo",
      "familias": [
        "Marketing y Contenido"
      ],
      "unidad": "Dirección de Diseño y Estrategia de Marca · Creatividad y Contenido Audiovisual / Diseño de Identidad de Marca",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) Corporativo(a) de Diseño y Estrategia de Marca",
      "supervisa_a": [
        "Analista de Contenido y Diseño"
      ],
      "objetivo": "Dirigir la ejecución creativa, el diseño de identidad visual o la producción audiovisual corporativa de las marcas de Grupo Kenex para todos los países, traduciendo los briefs aprobados de Mercadeo en conceptos, piezas y activos que cumplan fielmente el sistema de marca, ordenando el tráfico creativo y administrando la capacidad mixta interna y externa bajo estándares consistentes de calidad estética.",
      "responsabilidades": [
        {
          "proceso": "Gestión de la identidad y del sistema de marca",
          "items": [
            "Asegurar la aplicación estricta del manual de marca, el territorio visual y el sistema de diseño corporativo en cada concepto, pieza o producción emitida para los distintos canales y países.",
            "Participar con la Dirección Corporativa de Diseño y Estrategia de Marca en la actualización periódica del sistema de diseño, la curaduría de la biblioteca corporativa de activos y las auditorías semestrales de coherencia de marca.",
            "Brindar inducción y lineamientos operativos sobre el uso correcto de la identidad de marca a diseñadores internos, equipos de mercadeo país, freelancers y proveedores creativos."
          ]
        },
        {
          "proceso": "Gestión de solicitudes y tráfico creativo",
          "items": [
            "Garantizar que todas las solicitudes creativas y de diseño ingresen por el formulario único de brief con objetivos claros, formatos definidos y plazos realistas alineados al calendario corporativo.",
            "Planificar mensualmente la capacidad del equipo interno y los requerimientos de refuerzo con freelancers o productoras, anticipando cuellos de botella en temporadas altas y lanzamientos.",
            "Supervisar el cumplimiento de los tiempos de respuesta, las rondas de revisión pactadas y la entrega formal de archivos finales con versiones y derechos documentados."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Conducir la gestión, formación técnica, asignación de cargas y evaluación de desempeño de los Analistas de Contenido y Diseño y especialistas creativos a su cargo.",
            "Administrar el presupuesto operativo asignado a su unidad, validando cotizaciones y entregas de freelancers, productoras o proveedores dentro de la política corporativa de compras.",
            "Trabajar en dupla permanente entre Creatividad y Contenido Audiovisual y Diseño de Identidad de Marca para asegurar una expresión unitaria de cada campaña desde el concepto hasta las piezas finales."
          ]
        }
      ],
      "matices": [
        {
          "unidad": "Creatividad y Contenido Audiovisual",
          "codigo": "5016",
          "reporta_a": "Director(a) Corporativo(a) de Diseño y Estrategia de Marca",
          "responsabilidades": [
            {
              "proceso": "Desarrollo y ejecución de campañas",
              "items": [
                "Traducir el brief de negocio aprobado por Mercadeo en el concepto creativo rector, la narrativa y el territorio audiovisual de cada campaña y lanzamiento corporativo.",
                "Presentar las propuestas creativas ante la Dirección Corporativa de Diseño y Estrategia de Marca y Mercadeo para asegurar calidad estética y cumplimiento del objetivo de negocio antes de iniciar producción."
              ]
            },
            {
              "proceso": "Gestión de solicitudes y tráfico creativo",
              "items": [
                "Clasificar y programar las solicitudes de conceptualización y contenido audiovisual contra el calendario de lanzamientos, coordinando la agenda de estudio, equipos técnicos y recursos externos.",
                "Establecer el plan de rodajes y entregas de edición garantizando sincronización con Diseño de Identidad de Marca, Social y Contenido y Visual Merchandising."
              ]
            },
            {
              "proceso": "Producción central de contenido visual",
              "items": [
                "Dirigir de punta a punta la producción del contenido en video de las campañas corporativas y sus publicaciones en redes, desde el guion y el guion gráfico hasta el rodaje, la dirección y la edición final.",
                "Coordinar con Visual Merchandising la reserva de muestras de producto, la complementariedad con producciones de fotografía, animación y 3D, y el archivo de piezas maestras con derechos vigentes en la biblioteca corporativa."
              ]
            }
          ]
        },
        {
          "unidad": "Diseño de Identidad de Marca",
          "codigo": "5016",
          "reporta_a": "Director(a) Corporativo(a) de Diseño y Estrategia de Marca",
          "responsabilidades": [
            {
              "proceso": "Gestión de la identidad y del sistema de marca",
              "items": [
                "Custodiar operativamente el lenguaje gráfico, la tipografía, la composición y las reglas de aplicación del manual de marca en piezas de campaña, impresos, medios exteriores y activos digitales.",
                "Diseñar y validar las piezas maestras de campaña —vallas, impresos, piezas digitales y publicaciones en redes— a partir del concepto creativo aprobado, verificando su fidelidad al sistema de marca."
              ]
            },
            {
              "proceso": "Gestión de solicitudes y tráfico creativo",
              "items": [
                "Administrar el flujo diario de tráfico creativo de la dirección, asignando cada solicitud aprobada a diseñadores internos o freelancers según especialidad, prioridad y capacidad disponible.",
                "Llevar el control mensual de volumen atendido, tiempos de entrega y retrabajos para presentar la revisión de capacidad ante la Dirección Corporativa de Diseño y Estrategia de Marca."
              ]
            },
            {
              "proceso": "Adaptación local y despliegue por país de la comunicación regional",
              "items": [
                "Estructurar el paquete maestro de recursos gráficos, plantillas editables y guías de adaptación que se entrega a los equipos de Mercadeo país para cada campaña regional.",
                "Definir qué elementos pueden adaptarse localmente a canales, formatos o marketplaces y revisar la coherencia visual de las adaptaciones críticas desplegadas por los países."
              ]
            }
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Diseño Gráfico, Comunicación Visual, Publicidad, Artes Audiovisuales o carrera afín, y posgrado (especialización o maestría) en Dirección Creativa, Dirección de Arte, Estrategia de Marca o Gerencia.",
        "experiencia": "De 10 a 15 años en dirección creativa, dirección de arte, diseño de identidad de marca o producción audiovisual publicitaria, incluyendo 5 años o más dirigiendo áreas o equipos creativos en empresas de retail, consumo o agencias regionales.",
        "habilidades": [
          "Dirección creativa, conceptualización de campañas y storytelling multicanal (énfasis en Creatividad y Contenido Audiovisual)",
          "Dirección de arte, diseño gráfico editorial y digital, sistemas de identidad visual y composición (énfasis en Diseño de Identidad de Marca)",
          "Dirección y supervisión de producción audiovisual, guion, rodaje, edición, postproducción y gestión de estudio",
          "Gestión de tráfico creativo, planificación de capacidad y coordinación de modelos mixtos con freelancers y productoras",
          "Suite de diseño y producción audiovisual (Adobe Creative Cloud, Figma, herramientas de edición de video): avanzado",
          "Excel y Lark: intermedio",
          "Odoo (ERP): básico (consulta)",
          "Herramientas de IA generativa y flujo creativo asistido por IA: intermedio a avanzado",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos responsables de un subproceso",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa de Diseño y Estrategia de Marca",
          "Analistas de Contenido y Diseño y equipo creativo interno",
          "Dirección de Mercadeo y sus unidades corporativas (Social y Contenido, Visual Merchandising, Cuentas Clave y Trade, Insights y ROI)",
          "Gerencias de Mercadeo país y equipos de diseño local (adaptación de paquetes regionales)",
          "Desarrollo y Calidad de Productos (sistema de marca en producto y empaque) y Operaciones y Logística (muestras para producción)"
        ],
        "externas": [
          "Productoras audiovisuales, estudios de grabación, videógrafos y directores de fotografía",
          "Freelancers especializados en diseño gráfico, dirección de arte, edición, locución y postproducción",
          "Agencias creativas y proveedores de licencias de tipografía, música y bancos de activos"
        ]
      },
      "marco_normativo": [
        "Normativa de propiedad intelectual, derechos de autor, derechos de imagen y uso de marcas vigente en los países donde opera Grupo Kenex",
        "Regulaciones de publicidad veraz y lineamientos gráficos de marcas representadas y titulares de licencias",
        "Políticas corporativas de identidad de marca, contratación de proveedores creativos, presupuestos y confidencialidad"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, equipos eléctricos, iluminación de estudio y cableado en locaciones de rodaje u oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta exigencia creativa y presión por fechas simultáneas de lanzamientos y campañas regionales; jornadas extendidas durante rodajes o cierres de campaña.",
        "Disergonómicos": "Posturas sedentarias prolongadas frente a pantalla, uso intensivo de dispositivos de diseño y fatiga visual; posturas de pie prolongadas durante jornadas de rodaje."
      },
      "riesgos_nota": "En «Creatividad y Contenido Audiovisual» existe mayor exposición a riesgos físicos y jornadas variables en estudios o locaciones de rodaje; en «Diseño de Identidad de Marca» predomina el trabajo intensivo en oficina frente a monitores de precisión con alta carga visual y control de tráfico diario.",
      "notas": [
        "Posición incorporada al catálogo (código 5016) para cubrir las dos gerencias corporativas de la Dirección de Diseño y Estrategia de Marca definidas en estructura-tobe-datos.js: «Creatividad y Contenido Audiovisual» y «Diseño de Identidad de Marca».",
        "Se redacta como cargo único con dos matices diferenciados porque ambas gerencias comparten escalón (Gerente · apellido Corporativo), línea de reporte y gobierno del sistema de marca, pero ejercen oficios técnicos distintos (concepto y video frente a dirección de arte, diseño de piezas y tráfico creativo).",
        "En el manual de procesos To-Be (Macro 16) sus responsabilidades corresponden a los roles «Director(a) Creativo(a) · Creatividad y Contenido Audiovisual» y «Director(a) de Arte · Diseño de Identidad de Marca». Validar la adscripción orgánica definitiva de los estudios locales de video y de los diseñadores internos al desplegar las fases de la dirección."
      ]
    },
    "gun-activacion-contenido": {
      "denominacion": "Gerente de Unidad de Negocio de Activación y Contenido",
      "nombre_v6": "Gerente de Unidad de Negocio de Activación y Contenido",
      "codigo": "4814",
      "escalon": "Gerente de unidad de negocio",
      "apellido": "Corporativo",
      "familias": [
        "Marketing y Contenido"
      ],
      "unidad": "Dirección Comercial · Mercadeo · Social y Contenido / Cuentas Clave y Trade",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) de Mercadeo",
      "supervisa_a": [
        "Coordinador(a) de Mercadeo",
        "Especialista de Mercadeo"
      ],
      "objetivo": "Dirigir la estrategia regional, la planificación y el desempeño de la activación de marca en canales digitales y sociales o en cuentas clave y trade marketing de Grupo Kenex, asegurando la ejecución coherente del plan anual de mercadeo en todos los países, el cumplimiento presupuestario y la generación medible de demanda, visibilidad y preferencia hacia las marcas del grupo.",
      "responsabilidades": [
        {
          "proceso": "Planificación del plan anual de mercadeo y del presupuesto",
          "items": [
            "Contribuir a la formulación del plan anual de mercadeo y del presupuesto corporativo de inversión de su frente, distribuyendo recursos por marca, país, temporada y tipo de activación.",
            "Alinear el calendario anual de contenido, alianzas o activaciones de trade con los lanzamientos de producto, las temporadas comerciales y las prioridades de los canales de venta.",
            "Revisar trimestralmente la ejecución presupuestaria de su frente junto con la Dirección de Mercadeo, proponiendo reasignaciones hacia las acciones de mayor impacto y retorno."
          ]
        },
        {
          "proceso": "Reportería de mercadeo y medición del desempeño de marca",
          "items": [
            "Definir y monitorear los indicadores de desempeño de su unidad por marca y país —alcance, interacción, sentimiento, retorno de alianzas, sell-out asociado a activaciones y ejecución presupuestaria— en coordinación con Insights y ROI.",
            "Preparar los análisis periódicos de resultados y aprendizajes de su frente para el tablero mensual de la Dirección de Mercadeo y los reportes exigidos por marcas representadas cuando corresponda.",
            "Traducir las variaciones de desempeño detectadas en ajustes oportunos de calendario editorial, acuerdos con creadores o planes de activación con clientes clave."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Dirigir, desarrollar y evaluar el desempeño de los Coordinadores y Especialistas de Mercadeo asignados a su frente, fijando lineamientos de ejecución para las coordinaciones equivalentes en los países.",
            "Articular permanentemente con Diseño y Estrategia de Marca, Visual Merchandising, E-commerce y Growth y los canales de Ventas para garantizar coherencia de marca y foco en la conversión comercial.",
            "Asegurar que las contrataciones de creadores, agencias de relaciones públicas, eventos o activaciones cumplan las políticas corporativas de compras, derechos de imagen y control presupuestario."
          ]
        }
      ],
      "matices": [
        {
          "unidad": "Social y Contenido",
          "codigo": "4814",
          "reporta_a": "Director(a) de Mercadeo",
          "responsabilidades": [
            {
              "proceso": "Gestión de contenido, redes sociales y comunidad",
              "items": [
                "Definir la estrategia regional de redes sociales, el calendario editorial maestro y los lineamientos de contenido ágil por marca y país, diferenciando el contenido rápido de las producciones centrales de video y fotografía.",
                "Establecer estándares corporativos para la gestión de comunidad, el monitoreo de la reputación digital y la derivación oportuna de consultas comerciales o reclamos de postventa hacia E-commerce y Postventa."
              ]
            },
            {
              "proceso": "Gestión de influencers, embajadores y alianzas de marca",
              "items": [
                "Definir los criterios de selección, segmentación y contratación de creadores de contenido, influencers, embajadores, atletas y acciones de relaciones públicas para las marcas del grupo en todos los mercados.",
                "Negociar acuerdos regionales de contraprestación y alcance, supervisar el calendario de publicaciones y medir el retorno e impacto de cada alianza en coordinación con Insights y ROI y las gerencias de Mercadeo país."
              ]
            },
            {
              "proceso": "Desarrollo y ejecución de campañas",
              "items": [
                "Traducir los briefs de campañas y lanzamientos aprobados en planes de despliegue social, contenidos orgánicos, colaboraciones con creadores y amplificación en relaciones públicas.",
                "Coordinar con Diseño y Estrategia de Marca el suministro de piezas y video corporativo y con E-commerce y Growth la sincronización entre contenido orgánico y pauta de desempeño."
              ]
            }
          ]
        },
        {
          "unidad": "Cuentas Clave y Trade",
          "codigo": "4814",
          "reporta_a": "Director(a) de Mercadeo",
          "responsabilidades": [
            {
              "proceso": "Gestión de mobiliario, POP y activaciones en punto de venta",
              "items": [
                "Estructurar el plan de exhibición, mobiliario, material POP, mesas de experiencia y activaciones presenciales con cada cuenta clave y cadena mayorista, sin asumir la negociación comercial de compras ni ventas.",
                "Evaluar cada solicitud de mobiliario o activación contra el plan de compras del cliente y el ROI proyectado, gestionando las aprobaciones según monto y verificando el sell-out posterior a la instalación."
              ]
            },
            {
              "proceso": "Desarrollo y ejecución de campañas",
              "items": [
                "Diseñar y acordar con las cuentas clave el plan anual de mercadeo de canal —campañas conjuntas, trade marketing, eventos y esquemas de coinversión— en estricta alineación con Ventas al Mayor.",
                "Coordinar con las gerencias de Mercadeo país y las coordinaciones de Trade y Activaciones la ejecución local, la documentación de evidencia y el cierre de coinversiones por campaña."
              ]
            },
            {
              "proceso": "Visual merchandising y ejecución de la imagen en punto de venta",
              "items": [
                "Canalizar hacia Visual Merchandising los requerimientos de exhibición, adaptación de mobiliario y cronogramas de montaje para cuentas clave y grandes superficies, asegurando la aplicación del estándar visual vigente.",
                "Monitorear junto con Visual Merchandising y Ventas al Mayor la conservación de la imagen de marca en los puntos de venta de clientes mayoristas y proponer renovaciones priorizadas por desempeño comercial."
              ]
            }
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Mercadeo, Comunicación Social, Publicidad, Administración o carrera afín, y posgrado (especialización o maestría) en Mercadeo Digital, Trade Marketing, Gestión de Marca o Dirección de Negocios.",
        "experiencia": "De 8 a 12 años en gestión de redes sociales, marketing de contenidos, alianzas con creadores y relaciones públicas, o en trade marketing y mercadeo de cuentas clave en empresas de retail, consumo masivo o marcas con operación en más de un país.",
        "habilidades": [
          "Estrategia de redes sociales, calendarios editoriales, gestión de comunidad, influencers y relaciones públicas (énfasis en Social y Contenido)",
          "Trade marketing, planes de coinversión con cadenas, activaciones en punto de venta y exhibición en canal mayorista (énfasis en Cuentas Clave y Trade)",
          "Planificación presupuestaria de mercadeo, evaluación de ROI de campañas y medición de salud de marca",
          "Negociación con cuentas clave, creadores de contenido, agencias de eventos y socios comerciales",
          "Excel intermedio y plataformas de gestión y analítica de redes sociales / trade: intermedio a avanzado",
          "Odoo (ERP): básico (consulta) y Lark: intermedio",
          "Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a ideación de contenido, escucha social y análisis de campañas: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Alta (equipos de un área o que impactan a toda la organización)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Equipos responsables de un subproceso",
        "Atención a clientes": "Atención especial",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección de Mercadeo y Gerencias de Mercadeo país",
          "Coordinadores y Especialistas de Mercadeo asignados a su frente",
          "Gerencias de Unidad de Negocio de Visual Merchandising, Insights y ROI, Ventas al Mayor, Retail, E-commerce y Growth, y Postventa",
          "Dirección de Diseño y Estrategia de Marca (solicitudes de piezas y video corporativo) y Marca Casio",
          "Dirección de Compras (Compras Internas · Procura) y Dirección de Finanzas (aprobación presupuestaria y coinversiones)"
        ],
        "externas": [
          "Creadores de contenido, influencers, embajadores, atletas y agencias de relaciones públicas (en Social y Contenido)",
          "Equipos de mercadeo y trade de cuentas clave, grandes superficies y clientes mayoristas (en Cuentas Clave y Trade)",
          "Productoras de eventos, agencias de activaciones y proveedores de medios o plataformas digitales"
        ]
      },
      "marco_normativo": [
        "Normativa de publicidad, promociones comerciales, divulgación de pauta con creadores, protección al consumidor y privacidad de datos vigente en los países de operación",
        "Políticas corporativas de identidad de marca, uso de derechos de imagen, compras, coinversión comercial y matriz de aprobación de Grupo Kenex",
        "Términos de servicio de plataformas sociales y lineamientos de marca de casas matrices representadas"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, desplazamientos a puntos de venta, centros comerciales o locaciones de eventos, caídas al mismo nivel.",
        "Psicosociales": "Alta exposición a la reputación digital o cumplimiento de cronogramas de lanzamientos y activaciones simultáneas en varios países; horarios variables por eventos y viajes periódicos.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantallas y dispositivos móviles, fatiga visual y recorridos extensos en visitas a tiendas o eventos."
      },
      "riesgos_nota": "En «Social y Contenido» predomina la exposición continua a pantallas, redes sociales y respuesta ante contingencias de reputación digital; en «Cuentas Clave y Trade» aumentan los desplazamientos a puntos de venta, grandes superficies y supervisión presencial de activaciones y eventos.",
      "notas": [
        "Posición incorporada al catálogo (código 4814) para cubrir dos gerencias de unidad de negocio de Mercadeo definidas en estructura-tobe-datos.js: «Social y Contenido» y «Cuentas Clave y Trade».",
        "Se estructura como cargo único con dos matices diferenciados porque ambos frentes comparten escalón (Gerente de unidad de negocio · apellido Corporativo), línea de reporte y responsabilidad de activación de demanda, con procesos y contrapartes propios.",
        "En «Cuentas Clave y Trade» se mantiene explícita la frontera To-Be: desarrolla la estrategia de marca, trade y coinversión para el canal mayorista sin negociar compras ni ventas, las cuales corresponden a Comercial. Validar con Mercadeo la línea definitiva de reporte funcional hacia las coordinaciones país de Social y Contenido y de Trade y Activaciones."
      ]
    },
    "gun-insights-roi": {
      "denominacion": "Gerente de Unidad de Negocio de Insights y ROI",
      "nombre_v6": "Gerente de Unidad de Negocio de Insights y ROI",
      "codigo": "4815",
      "escalon": "Gerente de unidad de negocio",
      "apellido": "Corporativo",
      "familias": [
        "Marketing y Contenido"
      ],
      "unidad": "Dirección Comercial · Mercadeo · Insights y ROI",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Director(a) de Mercadeo",
      "supervisa_a": [],
      "objetivo": "Dirigir la inteligencia de mercado, la investigación del consumidor y la medición del retorno e incrementalidad de la inversión de mercadeo de Grupo Kenex en todos los países, generando evidencia cuantitativa y modelos analíticos confiables para orientar las decisiones de portafolio, precios, lanzamientos y asignación presupuestaria de Mercadeo, Innovación y Desarrollo de Productos y el Comité Comercial.",
      "responsabilidades": [
        {
          "proceso": "Inteligencia de mercado y análisis competitivo",
          "items": [
            "Dirigir la contratación, integración y explotación de fuentes externas de sell-out, estudios de consumidor, encuestas y datos internos de ventas y de la aplicación para todas las categorías y países.",
            "Elaborar análisis periódicos de participación de marca, ticket promedio, elasticidad y benchmarking de precios y propuestas de la competencia, identificando brechas y oportunidades de mercado.",
            "Entregar la lectura estratégica del consumidor y los insumos cuantitativos para el brief de consumidor de productos nuevos, alimentando a Mercadeo, Innovación y Desarrollo de Productos y Planificación de la Demanda."
          ]
        },
        {
          "proceso": "Reportería de mercadeo y medición del desempeño de marca",
          "items": [
            "Diseñar y ejecutar metodologías rigurosas para medir el retorno de inversión (ROI), el costo de adquisición, la incrementalidad en ventas de cada campaña y la evolución de la salud de marca (reconocimiento, consideración y recompra).",
            "Integrar mensualmente el tablero consolidado de marca e inversión por marca, país y canal para la Dirección de Mercadeo y la Junta Directiva, asegurando conciliación con Finanzas entre pauta de marca y pauta de desempeño.",
            "Atender los requerimientos analíticos de desempeño exigidos por casas matrices de marcas representadas y sustentar recomendaciones de ajuste de inversión o mezcla de canales."
          ]
        },
        {
          "proceso": "Planificación del plan anual de mercadeo y del presupuesto",
          "items": [
            "Construir los supuestos cuantitativos de retorno esperado, potencial de mercado y desempeño histórico por marca, país y canal para fundamentar la propuesta anual de presupuesto de mercadeo.",
            "Realizar evaluaciones previas con consumidores y análisis de viabilidad comercial antes de comprometer la inversión en lanzamientos mayores o entrada a nuevas categorías.",
            "Acompañar las revisiones trimestrales del plan anual identificando oportunidades de reasignación presupuestaria hacia campañas, canales y mercados con mayor retorno incremental."
          ]
        },
        {
          "proceso": "Desarrollo de modelos analíticos y reglas de negocio",
          "items": [
            "Definir junto con Gobierno de IA y Tecnología las reglas de negocio, métricas oficiales y heurísticas de atribución, incrementalidad, segmentación de clientes y comportamiento de demanda.",
            "Validar estadísticamente los modelos analíticos de mercadeo y consumidor contra series históricas antes de su puesta en producción, calibrando periódicamente su ajuste ante cambios de mercado."
          ]
        },
        {
          "proceso": "Construcción, publicación y mantenimiento de tableros",
          "items": [
            "Especificar los requerimientos funcionales, fuentes certificadas y frecuencias de actualización de los tableros corporativos de mercadeo, consumidor, competencia e inversión.",
            "Velar por la consistencia metodológica, la documentación de indicadores y el aprovechamiento efectivo de los tableros publicados entre los equipos de Mercadeo, Comercial y Producto."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Participar como miembro ampliado en el Comité de Gobierno del Dato e IA, velando por la certificación oficial de las fuentes de datos comerciales, de consumidor y de inversión publicitaria.",
            "Administrar el presupuesto asignado a estudios de mercado, paneles de consumidor, herramientas de escucha y fuentes externas de datos, evaluando la calidad técnica de cada proveedor.",
            "Acompañar la formación analítica de los equipos de Mercadeo país para instalar una cultura de decisión basada en evidencia en todos los mercados del grupo."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Estadística, Economía, Ingeniería Industrial, Ciencia de Datos, Mercadeo o carrera afín, y posgrado (especialización o maestría) en Analítica de Mercadeo, Investigación de Mercados, Inteligencia de Negocios o Finanzas.",
        "experiencia": "De 8 a 12 años en inteligencia de mercados, investigación del consumidor, analítica comercial y medición de retorno e incrementalidad de inversión publicitaria en empresas de retail, consumo masivo o comercio electrónico con operación en más de un país.",
        "habilidades": [
          "Investigación de mercados cuantitativa y cualitativa, estudios de marca (brand tracking) y análisis de sell-out y precios",
          "Modelado econométrico y analítico de retorno publicitario (ROI/ROAS), atribución e incrementalidad de campañas",
          "Gobierno de indicadores de negocio, estadística aplicada y traducción de datos en decisiones comerciales y de portafolio",
          "Excel avanzado y modelado de datos (SQL / Python o herramientas analíticas equivalentes): intermedio a avanzado",
          "Tableros de gestión (Power BI) y plataformas de analítica digital: avanzado",
          "Odoo (ERP): básico (consulta) y Lark: intermedio",
          "Herramientas de IA aplicadas a análisis de datos, encuestas y modelado predictivo: intermedio a avanzado",
          "Inglés: intermedio a avanzado"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Media (equipos de una unidad o coordinación)",
        "Gestión de procesos": "Gerenciales",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección de Mercadeo y Gerencias de Mercadeo país",
          "Gerencias de Unidad de Negocio de Social y Contenido, Cuentas Clave y Trade, Visual Merchandising y E-commerce y Growth",
          "Gerencia Corporativa de Planificación de la Demanda y Nuevos Mercados y Comité Comercial",
          "Dirección de Innovación y Desarrollo de Productos (Desarrollo y Calidad de Productos)",
          "Gerencia Corporativa de Gobierno de IA, Gerencia de Tecnología y Sistemas, Dirección de Finanzas y Comité de Gobierno del Dato e IA"
        ],
        "externas": [
          "Proveedores externos de data de sell-out, auditoría de retail e inteligencia competitiva",
          "Agencias y consultoras de investigación de mercados, encuestas y paneles de consumidores",
          "Proveedores de plataformas de analítica, atribución y medición publicitaria"
        ]
      },
      "marco_normativo": [
        "Normativa de protección de datos personales, privacidad digital y consentimiento en encuestas e investigación de consumidores vigente en los países de operación",
        "Políticas corporativas de gobierno del dato, uso responsable de inteligencia artificial, seguridad de la información y confidencialidad de Grupo Kenex",
        "Políticas internas de contratación de proveedores de estudios y control presupuestario"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta responsabilidad por la precisión analítica de recomendaciones de inversión y lanzamiento; carga mental elevada en cierres mensuales, ciclos presupuestarios y validaciones de portafolio.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso continuo de pantalla y teclado, fatiga visual."
      },
      "notas": [
        "Posición nueva sin ocupantes hoy (código 4815), incorporada al catálogo para cubrir la Gerencia de Unidad de Negocio de Insights y ROI definida en estructura-tobe-datos.js dentro de Dirección Comercial · Mercadeo.",
        "En estructura-tobe-datos.js figura como unidad nueva sin equipo subordinado inicial («supervisa_a: []»); validar en el despliegue si inicia como contribución individual de alcance regional o si incorpora posteriormente analistas de datos de mercadeo.",
        "En el manual de procesos To-Be concentra el alcance regional de inteligencia de mercado (2.1), medición de retorno y salud de marca (16.8) y modelado analítico de mercadeo (15.4 y 15.5) en coordinación con Gobierno de IA."
      ]
    },
    "coordinador-planificacion-financiera": {
      "denominacion": "Coordinador(a) Corporativo(a) de Planificación y Control Financiero",
      "nombre_v6": "Coordinador(a) Corporativo(a) de Planificación y Control Financiero",
      "codigo": "3530",
      "escalon": "Coordinador(a) I",
      "apellido": "Corporativo",
      "familias": [
        "Administración y Finanzas"
      ],
      "unidad": "Dirección de Finanzas · Planificación y Control Financiero",
      "estado": "borrador",
      "situacion": "Sin ocupantes hoy",
      "reporta_a": "Director(a) Corporativo(a) de Administración y Finanzas",
      "supervisa_a": [],
      "objetivo": "Coordinar y ejecutar la planificación financiera consolidada, la formulación y el control presupuestario (CAPEX y OPEX), el análisis de márgenes y rentabilidad, y la consolidación de los indicadores de gestión de Grupo Kenex en todos los países, aplicando un método homogéneo para suministrar información oportuna y confiable a la Dirección de Finanzas, al Comité de Finanzas y Riesgos y a la Junta Directiva.",
      "responsabilidades": [
        {
          "proceso": "Planificación financiera y reporte de resultados a la dirección",
          "items": [
            "Consolidar semestral y anualmente la estimación de ingresos y gastos del grupo integrando el forecast comercial de Ventas y los planes de gasto de cada dirección y país bajo un método único.",
            "Elaborar las proyecciones financieras, el análisis mensual de resultados consolidados, la evaluación de rentabilidad y márgenes por marca, país y canal, y la cuantificación del efecto cambiario con moneda y tasa fechada.",
            "Preparar los análisis financieros de viabilidad para proyectos de expansión, aperturas de tienda, decisiones de precios o nuevos negocios solicitados por la Dirección de Finanzas."
          ]
        },
        {
          "proceso": "Gestión presupuestaria y control del gasto",
          "items": [
            "Coordinar el ciclo anual y semestral de formulación presupuestaria con todas las gerencias y países, verificando la correcta clasificación analítica por centro de costo, rubro, gasto operativo (OPEX) e inversión de capital (CAPEX).",
            "Ejecutar el seguimiento mensual de lo ejecutado frente a lo presupuestado y a las órdenes internas, emitiendo reportes oportunos de desviaciones y alertando sobre sobreejecuciones a los dueños de presupuesto y a la Dirección de Finanzas.",
            "Conciliar con Mercadeo y E-commerce la consolidación única de la inversión publicitaria de marca y de desempeño para evitar duplicidades y asegurar trazabilidad presupuestaria."
          ]
        },
        {
          "proceso": "Gestión del flujo de caja y ejecución de pagos",
          "items": [
            "Integrar la proyección de flujo de caja consolidado del grupo a partir de los reportes de tesorería de los países, compromisos de compra a fábrica, obligaciones fiscales, nómina y servicio de deuda.",
            "Revisar la coherencia entre la programación de pagos relevantes, el presupuesto aprobado y la matriz de autorización, alertando tensiones de liquidez o descalces cambiarios a la Dirección de Finanzas."
          ]
        },
        {
          "proceso": "Reportería contable a la dirección y a terceros",
          "items": [
            "Revisar los paquetes de cierre contable remitidos por las gerencias país de Administración y Finanzas para elaborar el análisis de variaciones y el memorando ejecutivo previo al Comité de Finanzas y Riesgos.",
            "Preparar análisis de rentabilidad por tienda y por canal mediante centros de costo, así como paquetes de información financiera y proyecciones requeridas por entidades bancarias para líneas de crédito o financiamiento."
          ]
        },
        {
          "proceso": "Despliegue de objetivos e indicadores de gestión del grupo",
          "items": [
            "Consolidar el cuadro corporativo de indicadores de gestión que traduce el plan estratégico a metas medibles por dirección y país, asegurando homogeneidad de fórmulas y fuentes.",
            "Actualizar mensualmente el seguimiento de avance de los indicadores estratégicos y financieros frente a presupuesto y forecast para las sesiones de la Presidencia y la Junta Directiva."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Mantener actualizadas las plantillas corporativas de presupuesto, modelos financieros y diccionarios de centros de costo, orientando a las gerencias país y dueños de presupuesto en su correcta aplicación.",
            "Articular con Tecnología y Gobierno de IA la automatización de extracciones desde Odoo y la integridad de los datos financieros maestros que alimentan los tableros ejecutivos.",
            "Preparar la documentación financiera de soporte para el Comité de Finanzas y Riesgos y para las revisiones periódicas con asesores externos de finanzas y auditoría."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Finanzas, Economía, Contaduría Pública, Administración o Ingeniería Industrial (deseable especialización en Finanzas Corporativas o Control de Gestión).",
        "experiencia": "De 5 a 7 años en planificación financiera (FP&A), formulación y control presupuestario (CAPEX y OPEX), análisis de rentabilidad y consolidación de información financiera en empresas comerciales, de retail o grupos multipaís.",
        "habilidades": [
          "Planificación financiera (FP&A), modelado de estados financieros proyectados y análisis de escenarios",
          "Formulación y control presupuestario (OPEX/CAPEX), contabilidad de costos y rentabilidad por centro de costo y canal",
          "Análisis de flujo de caja consolidado, efecto cambiario multimoneda e indicadores financieros y de gestión",
          "Normas Internacionales de Información Financiera (NIIF) aplicadas a lectura y consolidación multipaís",
          "Excel avanzado y modelado financiero automatizado",
          "Tableros de gestión (Power BI): intermedio a avanzado",
          "Odoo (ERP) y Lark: intermedio",
          "Herramientas de IA aplicadas a análisis financiero y automatización de reportes: intermedio",
          "Inglés: intermedio"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Administración presupuestaria",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa de Administración y Finanzas",
          "Gerencias país de Administración y Finanzas y Gerencia de Tesorería",
          "Comité de Finanzas y Riesgos (soporte técnico y reportería)",
          "Direcciones Corporativas y líderes de área dueños de presupuesto (Comercial, Compras, Cadena de Suministro, Innovación, Diseño y Marca, Desarrollo Corporativo)",
          "Gerencia Corporativa de Gobierno de IA, Gerencia de Tecnología y Sistemas y PMO"
        ],
        "externas": [
          "Asesores externos de finanzas y auditoría (entrega y conciliación de soportes)",
          "Entidades bancarias e instituciones financieras (preparación de paquetes de información y proyecciones bajo directriz de la Dirección)",
          "Socios u operadores tercerizados de otros países (recepción y estandarización de reportes financieros)"
        ]
      },
      "marco_normativo": [
        "Normas Internacionales de Información Financiera (NIIF) y políticas contables corporativas de Grupo Kenex",
        "Políticas internas de planificación presupuestaria, matriz de aprobación de gastos e inversiones, control cambiario y confidencialidad financiera",
        "Normativa tributaria, mercantil y financiera básica aplicable a la consolidación de entidades en los países donde opera el grupo"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, cableado y equipos eléctricos en oficina, caídas al mismo nivel.",
        "Psicosociales": "Alta carga mental y exigencia de precisión en cierres mensuales, ciclos de presupuesto semestrales y preparación de reportes para Junta Directiva y banca; trabajo continuo frente a pantalla.",
        "Disergonómicos": "Posturas sedentarias prolongadas, uso intensivo de teclado, ratón y hojas de cálculo en pantalla, fatiga visual."
      },
      "notas": [
        "Posición nueva sin ocupantes hoy (código 3530), incorporada al catálogo para cubrir la Coordinación Corporativa de Planificación y Control Financiero definida en estructura-tobe-datos.js bajo la Dirección de Finanzas.",
        "En el manual de procesos To-Be concentra las responsabilidades asignadas a «Planificador Financiero» en los procesos 1.2, 12.9, 13.2, 13.8 y 13.9.",
        "Inicia como contribución individual corporativa («supervisa_a: []»), conforme a estructura-tobe-datos.js, pudiendo incorporar analistas especializados a medida que crezca el volumen de entidades y países."
      ]
    },
    "coordinador-formacion": {
      "denominacion": "Coordinador(a) Corporativo(a) de Formación",
      "nombre_v6": "Coordinador(a) Corporativo(a) de Formación",
      "codigo": "3531",
      "escalon": "Coordinador(a) I",
      "apellido": "Corporativo",
      "familias": [
        "Talento Humano"
      ],
      "unidad": "Dirección de Desarrollo Corporativo · Formación · Universidad Corporativa",
      "estado": "borrador",
      "situacion": "Con ocupantes",
      "reporta_a": "Director(a) Corporativo(a) de Desarrollo Corporativo",
      "supervisa_a": [],
      "objetivo": "Coordinar el diseño, despliegue y evaluación de la estrategia corporativa de formación, la Universidad Corporativa, la certificación en competencias digitales e inteligencia artificial y la habilitación de procesos en Grupo Kenex para todos los países, asegurando el cierre de brechas de competencias, la transmisión de la cultura organizacional y la adopción sostenida de los estándares de trabajo.",
      "responsabilidades": [
        {
          "proceso": "Formación y desarrollo",
          "items": [
            "Ejecutar el diagnóstico anual de necesidades de formación por área, país y rol junto con las direcciones y gerencias de Recursos Humanos, construyendo el plan anual de la Universidad Corporativa y su propuesta de presupuesto.",
            "Diseñar contenidos internos y mallas de aprendizaje —o seleccionar y coordinar proveedores externos cuando la especialidad lo requiera— garantizando calidad pedagógica y pertinencia operativa.",
            "Administrar el calendario corporativo de actividades de formación, el registro consolidado de asistencia y la evaluación de aprovechamiento e impacto en el puesto de trabajo."
          ]
        },
        {
          "proceso": "Inducción e incorporación del colaborador",
          "items": [
            "Diseñar y mantener actualizados los módulos corporativos de inducción sobre historia, cultura, valores, marcas y estándares transversales de Grupo Kenex para su aplicación homogénea en todos los países.",
            "Articular con las coordinaciones país de Recursos Humanos y con Servicio Técnico el despliegue de la inducción general y la formación de producto para roles de cara al cliente, verificando su cumplimiento oportuno."
          ]
        },
        {
          "proceso": "Gestión del desempeño",
          "items": [
            "Analizar los resultados consolidados de las evaluaciones de desempeño de los países para identificar brechas recurrentes de competencias técnicas, digitales y de liderazgo.",
            "Traducir las brechas detectadas y los acuerdos de desarrollo individual en rutas de aprendizaje dentro de la Universidad Corporativa, dando seguimiento a su cumplimiento durante el ciclo."
          ]
        },
        {
          "proceso": "Formación y certificación en competencias digitales y de inteligencia artificial",
          "items": [
            "Coordinar el despliegue por cohortes del programa corporativo de formación y certificación en competencias digitales e inteligencia artificial, desde el grupo piloto de primera línea hasta la cobertura masiva escalonada.",
            "Monitorear semanalmente la tasa de avance, la adopción real frente a la inscripción y los niveles de certificación, ejecutando acciones de acompañamiento a los participantes rezagados.",
            "Articular con Gobierno de IA, Tecnología y la PMO la actualización de contenidos para asegurar que el aprendizaje se enfoque en herramientas autorizadas y casos de uso aprobados por el grupo."
          ]
        },
        {
          "proceso": "Gestión del cambio y habilitación del estándar en la operación",
          "items": [
            "Diseñar y ejecutar los planes de habilitación y capacitación asociados a la puesta en uso de los manuales de proceso y nuevos modelos operativos en coordinación con la PMO y cada dueño de proceso.",
            "Incorporar los procesos formalizados al programa de inducción de nuevos ingresos, acompañar a los equipos durante los primeros ciclos de adopción y atender resistencias o necesidades de refuerzo formativo.",
            "Confirmar junto con los gerentes de área la adopción efectiva de los estándares habilitados y reportar el avance a la Dirección de Desarrollo Corporativo."
          ]
        },
        {
          "proceso": null,
          "titulo": "Otras responsabilidades del cargo",
          "items": [
            "Integrar como miembro principal el Comité de Cultura Organizacional, haciendo de la formación y la Universidad Corporativa el vehículo sistemático de la cultura y los valores del grupo.",
            "Administrar la plataforma de aprendizaje, el catálogo de cursos y el repositorio de materiales formativos corporativos asegurando su vigencia y accesibilidad multipaís.",
            "Presentar periódicamente a la Dirección de Desarrollo Corporativo los indicadores de cobertura, horas de formación, certificación, satisfacción y ejecución del presupuesto de aprendizaje."
          ]
        }
      ],
      "tecnicas": {
        "formacion": "Título universitario en Psicología Organizacional, Educación, Relaciones Industriales, Administración o carrera afín (deseable especialización en Gestión del Talento, Diseño Instruccional o Aprendizaje Corporativo).",
        "experiencia": "De 5 a 7 años en gestión de formación y desarrollo, diseño instruccional, universidades corporativas, gestión del cambio o capacitación comercial y operativa en empresas de retail, consumo o grupos multipaís.",
        "habilidades": [
          "Diseño instruccional, andragogía, arquitectura de escuelas de formación y gestión de universidades corporativas",
          "Diagnóstico de brechas de competencias, evaluación de eficacia del aprendizaje e indicadores de formación",
          "Gestión del cambio organizacional, facilitación de talleres presenciales y virtuales y comunicación pedagógica",
          "Administración de plataformas de aprendizaje (LMS) y recursos educativos digitales",
          "Excel, Lark y herramientas de presentación y diseño de contenidos formativos: intermedio a avanzado",
          "Odoo (ERP): básico (consulta) y Tableros de gestión (Power BI): intermedio (lectura e interpretación)",
          "Herramientas de IA aplicadas a creación de contenidos instruccionales, evaluaciones y aprendizaje corporativo: intermedio a avanzado",
          "Inglés: intermedio (deseable)"
        ]
      },
      "especificas": {
        "Dinero y bienes": "Ninguna",
        "Equipos": "Simple (equipos asignados al cargo o de apoyo)",
        "Gestión de procesos": "De supervisión y coordinación",
        "Personas": "Ninguna",
        "Atención a clientes": "Esmero con el cliente",
        "Información confidencial": "Sí",
        "Resguardo de documentos": "Sí"
      },
      "relaciones": {
        "internas": [
          "Dirección Corporativa de Desarrollo Corporativo",
          "Comité de Cultura Organizacional (miembro principal) y Comité de Calidad y Mejora Continua (apoyo en habilitación)",
          "Gerencias y Coordinaciones país de Recursos Humanos",
          "Gerencias Corporativas de Gobierno de IA, Tecnología y Sistemas y PMO",
          "Direcciones de negocio, gerencias de canal y dueños de proceso (detección de necesidades, formación de producto y gestión del cambio)",
          "Coordinación de Relaciones Corporativas (difusión interna de programas)"
        ],
        "externas": [
          "Instituciones académicas, plataformas de aprendizaje en línea y proveedores especializados de formación",
          "Facilitadores, consultores y expertos técnicos externos contratados para programas específicos"
        ]
      },
      "marco_normativo": [
        "Políticas corporativas de formación, desarrollo de talento, cultura organizacional y uso responsable de inteligencia artificial de Grupo Kenex",
        "Legislación laboral y normativa de capacitación obligatoria o seguridad ocupacional vigente en los países donde opera el grupo",
        "Normas de propiedad intelectual sobre contenidos formativos y protección de datos personales de colaboradores"
      ],
      "riesgos_laborales": {
        "Físicos": "Iluminación y temperatura inadecuadas, uso de equipos audiovisuales y eléctricos en aulas u oficina, caídas al mismo nivel y desplazamientos ocasionales entre sedes o países.",
        "Psicosociales": "Carga mental por coordinación simultánea de cohortes multipaís, atención a resistencias al cambio y exigencia vocal y comunicacional durante jornadas continuas de facilitación.",
        "Disergonómicos": "Posturas sedentarias prolongadas frente a pantalla en diseño de contenidos, fatiga visual y posturas de pie prolongadas durante sesiones presenciales de capacitación."
      },
      "notas": [
        "Posición incorporada al catálogo (código 3531) para cubrir la Coordinación Corporativa de Formación · Universidad Corporativa definida en estructura-tobe-datos.js bajo la Dirección de Desarrollo Corporativo.",
        "En el manual de procesos To-Be concentra las responsabilidades asignadas a «Gerente de Recursos Humanos (Formación y Desarrollo)» en los procesos 5.3, 17.2, 17.8 y 20.6, además de articular los planes de cierre de brechas derivados de 17.7.",
        "Opera como coordinación corporativa sin equipo directo propio («supervisa_a: []»), apoyándose en las gerencias y coordinaciones país de Recursos Humanos para la logística local de las actividades de la Universidad Corporativa."
      ]
    }
  }
};
