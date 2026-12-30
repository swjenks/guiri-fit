import { legalPaths } from "./paths";
import { clientIntakePdfPath } from "./pdfTemplates";
import { buildIntakeFormFields } from "./intakeFormFields";
import type {
  ClientFormsIndexContent,
  LegalPageContent,
  PrintFormContent,
  PrintFormField,
} from "./types";

export const enLegal = {
  footer: {
    legalNotice: "Legal Notice",
    privacy: "Privacy Policy",
    clientForms: "Client Forms",
  },
  legalNotice: {
    metaTitle: "Legal notice",
    metaDescription:
      "GUIRIFIT legal notice: site owner, terms of use, and liability.",
    title: "Legal notice",
    lastUpdated: "30 December 2026",
    lawyerBanner: "",
    intro: [
      "Who is behind this website, how you may use it, and what our responsibility is. We have written this in plain language.",
    ],
    sections: [
      {
        id: "holder",
        title: "Identifying details",
        paragraphs: [
          "In compliance with Article 10 of Law 34/2002 of 11 July on information society services and electronic commerce (LSSI-CE), the following details identify the provider of the website {{website}} (the “Website”).",
          "The provider is a natural person carrying on economic activity as a self-employed worker (trabajador autónomo) in Spain. This is not a trading company (such as a limited company) and the provider is not entered in the Spanish Companies Register (Registro Mercantil).",
          "Name: Shawn William Jenkins",
          "Trading name used to promote the services (distinctive sign of the activity, with no separate legal personality): GUIRIFIT",
          "Tax ID (NIE): {{nie}}",
          "Address for service / contact: {{address}}",
          "Email: {{email}}",
          "Phone / WhatsApp: {{phone}}",
          "Activity: Personal and group training services for adults only (aged {{minAge}} or over).",
          "Professional liability insurance: {{insurance}}.",
        ],
      },
      {
        id: "object",
        title: "Purpose and acceptance",
        paragraphs: [
          "The Website is intended to present GUIRIFIT’s personal and group training services, indicative schedules and pricing, and contact details.",
          "Access to the Website is free and grants you the status of User. By browsing the Website you confirm that you have read this Legal Notice and agree to comply with it. How we process your personal data is governed by our Privacy Policy, which you must accept expressly when requested (for example when submitting the contact form).",
        ],
      },
      {
        id: "use",
        title: "Terms of use",
        paragraphs: [
          "You agree to use the Website diligently, in accordance with the law, in good faith, and with this Legal Notice. In particular, you agree not to:",
        ],
        bullets: [
          "carry out unlawful activities or activities contrary to good faith and public order;",
          "introduce or spread viruses or any programme that may damage or disable the Website or third-party equipment;",
          "attempt to access restricted areas or undermine the Website’s security measures;",
          "impersonate others or provide false data or third-party data without authorisation;",
          "use the Website to send unsolicited commercial communications.",
        ],
      },
      {
        id: "health",
        title: "Informational content and health notice",
        paragraphs: [
          "Information published on the Website (service descriptions, FAQs, text about exercise and healthy habits) is for information and general education only. It does not constitute, and is not a substitute for, advice, diagnosis, or treatment from a healthcare professional. No medical, physiotherapy, psychological, or nutritional care is provided through the Website.",
          "GUIRIFIT training services are offered only to adults ({{minAge}}+). Before starting or changing physical activity, especially if you have an injury, illness, are pregnant, or take medication, consult a healthcare professional. In an emergency, call 112.",
        ],
      },
      {
        id: "ip",
        title: "Intellectual and industrial property",
        paragraphs: [
          "Texts, photographs, videos, logos, design, code, and other content on the Website belong to Shawn William Jenkins (GUIRIFIT) or third parties who have authorised their use, and are protected by intellectual and industrial property law. The trading name GUIRIFIT, logos, and activity names are distinctive signs of their owner.",
          "Reproduction, distribution, transformation, or public communication, in whole or in part, is prohibited without express written authorisation. You may view content and quote it with attribution and a link to this Website, provided it is not for purposes that harm GUIRIFIT’s reputation.",
        ],
      },
      {
        id: "third-parties",
        title: "Links and third-party content",
        paragraphs: [
          "The Website may link to or include content from third-party services (for example WhatsApp, Instagram, Google Maps, or other online map services). GUIRIFIT does not control those services, is not responsible for their content or policies, and opinions expressed by users on them are their authors’ own and do not necessarily represent the owner’s views.",
          "If you wish to link to the Website, you may link to its home page without suggesting a relationship or endorsement by GUIRIFIT that does not exist, and without framing its pages inside another site.",
        ],
      },
      {
        id: "liability",
        title: "Disclaimer",
        paragraphs: [
          "GUIRIFIT aims to keep information on the Website accurate and up to date but does not guarantee that it is error-free or that the Website will be continuously available. Schedules, activities, and prices may change: we recommend confirming them by phone / WhatsApp or email before making a decision.",
          "GUIRIFIT is not liable for damage arising from use of the Website, service interruptions, computer viruses beyond its control, or decisions taken on the basis of published information, without prejudice to liability that may apply under the law.",
        ],
      },
      {
        id: "privacy-ref",
        title: "Data protection and cookies",
        paragraphs: [
          "You can read how we process your personal data in our Privacy Policy.",
          "The Website does not use analytics or advertising cookies. Only strictly necessary technical cookies may be used for operation (for example those related to hosting or external resources such as Google Fonts). If other cookies are introduced in the future, we will inform you and request consent where required.",
        ],
      },
      {
        id: "minors",
        title: "Adults only",
        paragraphs: [
          "The Website and GUIRIFIT training services are aimed exclusively at people aged {{minAge}} or over. We do not knowingly collect personal data from anyone below that age.",
        ],
      },
      {
        id: "consumers",
        title: "Consumers and complaints",
        paragraphs: [
          "You may send any complaint, claim, or suggestion relating to the Website or GUIRIFIT services to {{email}}. We will respond within a reasonable time.",
        ],
      },
      {
        id: "changes",
        title: "Changes",
        paragraphs: [
          "GUIRIFIT may amend this Legal Notice to reflect legislative changes or developments to the Website. The current version is the one published on this page with the update date shown at the top.",
        ],
      },
      {
        id: "law",
        title: "Applicable law and jurisdiction",
        paragraphs: [
          "This Legal Notice is governed by Spanish law. Any dispute relating to the Website shall be submitted to the courts and tribunals of Granada, unless applicable rules — in particular consumer protection law — require a different mandatory venue.",
        ],
      },
    ],
  } satisfies LegalPageContent,

  privacy: {
    metaTitle: "Privacy policy",
    metaDescription: "How GUIRIFIT processes personal data under the GDPR and Spanish data protection law.",
    title: "Privacy policy",
    lastUpdated: "30 December 2026",
    lawyerBanner: "",
    intro: [
      "This policy explains how Shawn William Jenkins, a self-employed provider (autónomo) in Spain using the trading name GUIRIFIT, processes personal data as data controller under Regulation (EU) 2016/679 (GDPR) and Organic Law 3/2018 (LOPDGDD).",
    ],
    sections: [
      {
        id: "controller",
        title: "Data controller",
        paragraphs: [
          "Controller: Shawn William Jenkins, self-employed (autónomo) in Spain; trading name GUIRIFIT (not a limited company). NIE {{nie}}.",
          "Address: {{address}}.",
          "Email for data protection enquiries: {{email}}.",
        ],
      },
      {
        id: "categories",
        title: "What data we process",
        paragraphs: ["Depending on how you interact with GUIRIFIT, we may process:"],
        bullets: [
          "Identification and contact data: name, email, phone/WhatsApp, messages you send.",
          "Contact form: fields you submit on the website contact page only (no health questionnaire is collected through the website at this time).",
          "WhatsApp community: your phone number, display name, messages, and poll responses used to coordinate group training schedules (not for medical history).",
          "Paper onboarding (initial phase): health and fitness questionnaire, medical declarations, emergency contact, signatures on waivers — special category health data where applicable.",
          "Photos and videos: only with your consent; you may opt out of promotional use at onboarding.",
          "Billing and accounting data where applicable (contracts, invoices).",
        ],
      },
      {
        id: "purposes",
        title: "Purposes",
        paragraphs: ["We use data to:"],
        bullets: [
          "Respond to contact requests and manage enquiries.",
          "Provide personal training services under contract.",
          "Assess safety and tailor exercise programmes (health data on paper forms).",
          "Organise sessions via WhatsApp polls in the member group.",
          "Comply with legal, tax, and insurance obligations.",
          "Show training activities in marketing only if you have not opted out of media use.",
        ],
      },
      {
        id: "legal-basis",
        title: "Legal basis",
        paragraphs: [
          "Performance of a contract or pre-contractual steps (Art. 6(1)(b) GDPR) for enquiries and training services.",
          "Explicit consent (Art. 6(1)(a) and Art. 9(2)(a) GDPR) for health data on onboarding forms and for photos/videos where required.",
          "Legitimate interest (Art. 6(1)(f) GDPR) in operating a safe training business, limited to what is necessary and balanced against your rights.",
          "Legal obligation (Art. 6(1)(c) GDPR) for tax and accounting records.",
        ],
      },
      {
        id: "minors",
        title: "Age",
        paragraphs: [
          "Services are offered only to persons aged {{minAge}} or older. We do not knowingly collect data from minors.",
        ],
      },
      {
        id: "recipients",
        title: "Recipients and processors",
        paragraphs: [
          "Data may be shared only when necessary with:",
        ],
        bullets: [
          "Hosting and email providers for the website and business email.",
          "WhatsApp / Meta Platforms Ireland Ltd. when you participate in the GUIRIFIT WhatsApp community or contact us via WhatsApp (their privacy policy applies to their service).",
          "Professional advisers, insurers, or authorities when required by law.",
        ],
      },
      {
        id: "no-sale",
        title: "No sale of data",
        paragraphs: ["We do not sell your personal data."],
      },
      {
        id: "transfers",
        title: "International transfers",
        paragraphs: [
          "Some tools (e.g. WhatsApp/Meta, website hosting) may involve transfers outside the European Economic Area. Where applicable, we rely on appropriate safeguards such as Standard Contractual Clauses or adequacy decisions.",
        ],
      },
      {
        id: "retention",
        title: "Retention",
        paragraphs: [
          "Contact form messages: until the enquiry is resolved and for a reasonable period thereafter unless a client relationship continues.",
          "Client files (including paper health forms and waivers): for the duration of the training relationship and thereafter as required by civil liability limitation periods and tax law (typically up to 6 years for accounting records unless a longer period applies).",
          "WhatsApp messages: follow your own device retention; we do not routinely export chat history unless needed for a dispute.",
          "Marketing images: until you withdraw consent or ask for deletion, whichever is earlier.",
        ],
      },
      {
        id: "security",
        title: "Security",
        paragraphs: [
          "We apply appropriate technical and organisational measures, including restricting access to client files, using secure communications where possible, and storing paper forms in a controlled location. No method of transmission is 100% secure.",
        ],
      },
      {
        id: "rights",
        title: "Your rights",
        paragraphs: [
          "You may exercise your rights of access, rectification, erasure, restriction, objection, portability, and withdrawal of consent (where processing is consent-based) by emailing {{email}}. We may need to verify your identity. You may lodge a complaint with the Spanish Data Protection Agency (AEPD): www.aepd.es.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies",
        paragraphs: [
          "This site currently uses only technical measures essential to operation (e.g. session or preference storage if enabled by the host). We do not use analytics or advertising cookies at this time. If that changes, we will update this policy and request consent where required.",
        ],
      },
      {
        id: "changes",
        title: "Changes",
        paragraphs: [
          "We may update this policy when our practices or the law change. The “last updated” date will be revised accordingly.",
        ],
      },
      {
        id: "forms",
        title: "Client onboarding documents",
        paragraphs: [
          `Client intake forms are available as a fillable PDF on the client forms page (${legalPaths.clientForms}). Completed forms are processed as described above.`,
        ],
      },
    ],
  } satisfies LegalPageContent,

  clientFormsIndex: {
    metaTitle: "Client forms",
    metaDescription:
      "Health questionnaire, waivers, and media consent for GUIRIFIT clients — printable or fillable PDF.",
    title: "Client onboarding forms",
    lawyerBanner: "",
    intro: [
      "Complete these documents before or at your first session. Send finished copies to {{email}} (export as PDF from your device) unless your trainer gives other instructions.",
      "Download the fillable PDF below, complete every section, and send it back as described above.",
    ],
    intakePdf: {
      href: clientIntakePdfPath("en"),
      title: "Intake Form & PAR-Q",
      description:
        "One fillable PDF with client details, the PAR-Q health questionnaire, informed consent & participation, and photo & video consent.",
      openLabel: "Open Form",
    },
  } satisfies ClientFormsIndexContent,

  intakeForm: {
    metaTitle: "Client intake",
    title: "Client Intake & Consent",
    lawyerBanner: "",
    instructions: "",
    fields: [] as PrintFormField[],
    signatureBlock: {
      clientLabel: "Client Signature",
      dateLabel: "Date",
      trainerLabel: "Trainer Signature",
    },
  } satisfies Omit<PrintFormContent, "fields"> & { fields: PrintFormField[] },

  healthForm: {
    metaTitle: "Health questionnaire",
    title: "Health & fitness questionnaire",
    subtitle: "GUIRIFIT — adults {{minAge}}+ only",
    lawyerBanner: "",
    instructions:
      "Complete legibly. This form may include special category health data. Leave blank any item that does not apply.",
    fields: [] as PrintFormField[],
    signatureBlock: {
      clientLabel: "Client signature",
      dateLabel: "Date",
      trainerLabel: "Trainer acknowledgement",
    },
  } satisfies Omit<PrintFormContent, "fields"> & { fields: PrintFormField[] },

  waiver: {
    metaTitle: "Informed consent & waiver",
    title: "Informed consent, assumption of risk & release",
    lawyerBanner: "",
    instructions: "Read carefully before signing. Seek medical advice if unsure whether exercise is safe for you.",
    fields: [] as PrintFormField[],
    signatureBlock: {
      clientLabel: "Client signature",
      dateLabel: "Date",
      trainerLabel: "Trainer signature",
    },
  } satisfies Omit<PrintFormContent, "fields"> & { fields: import("./types").PrintFormField[] },

  mediaConsent: {
    metaTitle: "Photo & video consent",
    title: "Photo & video consent",
    lawyerBanner: "",
    instructions: "Choose one option below and sign. You may change your mind later by contacting {{email}}.",
    fields: [] as PrintFormField[],
    signatureBlock: {
      clientLabel: "Client signature",
      dateLabel: "Date",
      trainerLabel: "Trainer signature",
    },
  } satisfies Omit<PrintFormContent, "fields"> & { fields: PrintFormField[] },
};

enLegal.intakeForm.fields = buildIntakeFormFields("en");

// Legacy print-only sections (superseded by unified intake PDF)
enLegal.healthForm.fields = [
  { kind: "heading", text: "Client details" },
  { kind: "text", label: "Full name", wide: true },
  { kind: "text", label: "Date of birth" },
  { kind: "text", label: "Email" },
  { kind: "text", label: "Phone / WhatsApp" },
  { kind: "text", label: "Emergency contact name" },
  { kind: "text", label: "Emergency contact phone" },
  { kind: "heading", text: "General health (tick all that apply or describe)" },
  {
    kind: "paragraph",
    text: "List medical conditions, injuries, surgeries, medications, allergies, or anything your trainer should know. If none, write “None”.",
  },
  { kind: "multiline", label: "Medical history / current conditions" },
  { kind: "text", label: "Current medications" },
  { kind: "text", label: "Physical activity restrictions advised by a doctor?" },
  { kind: "heading", text: "PAR-Q style screening" },
  {
    kind: "paragraph",
    text: "Answer honestly. If you answer YES to any question without medical clearance, your trainer may require a doctor’s note before training.",
  },
  {
    kind: "checkbox",
    label: "Has your doctor ever said you have a heart condition and recommended activity limits?",
  },
  {
    kind: "checkbox",
    label: "Do you feel pain in your chest during physical activity?",
  },
  {
    kind: "checkbox",
    label: "Have you lost balance due to dizziness or lost consciousness?",
  },
  {
    kind: "checkbox",
    label: "Do you have a bone or joint problem that could worsen with exercise?",
  },
  {
    kind: "checkbox",
    label: "Are you taking blood pressure or heart medication?",
  },
  {
    kind: "checkbox",
    label: "Any other reason you should not do physical activity?",
  },
  { kind: "multiline", label: "If yes to any, give details" },
  { kind: "heading", text: "Fitness & goals" },
  { kind: "text", label: "Height" },
  { kind: "text", label: "Weight" },
  { kind: "multiline", label: "Training goals" },
  {
    kind: "checkbox",
    label: "I confirm I am at least {{minAge}} years old and the information provided is accurate.",
  },
  {
    kind: "checkbox",
    label: "I consent to GUIRIFIT processing the health data on this form to assess safety and provide training (explicit consent, separate from the service contract).",
  },
];

enLegal.waiver.fields = [
  {
    kind: "paragraph",
    text: "I wish to participate in physical training with Shawn William Jenkins (GUIRIFIT). I understand that exercise involves risks including injury, aggravation of existing conditions, or, in rare cases, serious harm or death.",
  },
  {
    kind: "paragraph",
    text: "I affirm I am at least {{minAge}} years old. I have completed the health questionnaire truthfully. I will inform my trainer of any change in my health.",
  },
  {
    kind: "paragraph",
    text: "I agree to follow instructions, use equipment properly, and stop activity if I feel unwell. I understand my trainer is not a physician.",
  },
  {
    kind: "paragraph",
    text: "To the extent permitted by applicable law, I voluntarily assume risks inherent in training and release the trainer from liability arising from ordinary negligence in the execution of training, except where liability cannot be excluded (including gross negligence or rights that cannot be waived under Spanish consumer law).",
  },
  {
    kind: "checkbox",
    label: "I have read and understood this document and wish to participate in training.",
  },
];

enLegal.mediaConsent.fields = [
  {
    kind: "paragraph",
    text: "From time to time GUIRIFIT may take photos or videos during sessions for documentation or marketing (website, social media, WhatsApp community, etc.).",
  },
  {
    kind: "checkbox",
    label: "I consent to photos/videos of me being used for GUIRIFIT marketing and community updates. I understand I can withdraw consent later by written notice.",
  },
  {
    kind: "checkbox",
    label: "I do NOT want my image used in marketing or public communications (training-only / no promotional use).",
  },
];

export function buildClientFormsIndex(_locale: "en"): ClientFormsIndexContent {
  return enLegal.clientFormsIndex;
}