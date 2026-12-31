import type { Locale } from "./config";

const en = {
  home: {
    heroLines: [
      { text: "Get healthy" },
      { text: "get strong" },
      { text: "get ", suffixBrand: true },
    ],
    ctaTitle: "Ready to start your fitness journey?",
    ctaBody: "Sometimes, all you need is a little nudge to hit this button...",
    ctaButton: "Start Your Adventure",
    faqSubtitle: "Everything you need to know about GUIRIFIT",
    aboutIntro: {
      title: "What is GUIRIFIT?",
      lead:
        "GUIRIFIT is based in functional fitness, which is a training classification designed to prepare the body for real-life movements and daily activities by simulating common tasks like walking, pushing, pulling, bending, and squatting. Unlike traditional isolation exercises that target specific muscles for aesthetic purposes, functional fitness focuses on compound movements that engage multiple muscle groups and joints simultaneously to improve overall coordination, stability, and strength.",
      cards: [
        {
          title: "Real-World Application",
          description:
            "Exercises mimic activities such as lifting objects, climbing stairs, or carrying groceries, making everyday tasks easier and safer.",
        },
        {
          title: "Health & Injury Prevention",
          description:
            "By strengthening core muscles, improving balance, and enhancing mobility, this approach reduces the risk of injury during daily life.",
        },
        {
          title: "Efficiency and Adaptability",
          description:
            "It targets multiple muscle groups at once, providing a time-efficient workout that boosts cardiovascular health and calorie burn without requiring specialized equipment.",
        },
      ],
    },
  },
  about: {
    metaDescription: "Meet Coach Shawn and learn about the mission behind GUIRIFIT",
    heroTitle: "About Me",
    heroSubtitle: "Get to know your Guiri Coach",
    specializedIn: "Specialized in",
    missionTitle: "My Mission",
    missionCallout:
      "We often measure fitness in numbers: what you weigh, how much you can lift, how fast you can run, and so on. I believe true fitness is about who you want to be, the quality of life you want to have, and having fun along the way.",
    missionParagraphs: [
      "That said, the numbers still matter because they tell us something real: as we age, the risk of heart disease and other chronic conditions rises, and bone density naturally declines. Strength training helps protect against fractures and osteoporosis, and regular cardio supports blood pressure, cholesterol, and heart health.",
      "I know it can be intimidating, and that we often think of the gym as a chore. But I'm here to show you that it can be fun. That is why I train people with functional fitness: cardio and strength together, with fresh workouts every day to break the monotony of a routine. The goal is lean muscle, better endurance, fewer falls, and the ability to keep doing everyday things with confidence.",
      "Fitness also has to be something you want to come back to. If training is miserable, it rarely lasts. My mission is to help you get stronger and healthier in a way that feels engaging, so the work supports who you want to be and how you want to live.",
    ],
    missionBody:
      "I coach with clear guidance and a supportive atmosphere, so you can train hard, enjoy the process, and build a quality of life that lasts.",
    valuesTitle: "My Values",
    values: [
      {
        title: "Health",
        body: "Training and habits that support long-term wellbeing—not quick fixes or burnout",
      },
      {
        title: "Fitness",
        body: "Building strength, stamina, and skill at a level that fits your life and goals",
      },
      {
        title: "Community",
        body: "A supportive circle where people show up, encourage each other, and stay accountable",
      },
    ],
    journeyTitle: "My Journey",
    certificationsTitle: "Certifications",
    certificationsInstitution: "Institution",
    certificationsCertification: "Certification",
    certificationsStatus: "Status",
    certificationCertified: "Certified",
    certificationInProgress: "In Progress",
  },
  contact: {
    metaDescription: "Get in touch with us to start your fitness journey",
    heroTitle: "Contact Me",
    heroSubtitle:
      "We're here to help you on your fitness journey. Get in touch today!",
    getInTouch: "Get In Touch",
    availabilityTitle: "Availability",
    availabilityNote:
      "Seasonal availability — see the Hours page for the full calendar.",
    availabilityCetLine: "Times shown in CET. See the full calendar",
    hoursLinkLabel: "here",
    viewHours: "View hours",
    followUs: "Follow Us",
    mapTitle: "Find Me in Granada",
    mapPlaceholder: "Map loading…",
    openInMaps: "Open in Google Maps",
    responseTimeTitle: "Response Time",
    responseTimeIntro:
      "I'm committed to getting back to you quickly. Here's what you can expect:",
    responseTimeEmailLabel: "Email inquiries:",
    responseTimeEmailBody:
      "I respond within 24 hours during business days",
    responseTimePhoneLabel: "Phone / WhatsApp:",
    responseTimePhoneBody:
      "I typically reply within a few hours during business days",
    responseTimeFormLabel: "Form submissions:",
    responseTimeFormBody:
      "Confirmation within 2 hours, full response within 24 hours",
    responseTimeUrgentLabel: "Urgent matters:",
    responseTimeUrgentBody: "Call me directly for immediate assistance",
  },
  hours: {
    metaDescription: "Weekly training hours and class schedule in Granada",
    heroTitle: "Hours",
    heroSubtitle:
      "There are two seasonal calendars, the active one always appears first. Times are shown in CET.",
    disclaimer: "Times subject to change based on client needs and gym availability.",
  },
  pricing: {
    metaDescription: "Training packages, group rates, and payment options",
    heroTitle: "Pricing",
    heroSubtitle: "Flexible pricing options to fit your lifestyle and fitness goals",
    paymentTitle: "Payment Options",
    paymentMethodsTitle: "Accepted Payment Methods",
    faqSectionTitle: "Common Payment Questions",
    ctaTitle: "Ready to Get Started?",
    ctaBody: "Contact us today to schedule a tour and start your fitness journey",
    ctaButton: "Contact Me",
  },
  features: {
    title: "What I Offer",
    subtitle: "Whatever your fitness goals, I've got you covered",
  },
  services: {
    metaDescription: "Personal training, groups, outdoor sessions, and more in Granada",
    heroTitle: "Services",
    heroSubtitle: "Training options tailored to your goals and schedule",
    heroDetail:
      "1-on-1, private groups, indoor, outdoor - whatever you're looking for, I've got you covered.",
    durationLabel: "Duration",
    difficultyLabel: "Difficulty",
    benefitsLabel: "Benefits",
    whatToExpectLabel: "What to Expect",
  },
};

