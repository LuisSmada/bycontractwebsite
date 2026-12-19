import type { Dictionary } from "./fr";

const es: Dictionary = {
  meta: {
    title:
      "Software de gestión de contratos para pymes y autónomos | BYCONTRACT",
    description:
      "BYCONTRACT es un software de gestión de contratos para autónomos, startups y pymes: crea, firma y sigue tus contratos y anticípate a cada vencimiento. 30 días gratis, sin tarjeta de crédito.",
    ogTitle: "BYCONTRACT | Tus contratos, por fin bajo control",
    ogDescription:
      "Crea, firma y sigue tus contratos y anticípate a los vencimientos. 30 días gratis, sin tarjeta de crédito.",
    twitterDescription:
      "De la creación al vencimiento, mantén el control de todos tus contratos. 30 días gratis.",
    keywords: [
      "software de gestión de contratos",
      "gestión contractual",
      "gestión de vencimientos de contratos",
      "contratos para autónomos",
      "contratos para pymes",
      "firma de contratos online",
      "plantillas de contratos",
      "alternativa sencilla a un CLM",
    ],
    manifestDescription:
      "Software de gestión de contratos para autónomos, startups y pymes.",
  },
  jsonld: {
    subCategory: "Software de gestión de contratos",
    audienceType: "Autónomos, freelances, startups y pymes",
    offerDescription:
      "Prueba gratuita de 30 días sin tarjeta de crédito, después {price} al mes por organización, antes de impuestos.",
    featureList: [
      "Editor de contratos integrado",
      "Biblioteca de plantillas",
      "Directorio de partes (empresas y personas)",
      "Firma sencilla sin cuenta para el destinatario",
      "Seguimiento del estado de los contratos",
      "Vencimientos: expiración, renovación, preaviso",
      "Panel orientado a la acción",
    ],
  },
  images: {
    dashboard: "/images/dashboardImage.es.webp",
    contracts: "/images/contractPageImage.es.webp",
    editor: "/images/editContractImage.es.webp",
    deadlines: "/images/echeancesImage.es.webp",
  },
  nav: {
    ariaLabel: "Navegación principal",
    logoLabel: "BYCONTRACT, volver arriba",
    links: {
      how: "Cómo funciona",
      features: "Funciones",
      pricing: "Precios",
      faq: "FAQ",
    },
    login: "Iniciar sesión",
    cta: "Probar gratis",
    demo: "Solicitar una demo",
    openMenu: "Abrir el menú",
    closeMenu: "Cerrar el menú",
    menuLabel: "Menú",
    mobileNote: "30 días gratis, sin tarjeta de crédito.",
    languageLabel: "Idioma",
  },
  trial: {
    label: "Prueba gratis durante 30 días",
    note: "No se requiere tarjeta de crédito.",
  },
  hero: {
    badge: "Software de gestión de contratos · 30 días gratis",
    titleStart: "Tus contratos, por fin",
    titleEmphasis: "bajo control.",
    subtitle:
      "BYCONTRACT reúne la creación, la firma, el seguimiento y los vencimientos de tus contratos en un espacio sencillo, pensado para autónomos y empresas que no necesitan un CLM complejo.",
    secondaryCta: "Ver cómo funciona",
    dashboardAlt: "Panel de BYCONTRACT",
    statusLabel: "Estado",
    statusValue: "Firmado por el cliente",
    deadlineLabel: "Vencimiento",
    deadlineValue: "Preaviso en 8 días",
  },
  trust: {
    ariaLabel: "Puntos clave",
    items: [
      "Sin tarjeta de crédito",
      "Tu cliente firma sin crear una cuenta",
      "Alertas de vencimiento",
      "Alojamiento europeo",
    ],
  },
  story: {
    eyebrow: "El problema",
    title: "Tus contratos están por todas partes. Tu visibilidad, en ninguna.",
    tools: ["Word", "PDF", "Correos", "Drive", "Excel", "Calendario"],
    questions: [
      "Un contrato existe en algún sitio… ¿pero dónde?",
      "¿Es esta realmente la última versión?",
      "¿El cliente ya ha firmado?",
      "¿Aún estamos a tiempo de rescindirlo?",
    ],
    answerEyebrow: "La respuesta",
    answerLead: "BYCONTRACT los reúne en",
    answerEmphasis: "un único flujo de trabajo.",
    answerSub:
      "Un contrato, sus partes, su estado y sus fechas: todo en el mismo lugar.",
    howEyebrow: "Cómo funciona",
    howTitle: "Crear, firmar, seguir, anticipar.",
    howSubtitle:
      "Un contrato no es un archivo. Es un compromiso que vive, cambia de estado y llega a su vencimiento.",
    stepLabel: "Paso",
    steps: [
      {
        title: "Crear",
        text: "Parte de un documento en blanco o de una plantilla, redacta en el editor y añade las partes.",
      },
      {
        title: "Firmar",
        text: "Envía el contrato: el documento queda bloqueado y tu cliente lo consulta y lo firma sin crear una cuenta.",
      },
      {
        title: "Seguir",
        text: "Estado, partes, versión, fechas: cada contrato conserva su historial en un único lugar.",
      },
      {
        title: "Anticipar",
        text: "Expiraciones, renovaciones, preavisos: te avisamos antes de que sea demasiado tarde.",
      },
    ],
    signatureNote:
      "Firma sencilla integrada: consentimiento, firma manuscrita, sello de tiempo, documento bloqueado. Está prevista la integración de un proveedor especializado de firma electrónica.",
  },
  showcase: {
    rows: [
      {
        eyebrow: "Tu panel",
        title: "Abre BYCONTRACT. Sabrás qué hacer.",
        text: "Sin gráficos que interpretar. Un único bloque, Pendiente, te muestra lo que merece tu atención hoy.",
        points: [
          "Los preavisos y expiraciones más próximos, primero",
          "Las firmas pendientes, con el botón adecuado para reclamar",
          "Los borradores por terminar",
        ],
      },
      {
        eyebrow: "Tus contratos",
        title: "Cada contrato, su estado, su próxima fecha.",
        text: "Encuentra todos tus contratos en una única tabla. Filtra por estado y ve de un vistazo qué está firmado, activo o pendiente.",
        points: [
          "Del borrador al archivo, un estado claro en cada etapa",
          "La versión correcta, siempre en el mismo lugar",
          "Descarga el documento cuando lo necesites",
        ],
      },
      {
        eyebrow: "Creación y plantillas",
        title: "No vuelvas a empezar de cero con cada contrato.",
        text: "Deja de partir del último archivo de Word que encontraste en una carpeta. Redacta en el editor integrado, desde un documento en blanco o una de tus plantillas.",
        points: [
          "Una biblioteca de plantillas: NDA, servicios, RR. HH., adenda, proveedor",
          "Un contrato creado desde una plantilla pasa a ser independiente: la plantilla permanece intacta",
          "Partes, estado y fechas visibles junto al documento",
        ],
      },
      {
        eyebrow: "Partes",
        title: "Toda la historia de una relación, en un mismo lugar.",
        text: "Encuentra al instante todos los contratos vinculados a un cliente, proveedor o colaborador. Una parte puede ser una empresa o una persona.",
        points: [
          "Datos de contacto, contactos e información legal",
          "Todos los contratos asociados a la parte",
          "Los próximos vencimientos de esa relación",
        ],
      },
    ],
    contractsAlt: "Lista de contratos en BYCONTRACT",
    editorAlt: "Editor de contratos de BYCONTRACT",
  },
  inbox: {
    ariaLabel:
      "Vista previa del bloque Pendiente: preaviso de ACME en 8 días, NDA de Vercel pendiente de firma, contrato de proveedor por renovar, borrador de Martin por terminar",
    kpis: [
      { value: "12", label: "Contratos activos" },
      { value: "3", label: "Pendientes de firma" },
      { value: "2", label: "Vencimientos en 30 días" },
      { value: "4", label: "Borradores" },
    ],
    title: "Pendiente",
    count: "4 acciones",
    tasks: [
      {
        title: "Preaviso ACME",
        detail: "En 8 días",
        badge: "Urgente",
        action: "Ver",
      },
      {
        title: "NDA Vercel",
        detail: "Firma pendiente desde hace 4 días",
        badge: "Pendiente",
        action: "Reclamar",
      },
      {
        title: "Contrato de proveedor",
        detail: "Expira en 23 días",
        badge: "A vigilar",
        action: "Gestionar",
      },
      {
        title: "Contrato Martín",
        detail: "Borrador desde hace 10 días",
        badge: "Borrador",
        action: "Continuar",
      },
    ],
  },
  party: {
    ariaLabel:
      "Ejemplo de ficha de parte: ACME SAS, empresa, con sus contratos y vencimientos",
    name: "ACME SAS",
    meta: "Empresa · Cliente",
    contractsLabel: "Contratos asociados",
    contracts: [
      { name: "Contrato de servicios", status: "Activo" },
      { name: "Adenda n.º 1", status: "Firmado" },
      { name: "NDA", status: "Pendiente" },
    ],
    deadlinesLabel: "Vencimientos vinculados",
    deadline: "Preaviso de rescisión",
    deadlineBadge: "En 8 días",
    note: "Una parte también puede ser una persona: Juan Pérez, un autónomo, un empleado.",
  },
  deadlines: {
    eyebrow: "Vencimientos",
    title:
      "El mejor momento para descubrir un vencimiento no es al día siguiente.",
    subtitle:
      "Tus contratos llegan a su fecha de vencimiento. BYCONTRACT te avisa antes de que sea demasiado tarde, no después.",
    types: [
      { title: "Expiración", text: "Sabe cuándo termina un contrato." },
      {
        title: "Renovación",
        text: "No sufras más una prórroga que no querías.",
      },
      {
        title: "Preaviso",
        text: "Conserva la posibilidad de rescindir a tiempo.",
      },
      {
        title: "Vencimiento personalizado",
        text: "Añade tus propias fechas importantes.",
      },
    ],
    alt: "Calendario de vencimientos de BYCONTRACT",
  },
  audience: {
    eyebrow: "¿Para quién?",
    title: "Gestión contractual pensada para quienes no se dedican a ello.",
    items: [
      {
        title: "Autónomos y freelances",
        scenario:
          "Crea el cliente, redacta un contrato de servicios, envíalo, haz que lo firmen y sigue su vencimiento. Sin Word ni bandeja de entrada.",
      },
      {
        title: "Pymes",
        scenario:
          "Contratos con clientes y proveedores, NDA, suscripciones: un espacio común, incluso sin un jurista en el equipo.",
      },
      {
        title: "Startups",
        scenario:
          "NDA, colaboradores, alianzas, contrataciones: una solución moderna, sin un proyecto de CLM.",
      },
      {
        title: "RR. HH. y administración",
        scenario:
          "Contratos de trabajo, adendas, acuerdos de confidencialidad y fechas clave en un mismo lugar.",
      },
    ],
    compareTitle: "La gestión contractual sin el proyecto de CLM.",
    compareSubtitle:
      "No hemos añadido funciones. Hemos eliminado la complejidad innecesaria.",
    columns: [
      {
        name: "Herramientas dispersas",
        sub: "Word + Drive + correos + calendario",
        rows: [
          "Nada une contrato, parte y fecha",
          "El estado de la firma hay que pedirlo por correo",
          "Vencimientos que recordar uno mismo",
        ],
      },
      {
        name: "CLM empresarial",
        sub: "Potente, pero complejo",
        rows: [
          "Implantación larga",
          "A menudo requiere formación",
          "Pensado para equipos jurídicos",
        ],
      },
      {
        name: "BYCONTRACT",
        sub: "Lo esencial, desde el primer día",
        rows: [
          "Un único flujo, de la creación al vencimiento",
          "Se aprende a usar sin formación",
          "Pensado para autónomos y pymes",
        ],
      },
    ],
  },
  pricing: {
    demo: "Solicitar una demo",
    eyebrow: "Precios",
    title: "Un único precio. Treinta días para probarlo.",
    subtitle:
      "Crea tu cuenta y empieza con tus contratos reales, sin tarjeta de crédito.",
    banner: "30 días gratis, sin tarjeta de crédito",
    perOrg: "Por organización",
    taxVat: "+ IVA",
    taxOther: "antes de impuestos",
    billing: "al mes, o {yearly} {tax} al año",
    founder: "Precio fundador para los primeros usuarios.",
    noCard: "No se requiere tarjeta de crédito.",
    readOnly:
      "Tras la prueba, tus datos siguen accesibles en modo solo lectura.",
    included: [
      "Hasta 5 usuarios",
      "Contratos ilimitados",
      "Editor y biblioteca de plantillas",
      "Directorio de partes",
      "Vencimientos y recordatorios",
      "Panel orientado a la acción",
      "Firma sencilla integrada",
    ],
    securityTitle: "Tus contratos son datos sensibles",
    security: [
      "Datos cifrados",
      "Alojamiento europeo",
      "Autenticación segura",
      "Control de acceso",
      "Copias de seguridad",
      "Cumplimiento del RGPD",
    ],
  },
  faq: {
    title: "Preguntas frecuentes",
    items: [
      {
        question: "¿Qué es BYCONTRACT?",
        answer:
          "BYCONTRACT es un software de gestión de contratos en línea. Reúne la creación, las partes, la firma, el seguimiento de estados y los vencimientos de tus contratos en un único espacio, sin la complejidad de un CLM tradicional.",
      },
      {
        question: "¿A quién va dirigido BYCONTRACT?",
        answer:
          "A autónomos, freelances, startups, pymes y equipos administrativos o de RR. HH. que no necesitan un CLM complejo.",
      },
      {
        question: "¿Puedo usar mis propias plantillas?",
        answer:
          "Sí. Puedes crear tus plantillas en la biblioteca y reutilizarlas, o partir de un documento en blanco.",
      },
      {
        question: "¿Puedo crear un contrato a partir de una plantilla?",
        answer:
          "Sí. El contrato creado es independiente de la plantilla: modificarlo nunca cambia la plantilla original.",
      },
      {
        question: "¿Puedo gestionar contratos con particulares?",
        answer:
          "Sí. En el directorio, una parte puede ser una empresa o una persona física.",
      },
      {
        question: "¿El destinatario necesita una cuenta de BYCONTRACT?",
        answer:
          "No. Tu cliente o socio puede consultar y firmar el contrato sin crear una cuenta.",
      },
      {
        question: "¿Puedo seguir los vencimientos de mis contratos?",
        answer:
          "Sí. Expiraciones, renovaciones, preavisos y vencimientos personalizados se agrupan y se ordenan por urgencia.",
      },
      {
        question: "¿Puedo descargar mis contratos?",
        answer: "Sí. Puedes descargar el documento de tus contratos.",
      },
      {
        question: "¿BYCONTRACT sustituye a un abogado?",
        answer:
          "No. BYCONTRACT ayuda a crear, organizar y seguir tus contratos, pero no sustituye el asesoramiento de un profesional del derecho.",
      },
      {
        question: "¿Qué ocurre después de los 30 días gratuitos?",
        answer:
          "La prueba dura 30 días, sin tarjeta de crédito. Al terminar, te suscribes para seguir creando y modificando contratos. Sin suscripción, tu cuenta pasa a solo lectura.",
      },
      {
        question: "¿Mis datos siguen accesibles después de la prueba?",
        answer:
          "Sí. Tras la prueba, tus datos siguen accesibles en modo solo lectura: puedes consultarlos, pero no crear ni modificar nada hasta que te suscribas.",
      },
    ],
    roadmapTitle: "Lo que está disponible hoy y lo que viene",
    availableLabel: "Disponible",
    available: [
      "Gestión de contratos y estados",
      "Editor de contratos",
      "Biblioteca de plantillas",
      "Directorio de partes",
      "Vencimientos y recordatorios",
      "Panel orientado a la acción",
      "Firma sencilla integrada",
    ],
    upcomingLabel: "Próximamente",
    upcoming: [
      "Flujos de trabajo avanzados",
      "Automatizaciones",
      "Integraciones (CRM, Google Workspace, Microsoft 365)",
      "Firma electrónica con un proveedor especializado",
      "Análisis inteligente de contratos",
    ],
  },
  cta: {
    title: "Tus contratos ya no deberían depender de tu memoria.",
    subtitle:
      "Empieza a gestionarlos en un espacio diseñado para decirte qué importa y cuándo importa.",
    primary: "Empezar mis 30 días gratis",
    demo: "Solicitar una demo",
    note: "Sin tarjeta de crédito.",
  },
  demo: {
    title: "Ver BYCONTRACT en acción",
    subtitle:
      "Rellena estos datos para hablar con un agente y descubrir cómo simplificar tus contratos.",
    nameLabel: "Nombre completo",
    namePlaceholder: "Juan Pérez",
    emailLabel: "Correo profesional",
    emailPlaceholder: "juan@empresa.com",
    phoneLabel: "Número de teléfono",
    phonePlaceholder: "612 34 56 78",
    error: "Se ha producido un error al enviar. Inténtalo de nuevo.",
    errorInvalid:
      "Algunos datos parecen no ser válidos. Revisa tu nombre, correo y teléfono.",
    errorRateLimit:
      "Demasiadas solicitudes. Inténtalo de nuevo en unos minutos.",
    submit: "Enviar solicitud",
    privacy: "Tus datos están seguros y nunca se compartirán.",
    close: "Cerrar",
    successTitle: "¡Solicitud confirmada!",
    successBefore: "Gracias, ",
    successAfter:
      ". Un experto de BYCONTRACT se pondrá en contacto contigo en breve para planificar tu demostración.",
  },
  footer: {
    tagline:
      "El software de gestión de contratos para autónomos, startups y pymes: crea, firma, sigue y anticipa tus vencimientos, sin la complejidad de un CLM.",
    trial: "30 días gratis. Sin tarjeta de crédito.",
    columns: [
      {
        title: "Producto",
        links: [
          "Cómo funciona",
          "Panel y contratos",
          "Vencimientos y recordatorios",
          "Firma de contratos",
        ],
      },
      {
        title: "¿Para quién?",
        links: [
          "Autónomos y freelances",
          "Pymes",
          "Startups",
          "RR. HH. y administración",
        ],
      },
      {
        title: "Empezar",
        links: [
          "Precios",
          "Preguntas frecuentes",
          "Prueba gratis 30 días",
          "Iniciar sesión",
        ],
      },
    ],
    copyright:
      "© 2026 BYCONTRACT, software de gestión de contratos. Una solución editada por Groupe BEYOND.",
    disclaimer:
      "BYCONTRACT organiza y sigue tus contratos; no sustituye el asesoramiento de un abogado.",
    legalLinks: { notice: "Aviso legal", privacy: "Privacidad" },
  },
  legal: {
    backHome: "Volver al sitio",
    updatedLabel: "Última actualización",
    updated: "diciembre de 2026",
    contactViaForm: "a través del formulario « Solicitar una demo » del sitio",
    contactViaEmail: "en {email}",
    notice: {
      metaTitle: "Aviso legal",
      metaDescription:
        "Aviso legal del sitio BYCONTRACT: editor, director de la publicación, proveedor de alojamiento y propiedad intelectual.",
      title: "Aviso legal",
      sections: [
        {
          title: "Editor del sitio",
          paragraphs: [
            "El sitio {siteUrl} presenta el software BYCONTRACT. Lo edita Groupe BEYOND, con sede en {city}, Francia.",
            "Forma jurídica, capital social y número de registro: la actividad se encuentra en proceso de estructuración jurídica. Esta información se publicará en cuanto se asigne.",
          ],
        },
        {
          title: "Director de la publicación",
          paragraphs: ["{publisher}."],
        },
        {
          title: "Proveedor de alojamiento",
          paragraphs: [
            "El sitio está alojado por {host}, {hostAddress}.",
            "Sitio web del proveedor: {hostUrl}.",
          ],
        },
        {
          title: "Contacto",
          paragraphs: ["Para cualquier consulta, escríbenos {contact}."],
        },
        {
          title: "Propiedad intelectual",
          paragraphs: [
            "La marca BYCONTRACT, su logotipo, los textos, las imágenes y las maquetas de interfaz de este sitio están protegidos. Queda prohibida cualquier reproducción o reutilización, total o parcial, sin autorización previa por escrito.",
          ],
        },
        {
          title: "Responsabilidad",
          paragraphs: [
            "La información de este sitio se ofrece a título orientativo y puede cambiar. BYCONTRACT organiza y sigue tus contratos; no sustituye el asesoramiento de un abogado.",
            "Los enlaces a sitios de terceros se ofrecen por comodidad. Groupe BEYOND no se responsabiliza de su contenido.",
          ],
        },
        {
          title: "Legislación aplicable",
          paragraphs: [
            "Este sitio se rige por la legislación francesa. En caso de litigio, serán competentes los tribunales franceses, sin perjuicio de las normas imperativas de protección de los consumidores.",
          ],
        },
      ],
    },
    privacy: {
      metaTitle: "Política de privacidad",
      metaDescription:
        "Cómo trata BYCONTRACT los datos personales recogidos en su sitio web: solicitud de demostración, medición de audiencia, cookies y tus derechos.",
      title: "Política de privacidad",
      sections: [
        {
          title: "Ámbito de aplicación",
          paragraphs: [
            "Esta política se aplica al sitio web {siteUrl}. Los datos tratados en la aplicación BYCONTRACT una vez creada tu cuenta se rigen por las condiciones y la política de privacidad propias de la aplicación.",
          ],
        },
        {
          title: "Responsable del tratamiento",
          paragraphs: [
            "Groupe BEYOND, {city}, Francia. Director de la publicación: {publisher}. Contacto: {contact}.",
          ],
        },
        {
          title: "Datos recogidos y finalidades",
          paragraphs: [
            "Solicitud de demostración: el nombre, el correo electrónico y el teléfono que introduces en el formulario. Se utilizan únicamente para contactarte y organizar la demostración. Base jurídica: medidas precontractuales adoptadas a petición tuya.",
            "Medición de audiencia: páginas vistas, dispositivo, navegador y país aproximado, recogidos mediante Google Analytics para entender el uso del sitio y mejorarlo. Base jurídica: tu consentimiento cuando sea necesario.",
            "Idioma y moneda: el idioma del navegador, el país deducido de tu conexión y la zona horaria de tu navegador sirven para mostrar el sitio en el idioma adecuado y los precios en la moneda adecuada. Esta información no se conserva en nuestros servidores.",
          ],
        },
        {
          title: "Cookies y almacenamiento local",
          paragraphs: [
            "NEXT_LOCALE y NEXT_CURRENCY: recuerdan tu idioma y tu moneda durante un año. No se usan para el seguimiento.",
            "Cookies de Google Analytics: medición de audiencia, hasta 13 meses. Puedes rechazarlas o eliminarlas desde los ajustes de tu navegador.",
          ],
        },
        {
          title: "Destinatarios y encargados del tratamiento",
          paragraphs: [
            "Tus datos no se venden ni se ceden. Pueden ser tratados por nuestros proveedores técnicos: Hostinger (alojamiento del sitio), Resend (envío de los correos vinculados a tu solicitud de demostración) y Google (medición de audiencia).",
            "Algunos proveedores están establecidos fuera de la Unión Europea. Las transferencias se amparan entonces en garantías adecuadas, como las cláusulas contractuales tipo de la Comisión Europea.",
          ],
        },
        {
          title: "Plazo de conservación",
          paragraphs: [
            "Las solicitudes de demostración se conservan como máximo 3 años después del último intercambio contigo. Los datos de medición de audiencia se conservan como máximo 14 meses.",
          ],
        },
        {
          title: "Tus derechos",
          paragraphs: [
            "Tienes derecho de acceso, rectificación, supresión, oposición, limitación y portabilidad de tus datos. Para ejercerlos, escríbenos {contact}.",
            "Si consideras que no se respetan tus derechos, puedes presentar una reclamación ante la CNIL (cnil.fr), la autoridad francesa de protección de datos.",
          ],
        },
      ],
    },
  },
  lifecycle: {
    ariaLabel:
      "Ejemplo del ciclo de vida de un contrato: borrador, enviado, firmado, activo, por renovar, archivado",
    contractName: "Contrato de servicios",
    partyName: "ACME S.L.",
    hint: "Haz clic en una etapa",
    nextLabel: "A continuación:",
    steps: [
      {
        label: "Borrador",
        status: "Borrador",
        detail:
          "Redactado desde tu plantilla, con las partes y las fechas ya indicadas.",
        next: "Enviar a firma",
      },
      {
        label: "Enviado",
        status: "Pendiente",
        detail:
          "Enviado a ACME S.L. El destinatario no necesita cuenta para firmar.",
        next: "Esperar la firma, recordar con un clic",
      },
      {
        label: "Firmado",
        status: "Firmado",
        detail:
          "Firmado por ambas partes. El documento queda bloqueado y con sello de tiempo.",
        next: "El contrato pasa a estar activo en su fecha de inicio",
      },
      {
        label: "Activo",
        status: "Activo",
        detail:
          "En curso. Vencimiento, renovación y preaviso se vigilan por ti.",
        next: "Aviso antes de la fecha de preaviso",
      },
      {
        label: "Por renovar",
        status: "Vigilar",
        detail:
          "Preaviso de rescisión en 8 días: decides antes de que te impongan una renovación.",
        next: "Renovar, renegociar o rescindir",
      },
      {
        label: "Archivado",
        status: "Finalizado",
        detail:
          "Contrato finalizado. El historial, las versiones y el documento siguen disponibles.",
        next: "Nada que hacer, todo es fácil de encontrar",
      },
    ],
  },
};

export default es;
