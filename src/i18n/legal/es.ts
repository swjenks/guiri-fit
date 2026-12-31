import { legalPaths } from "./paths";
import { clientIntakePdfPath } from "./pdfTemplates";
import { buildIntakeFormFields } from "./intakeFormFields";
import type {
  ClientFormsIndexContent,
  LegalPageContent,
  PrintFormContent,
  PrintFormField,
} from "./types";

export const esLegal = {
  footer: {
    legalNotice: "Aviso Legal",
    privacy: "Política de Privacidad",
    clientForms: "Documentos de Cliente",
  },
  legalNotice: {
    metaTitle: "Aviso legal",
    metaDescription:
      "Aviso legal de GUIRIFIT: titular, condiciones de uso y responsabilidad del sitio web.",
    title: "Aviso legal",
    lastUpdated: "30 de diciembre de 2026",
    lawyerBanner: "",
    intro: [
      "Quién está detrás de esta web, cómo puedes usarla y cuál es nuestra responsabilidad. Lo hemos redactado en un lenguaje claro.",
    ],
    sections: [
      {
        id: "holder",
        title: "Datos identificativos",
        paragraphs: [
          "En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del prestador del sitio web {{website}} (en adelante, el «Sitio Web»).",
          "El prestador es una persona física que ejerce una actividad económica en régimen de trabajador autónomo en España. No actúa bajo la forma de sociedad mercantil (por ejemplo, sociedad limitada) ni consta inscrito en el Registro Mercantil.",
          "Nombre y apellidos del titular: Shawn William Jenkins",
          "Nombre comercial (signo distintivo de la actividad, sin personalidad jurídica propia): GUIRIFIT",
          "NIF/NIE: {{nie}}",
          "Domicilio a efectos de prestación del servicio / contacto: {{address}}",
          "Correo electrónico: {{email}}",
          "Teléfono / WhatsApp: {{phone}}",
          "Actividad: Entrenamiento personal y fitness funcional exclusivamente para personas adultas ({{minAge}} años o más).",
          "Seguro de responsabilidad civil profesional: {{insurance}}.",
        ],
      },
      {
        id: "object",
        title: "Objeto y aceptación",
        paragraphs: [
          "El Sitio Web tiene por finalidad dar a conocer los servicios de entrenamiento personal y grupal de GUIRIFIT, la información sobre horarios, tarifas orientativas y datos de contacto.",
          "El acceso al Sitio Web es gratuito y atribuye la condición de Usuario. Navegar por él implica que has leído este Aviso Legal y que te comprometes a respetarlo. El tratamiento de tus datos personales se rige por la Política de Privacidad, que debes aceptar de forma expresa cuando así se te solicite (por ejemplo, al enviar el formulario de contacto).",
        ],
      },
      {
        id: "use",
        title: "Condiciones de uso",
        paragraphs: [
          "El Usuario se compromete a utilizar el Sitio Web de forma diligente, conforme a la ley, a la buena fe y a este Aviso Legal. En particular, se compromete a no:",
        ],
        bullets: [
          "realizar actividades ilícitas o contrarias a la buena fe y al orden público;",
          "introducir o difundir virus o cualquier programa que pueda dañar o inutilizar el Sitio Web o los equipos de terceros;",
          "intentar acceder a áreas restringidas o vulnerar las medidas de seguridad del Sitio Web;",
          "suplantar la identidad de otras personas ni facilitar datos falsos o de terceros sin su autorización;",
          "utilizar el Sitio Web para enviar comunicaciones comerciales no solicitadas.",
        ],
      },
      {
        id: "health",
        title: "Contenido informativo y aviso sobre salud",
        paragraphs: [
          "La información publicada en el Sitio Web (descripción de servicios, preguntas frecuentes, textos sobre ejercicio y hábitos saludables) tiene carácter exclusivamente informativo y divulgativo. No constituye ni sustituye el consejo, el diagnóstico o el tratamiento de un profesional sanitario, y a través del Sitio Web no se presta asistencia médica, fisioterapéutica, psicológica ni nutricional.",
          "Los servicios de entrenamiento de GUIRIFIT están dirigidos únicamente a personas adultas ({{minAge}}+). Antes de empezar o cambiar una actividad física, especialmente si tienes una lesión, una enfermedad, estás embarazada o tomas medicación, consulta con un profesional sanitario. En caso de urgencia, llama al 112.",
        ],
      },
      {
        id: "ip",
        title: "Propiedad intelectual e industrial",
        paragraphs: [
          "Los textos, fotografías, vídeos, logotipos, diseño, código y demás contenidos del Sitio Web son titularidad de Shawn William Jenkins (GUIRIFIT) o de terceros que han autorizado su uso, y están protegidos por la normativa de propiedad intelectual e industrial. El nombre comercial GUIRIFIT, los logotipos y las denominaciones de las actividades son signos distintivos de su titular.",
          "Queda prohibida su reproducción, distribución, transformación o comunicación pública, total o parcial, sin autorización expresa y por escrito. Puedes ver el contenido y citarlo indicando la fuente y enlazando a este Sitio Web, siempre que no sea con fines que perjudiquen la imagen de GUIRIFIT.",
        ],
      },
      {
        id: "third-parties",
        title: "Enlaces y contenidos de terceros",
        paragraphs: [
          "El Sitio Web puede enlazar o incorporar contenidos de terceros (por ejemplo, WhatsApp, Instagram, Google Maps u otros servicios de mapas en línea). GUIRIFIT no controla esos servicios, no responde de sus contenidos ni de sus políticas, y las opiniones publicadas por las personas usuarias en ellos son de sus autores y no representan necesariamente la opinión del titular.",
          "Si deseas enlazar al Sitio Web, puedes hacerlo a su página principal sin sugerir una relación o aprobación por parte de GUIRIFIT que no exista, y sin incrustar sus páginas dentro de otras.",
        ],
      },
      {
        id: "liability",
        title: "Exclusión de responsabilidad",
        paragraphs: [
          "GUIRIFIT procura que la información del Sitio Web sea exacta y esté actualizada, pero no garantiza la ausencia de errores ni la disponibilidad continuada del Sitio Web. Los horarios, actividades y tarifas pueden cambiar: te recomendamos confirmarlos por teléfono / WhatsApp o correo antes de tomar una decisión.",
          "GUIRIFIT no responde de los daños derivados del uso del Sitio Web, de interrupciones del servicio, de virus informáticos ajenos a su control ni de decisiones adoptadas a partir de la información publicada, sin perjuicio de la responsabilidad que corresponda conforme a la ley.",
        ],
      },
      {
        id: "privacy-ref",
        title: "Protección de datos y cookies",
        paragraphs: [
          "Puedes consultar cómo tratamos tus datos personales en nuestra Política de Privacidad.",
          "El Sitio Web no utiliza cookies de analítica o publicidad. Solo pueden emplearse cookies técnicas estrictamente necesarias para su funcionamiento (por ejemplo, las asociadas al alojamiento o a fuentes externas como Google Fonts). Si en el futuro se utilizaran otras cookies, se informará y se solicitará el consentimiento cuando sea exigible.",
        ],
      },
      {
        id: "minors",
        title: "Mayores de edad",
        paragraphs: [
          "El Sitio Web y los servicios de entrenamiento de GUIRIFIT están dirigidos exclusivamente a personas mayores de {{minAge}} años. No recabamos datos personales sabiendo que proceden de menores de esa edad.",
        ],
      },
      {
        id: "consumers",
        title: "Consumidores y reclamaciones",
        paragraphs: [
          "Puedes dirigir cualquier queja, reclamación o sugerencia relacionada con el Sitio Web o con los servicios de GUIRIFIT a {{email}}. Atenderemos tu mensaje en un plazo razonable.",
        ],
      },
      {
        id: "changes",
        title: "Modificaciones",
        paragraphs: [
          "GUIRIFIT puede modificar este Aviso Legal para adaptarlo a cambios legislativos o a la evolución del Sitio Web. La versión vigente es la publicada en esta página, con la fecha de actualización indicada al inicio.",
        ],
      },
      {
        id: "law",
        title: "Legislación aplicable y jurisdicción",
        paragraphs: [
          "Este Aviso Legal se rige por la legislación española. Para cualquier controversia relacionada con el Sitio Web, las partes se someten a los juzgados y tribunales de la ciudad de Granada, salvo que la normativa aplicable —en particular la de protección de consumidores y usuarios— establezca otro fuero imperativo.",
        ],
      },
    ],
  } satisfies LegalPageContent,

  privacy: {
    metaTitle: "Política de privacidad",
    metaDescription:
      "Cómo GUIRIFIT trata datos personales conforme al RGPD y la LOPDGDD.",
    title: "Política de privacidad",
    lastUpdated: "30 de diciembre de 2026",
    lawyerBanner: "",
    intro: [
      "Esta política explica cómo Shawn William Jenkins, persona física en régimen de autónomo en España bajo el nombre comercial GUIRIFIT, trata datos personales como responsable del tratamiento conforme al Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).",
    ],
    sections: [
      {
        id: "controller",
        title: "Responsable del tratamiento",
        paragraphs: [
          "Responsable: Shawn William Jenkins, trabajador autónomo en España; nombre comercial GUIRIFIT (no es una sociedad mercantil). NIE {{nie}}.",
          "Dirección: {{address}}.",
          "Correo para protección de datos: {{email}}.",
        ],
      },
      {
        id: "categories",
        title: "Qué datos tratamos",
        paragraphs: ["Según su relación con GUIRIFIT, podemos tratar:"],
        bullets: [
          "Datos identificativos y de contacto: nombre, correo, teléfono/WhatsApp, mensajes.",
          "Formulario web: solo los campos del formulario de contacto (en este momento no se recogen cuestionarios de salud por la web).",
          "Comunidad WhatsApp: número, nombre visible, mensajes y respuestas a encuestas para coordinar horarios (no para historial médico).",
          "Onboarding en papel: cuestionario de salud, declaraciones médicas, contacto de emergencia, firmas — incluidos datos de categoría especial de salud cuando aplique.",
          "Fotos y vídeos: solo con su consentimiento; puede rechazar uso promocional en el alta.",
          "Datos de facturación y contabilidad cuando corresponda.",
        ],
      },
      {
        id: "purposes",
        title: "Finalidades",
        paragraphs: ["Utilizamos los datos para:"],
        bullets: [
          "Responder consultas y gestionar solicitudes de contacto.",
          "Prestar servicios de entrenamiento personal.",
          "Valorar la seguridad y adaptar el ejercicio (datos de salud en papel).",
          "Organizar sesiones mediante encuestas en el grupo de WhatsApp.",
          "Cumplir obligaciones legales, fiscales y de seguro.",
          "Mostrar actividad en marketing solo si no ha optado por excluirse.",
        ],
      },
      {
        id: "legal-basis",
        title: "Base jurídica",
        paragraphs: [
          "Ejecución de contrato o medidas precontractuales (art. 6.1.b RGPD) para consultas y servicios.",
          "Consentimiento explícito (arts. 6.1.a y 9.2.a RGPD) para datos de salud en formularios de alta y para fotos/vídeos cuando sea necesario.",
          "Interés legítimo (art. 6.1.f RGPD) en operar un negocio de entrenamiento seguro, limitado y proporcionado.",
          "Obligación legal (art. 6.1.c RGPD) en materia fiscal y contable.",
        ],
      },
      {
        id: "minors",
        title: "Edad",
        paragraphs: [
          "Los servicios se ofrecen solo a personas de {{minAge}} años o más. No tratamos datos de menores de forma consciente.",
        ],
      },
      {
        id: "recipients",
        title: "Destinatarios y encargados",
        paragraphs: ["Podemos comunicar datos solo cuando sea necesario a:"],
        bullets: [
          "Proveedores de alojamiento web y correo electrónico.",
          "WhatsApp / Meta Platforms Ireland Ltd. si participa en la comunidad o contacta por WhatsApp (rige su política de privacidad).",
          "Asesores, aseguradoras o autoridades cuando la ley lo exija.",
        ],
      },
      {
        id: "no-sale",
        title: "No venta de datos",
        paragraphs: ["No vendemos sus datos personales."],
      },
      {
        id: "transfers",
        title: "Transferencias internacionales",
        paragraphs: [
          "Algunas herramientas (p. ej. WhatsApp/Meta, hosting) pueden implicar transferencias fuera del EEE. En su caso, aplicamos garantías adecuadas como cláusulas contractuales tipo.",
        ],
      },
      {
        id: "retention",
        title: "Plazos de conservación",
        paragraphs: [
          "Formulario de contacto: hasta resolver la consulta y un plazo razonable posterior, salvo relación continua como cliente.",
          "Expediente cliente (papel): duración de la relación y plazos de prescripción y contabilidad (habitualmente hasta 6 años en documentación fiscal, salvo plazo mayor).",
          "WhatsApp: conservación en su dispositivo; no exportamos historial salvo necesidad probatoria.",
          "Imágenes marketing: hasta retirada del consentimiento o solicitud de supresión.",
        ],
      },
      {
        id: "security",
        title: "Seguridad",
        paragraphs: [
          "Aplicamos medidas técnicas y organizativas apropiadas, incluido acceso restringido a expedientes y custodia controlada del papel. Ningún sistema es 100 % seguro.",
        ],
      },
      {
        id: "rights",
        title: "Sus derechos",
        paragraphs: [
          "Puede ejercer acceso, rectificación, supresión, limitación, oposición, portabilidad y retirada del consentimiento escribiendo a {{email}}. Podemos verificar su identidad. Puede reclamar ante la AEPD: www.aepd.es.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies",
        paragraphs: [
          "Actualmente solo se usan medios técnicos necesarios para el funcionamiento. No usamos cookies de analítica o publicidad. Si esto cambia, actualizaremos esta política y solicitaremos consentimiento cuando proceda.",
        ],
      },
      {
        id: "changes",
        title: "Cambios",
        paragraphs: [
          "Podemos actualizar esta política cuando cambien nuestras prácticas o la normativa. Se revisará la fecha de «última actualización».",
        ],
      },
      {
        id: "forms",
        title: "Documentos de alta",
        paragraphs: [
          `El documento de alta en PDF cumplimentable está disponible en la página de documentos (${legalPaths.clientForms}). Los formularios cumplimentados se tratan según lo descrito anteriormente.`,
        ],
      },
    ],
  } satisfies LegalPageContent,

  clientFormsIndex: {
    metaTitle: "Documentos de cliente",
    metaDescription:
      "Cuestionario de salud, renuncias y consentimiento de imagen para clientes GUIRIFIT — imprimir o PDF cumplimentable.",
    title: "Documentos de alta",
    lawyerBanner: "",
    intro: [
      "Complete estos documentos antes o en su primera sesión. Envíe copias finalizadas a {{email}} (exporte como PDF desde el dispositivo) salvo otras indicaciones.",
      "Descargue el PDF cumplimentable siguiente, complete todas las secciones y envíelo como se indica arriba.",
    ],
    intakePdf: {
      href: clientIntakePdfPath("es"),
      title: "Formulario de alta y PAR-Q",
      description:
        "Un solo PDF cumplimentable con datos del cliente, cuestionario PAR-Q, consentimiento informado y participación, y consentimiento de fotos y vídeos.",
      openLabel: "Abrir formulario",
    },
  } satisfies ClientFormsIndexContent,

  intakeForm: {
    metaTitle: "Alta de cliente",
    title: "Alta del Cliente y Consentimientos",
    lawyerBanner: "",
    instructions: "",
    fields: [] as PrintFormField[],
    signatureBlock: {
      clientLabel: "Firma del Cliente",
      dateLabel: "Fecha",
      trainerLabel: "Firma del Entrenador",
    },
  } satisfies Omit<PrintFormContent, "fields"> & { fields: PrintFormField[] },
};

esLegal.intakeForm.fields = buildIntakeFormFields("es");

export function buildClientFormsIndex(_locale: "es"): ClientFormsIndexContent {
  return esLegal.clientFormsIndex;
}