export type PageCopy = typeof en;

const es: PageCopy = {
  home: {
    heroLines: [
      { text: "Ponte en forma" },
      { text: "hazte fuerte" },
      { text: "hazte ", suffixBrand: true },
    ],
    ctaTitle: "¿Listo para empezar tu camino fitness?",
    ctaBody: "A veces solo hace falta un pequeño empujón para pulsar este botón…",
    ctaButton: "Empieza tu aventura",
    faqSubtitle: "Todo lo que necesitas saber sobre GUIRIFIT",
    aboutIntro: {
      title: "¿Qué es GUIRIFIT?",
      lead:
        "GUIRIFIT se basa en el fitness funcional: un enfoque de entrenamiento que prepara el cuerpo para movimientos de la vida real y actividades cotidianas, simulando tareas como caminar, empujar, tirar, agacharse o levantarse. A diferencia de ejercicios aislados orientados sobre todo a la estética, el fitness funcional prioriza movimientos compuestos que activan varios grupos musculares y articulaciones a la vez para mejorar coordinación, estabilidad y fuerza general.",
      cards: [
        {
          title: "Aplicación en la vida real",
          description:
            "Los ejercicios imitan acciones como levantar objetos, subir escaleras o llevar la compra, para que el día a día sea más fácil y seguro.",
        },
        {
          title: "Salud y prevención de lesiones",
          description:
            "Al fortalecer el core, mejorar el equilibrio y la movilidad, reduces el riesgo de lesiones en la vida diaria.",
        },
        {
          title: "Eficiencia y adaptabilidad",
          description:
            "Trabaja varios grupos musculares a la vez: entrenamientos eficientes que mejoran la salud cardiovascular y el gasto calórico sin necesidad de equipamiento especializado.",
        },
      ],
    },
  },
  about: {
    metaDescription:
      "Conoce a Coach Shawn y la misión detrás de GUIRIFIT",
    heroTitle: "Sobre mí",
    heroSubtitle: "Conoce a tu entrenador Guiri",
    specializedIn: "Especializado en",
    missionTitle: "Mi misión",
    missionCallout:
      "A menudo medimos el fitness con números: cuánto pesas, cuánto levantas, qué tan rápido corres, etc. Yo creo que el verdadero fitness va de quién quieres ser, la calidad de vida que quieres tener y de divertirte por el camino.",
    missionParagraphs: [
      "Dicho esto, los números siguen importando porque nos dicen algo real: con la edad aumenta el riesgo de enfermedades cardíacas y otras afecciones crónicas, y la densidad ósea disminuye de forma natural. El entrenamiento de fuerza ayuda a proteger frente a fracturas y osteoporosis, y el cardio regular favorece la presión arterial, el colesterol y la salud del corazón.",
      "Sé que puede intimidar, y que a menudo vemos el gimnasio como una obligación. Pero estoy aquí para demostrarte que puede ser divertido. Por eso entreno a la gente con fitness funcional: cardio y fuerza juntos, con entrenamientos nuevos cada día para romper la monotonía de la rutina. El objetivo es ganar masa muscular magra, mejorar la resistencia, reducir caídas y poder seguir haciendo las cosas del día a día con confianza.",
      "El fitness también tiene que ser algo a lo que quieras volver. Si entrenar es un sufrimiento, rara vez dura. Mi misión es ayudarte a ponerte más fuerte y más sano de una forma que resulte atractiva, para que el trabajo apoye a quien quieres ser y cómo quieres vivir.",
    ],
    missionBody:
      "Entreno con una guía clara y un ambiente de apoyo, para que puedas entrenar duro, disfrutar el proceso y construir una calidad de vida que dure.",
    valuesTitle: "Mis valores",
    values: [
      {
        title: "Salud",
        body: "Hábitos y entrenamiento que cuidan el bienestar a largo plazo, sin atajos ni agotamiento",
      },
      {
        title: "Fitness",
        body: "Ganar fuerza, resistencia y habilidad a un ritmo que encaje con tu vida y tus objetivos",
      },
      {
        title: "Comunidad",
        body: "Un círculo de apoyo donde la gente se presenta, se anima mutuamente y mantiene la constancia",
      },
    ],
    journeyTitle: "Mi trayectoria",
    certificationsTitle: "Certificaciones",
    certificationsInstitution: "Institución",
    certificationsCertification: "Certificación",
    certificationsStatus: "Estado",
    certificationCertified: "Certificado",
    certificationInProgress: "En progreso",
  },
  contact: {
    metaDescription: "Ponte en contacto y empieza tu camino fitness",
    heroTitle: "Contacto",
    heroSubtitle:
      "Estoy aquí para ayudarte en tu camino fitness. ¡Escríbeme hoy!",
    getInTouch: "Hablemos",
    availabilityTitle: "Disponibilidad",
    availabilityNote:
      "Disponibilidad según temporada — consulta la página de Horarios para el calendario completo.",
    availabilityCetLine: "Horas en CET. Calendario completo",
    hoursLinkLabel: "aquí",
    viewHours: "Ver horarios",
    followUs: "Sígueme",
    mapTitle: "Encuéntrame en Granada",
    mapPlaceholder: "Cargando mapa…",
    openInMaps: "Abrir en Google Maps",
    responseTimeTitle: "Tiempo de respuesta",
    responseTimeIntro:
      "Me comprometo a responderte rápido. Esto es lo que puedes esperar:",
    responseTimeEmailLabel: "Consultas por email:",
    responseTimeEmailBody:
      "Respondo en un plazo de 24 horas en días laborables",
    responseTimePhoneLabel: "Teléfono / WhatsApp:",
    responseTimePhoneBody:
      "Suelo responder en unas horas en días laborables",
    responseTimeFormLabel: "Formularios:",
    responseTimeFormBody:
      "Confirmación en 2 horas, respuesta completa en 24 horas",
    responseTimeUrgentLabel: "Asuntos urgentes:",
    responseTimeUrgentBody: "Llámame directamente para asistencia inmediata",
  },
  hours: {
    metaDescription: "Horarios semanales y calendario de entrenamiento en Granada",
    heroTitle: "Horarios",
    heroSubtitle:
      "Hay dos calendarios según la temporada; el activo aparece siempre primero. Horas en CET.",
    disclaimer:
      "Los horarios pueden cambiar según necesidades de clientes y disponibilidad.",
  },
  pricing: {
    metaDescription: "Tarifas de entrenamiento personal, grupal y opciones de pago",
    heroTitle: "Precios",
    heroSubtitle:
      "Opciones flexibles que se adaptan a tu estilo de vida y objetivos",
    paymentTitle: "Formas de pago",
    paymentMethodsTitle: "Métodos de pago aceptados",
    faqSectionTitle: "Preguntas habituales sobre pagos",
    ctaTitle: "¿Listo para empezar?",
    ctaBody: "Escríbeme hoy para empezar tu camino fitness",
    ctaButton: "Contacto",
  },
  features: {
    title: "Lo que ofrezco",
    subtitle: "Sea cual sea tu objetivo, tengo opciones para ti",
  },
  services: {
    metaDescription:
      "Entrenamiento personal, grupos, exterior y más en Granada",
    heroTitle: "Servicios",
    heroSubtitle: "Opciones de entrenamiento adaptadas a tus objetivos y horarios",
    heroDetail:
      "Personal, grupos reducidos, interior, exterior: lo que busques, lo tenemos.",
    durationLabel: "Duración",
    difficultyLabel: "Nivel",
    benefitsLabel: "Beneficios",
    whatToExpectLabel: "Qué esperar",
  },
};

export function getPages(locale: Locale) {
  return locale === "es" ? es : en;
}
