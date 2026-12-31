import type { PrintFormField } from "./types";

const parqIntroEn =
  "Please read the questions carefully and answer each one honestly.";
const parqIntroEs =
  "Lea las preguntas con atención y responda con sinceridad.";

function parqQuestionsEn(): PrintFormField[] {
  return [
    {
      kind: "checkbox",
      label:
        "Has your doctor ever said that you have a heart condition and that you should only do physical activity recommended by a doctor?",
    },
    {
      kind: "checkbox",
      label: "Do you feel pain in your chest when you do physical activity?",
    },
    {
      kind: "checkbox",
      label:
        "In the past month, have you had chest pain when you were not doing physical activity?",
    },
    {
      kind: "checkbox",
      label:
        "Do you lose your balance because of dizziness or do you ever lose consciousness?",
    },
    {
      kind: "checkbox",
      label:
        "Do you have a bone or joint problem (for example, back, knee or hip) that could be made worse by a change in your physical activity?",
    },
    {
      kind: "checkbox",
      label:
        "Is your doctor currently prescribing drugs (for example, water pills) for your blood pressure or a heart condition?",
    },
    {
      kind: "checkbox",
      label:
        "Do you know of ANY other reason why you should NOT do physical activity?",
    },
  ];
}

function parqQuestionsEs(): PrintFormField[] {
  return [
    {
      kind: "checkbox",
      label:
        "¿Algún médico le ha dicho alguna vez que padece una afección cardíaca y que solo debe realizar actividad física recomendada por un médico?",
    },
    {
      kind: "checkbox",
      label: "¿Siente dolor en el pecho cuando realiza actividad física?",
    },
    {
      kind: "checkbox",
      label:
        "¿Ha sentido dolor en el pecho en el último mes cuando no realizaba actividad física?",
    },
    {
      kind: "checkbox",
      label:
        "¿Pierde el equilibrio por mareos o ha perdido alguna vez el conocimiento?",
    },
    {
      kind: "checkbox",
      label:
        "¿Tiene algún problema óseo o articular (por ejemplo, espalda, rodilla o cadera) que pueda empeorar con un cambio en su actividad física?",
    },
    {
      kind: "checkbox",
      label:
        "¿Toma actualmente medicación (por ejemplo, diuréticos) recetada por su médico para la presión arterial o una afección cardíaca?",
    },
    {
      kind: "checkbox",
      label:
        "¿Conoce ALGÚN otro motivo por el que NO deba realizar actividad física?",
    },
  ];
}

export function buildIntakeFormFields(locale: "en" | "es"): PrintFormField[] {
  if (locale === "es") {
    return [
      { kind: "heading", text: "Datos del Cliente" },
      { kind: "text", label: "Nombre completo", wide: true },
      {
        kind: "textRow2",
        left: { label: "Fecha de nacimiento" },
        right: { label: "Teléfono / WhatsApp" },
      },
      { kind: "text", label: "Correo electrónico", wide: true },
      { kind: "spacer" },
      {
        kind: "textRow2",
        left: { label: "Contacto de emergencia (nombre)" },
        right: { label: "Teléfono de emergencia" },
      },
      { kind: "heading", text: "PAR-Q" },
      { kind: "paragraph", text: parqIntroEs },
      ...parqQuestionsEs(),
      {
        kind: "multiline",
        label: "Si marcó alguna casilla, detalle aquí",
        fillRemainder: true,
      },
    { kind: "pageBreak" },
    { kind: "heading", text: "Consentimiento Informado y Participación" },
      {
        kind: "paragraph",
        text: "Deseo participar en entrenamiento físico con Shawn William Jenkins (GUIRIFIT). Entiendo que el ejercicio conlleva riesgos, incluidos lesiones, agravación de condiciones existentes y, en casos raros, daños graves o la muerte.",
      },
      {
        kind: "paragraph",
        text: "He respondido al PAR-Q con veracidad e informaré al entrenador de cualquier cambio en mi salud.",
      },
      {
        kind: "paragraph",
        text: "Me comprometo a seguir las instrucciones, utilizar el material correctamente y detener la actividad si me encuentro mal. Entiendo que el entrenador no es médico.",
      },
      {
        kind: "paragraph",
        text: "Reserva de clases (sesiones grupales). Entiendo que las sesiones grupales de GUIRIFIT tienen plazas limitadas. Puedo inscribirme en una clase en cualquier momento antes de su hora de inicio. Si necesito cancelar, me comprometo a hacerlo al menos una (1) hora antes del inicio programado. Si cancelo en la hora previa al inicio, no asisto o cancelo una vez iniciada la clase, esa sesión podrá contarse como utilizada en mi sesión suelta, pack o plan mensual, según corresponda. Me comprometo a reservar solo cuando tenga intención de asistir, para que las plazas estén disponibles para otros socios.",
      },
      {
        kind: "paragraph",
        text: "En la medida permitida por la ley aplicable, asumo voluntariamente los riesgos inherentes al entrenamiento y libero al entrenador de responsabilidad derivada de negligencia leve en la prestación del servicio, excepto donde la ley no permita excluirla (incluida negligencia grave o derechos irrenunciables del consumidor).",
      },
      {
        kind: "checkbox",
        label:
          "Confirmo que tengo al menos {{minAge}} años, he leído y comprendo este documento, que la información facilitada es veraz y deseo participar en el entrenamiento.",
      },
      {
        kind: "checkbox",
        label:
          "Consiento el tratamiento de los datos de salud de este documento para valorar mi seguridad y prestar el entrenamiento (consentimiento explícito, separado del contrato de servicios).",
      },
      { kind: "heading", text: "Consentimiento de Fotos y Vídeos" },
      {
        kind: "paragraph",
        text: "Ocasionalmente GUIRIFIT puede tomar fotos o vídeos durante las sesiones para documentación o marketing (web, redes sociales, comunidad de WhatsApp, etc.).",
      },
      {
        kind: "checkbox",
        label:
          "Consiento el uso de fotos/vídeos con mi imagen para marketing y comunicaciones de GUIRIFIT. Puedo retirar este consentimiento por escrito.",
      },
      {
        kind: "checkbox",
        label:
          "NO quiero que mi imagen se utilice en marketing ni comunicaciones públicas (solo uso en el entrenamiento / sin uso promocional).",
      },
    ];
  }

  return [
    { kind: "heading", text: "Client Details" },
    { kind: "text", label: "Full name", wide: true },
    {
      kind: "textRow2",
      left: { label: "Date of birth" },
      right: { label: "Phone / WhatsApp" },
    },
    { kind: "text", label: "Email", wide: true },
    { kind: "spacer" },
    {
      kind: "textRow2",
      left: { label: "Emergency contact name" },
      right: { label: "Emergency contact phone" },
    },
    { kind: "heading", text: "PAR-Q" },
    { kind: "paragraph", text: parqIntroEn },
    ...parqQuestionsEn(),
    {
      kind: "multiline",
      label: "If you checked any box above, give details here",
      fillRemainder: true,
    },
    { kind: "pageBreak" },
    { kind: "heading", text: "Informed Consent & Participation" },
    {
      kind: "paragraph",
      text: "I wish to participate in physical training with Shawn William Jenkins (GUIRIFIT). I understand that exercise involves risks including injury, aggravation of existing conditions, or, in rare cases, serious harm or death.",
    },
    {
      kind: "paragraph",
      text: "I have answered the PAR-Q truthfully and will inform my trainer of any change in my health.",
    },
    {
      kind: "paragraph",
      text: "I agree to follow instructions, use equipment properly, and stop activity if I feel unwell. I understand my trainer is not a physician.",
    },
    {
      kind: "paragraph",
      text: "Class reservations (group sessions). I understand that GUIRIFIT group sessions have limited spaces. I may register for a class at any time before it is scheduled to start. If I need to cancel, I agree to cancel at least one (1) hour before the scheduled start time. If I cancel within one hour of the start time, do not attend, or cancel after the class has begun, that session may still be counted as used under my drop-in, pack, or monthly plan, as applicable. I agree to book only when I intend to attend, so that places are available for other members who wish to train.",
    },
    {
      kind: "paragraph",
      text: "To the extent permitted by applicable law, I voluntarily assume risks inherent in training and release the trainer from liability arising from ordinary negligence in the execution of training, except where liability cannot be excluded (including gross negligence or rights that cannot be waived under Spanish consumer law).",
    },
    {
      kind: "checkbox",
      label:
        "I confirm I am at least {{minAge}} years old, have read and understood this document, that the information provided is accurate, and wish to participate in training.",
    },
    {
      kind: "checkbox",
      label:
        "I consent to GUIRIFIT processing the health data in this document to assess my safety and provide training (explicit consent, separate from the service contract).",
    },
    { kind: "heading", text: "Photo & Video Consent" },
    {
      kind: "paragraph",
      text: "From time to time GUIRIFIT may take photos or videos during sessions for documentation or marketing (website, social media, WhatsApp community, etc.).",
    },
    {
      kind: "checkbox",
      label:
        "I consent to photos/videos of me being used for GUIRIFIT marketing and community updates. I understand I can withdraw consent later by written notice.",
    },
    {
      kind: "checkbox",
      label:
        "I do NOT want my image used in marketing or public communications (training-only / no promotional use).",
    },
  ];
}