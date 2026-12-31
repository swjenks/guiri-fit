import { siteData as enSiteData, type TrainerCertificationIssuer } from "../siteData";

/** Spanish overrides for user-facing copy (schedules & prices stay shared). */
export const spanishContent = {
  siteData: {
    ...enSiteData,
    tagline: "Ponte en forma, hazte fuerte, hazte GUIRIFIT",
    description:
      "Fitness funcional en grupos reducidos y entrenamiento personal para todas las edades y capacidades en Granada",
  },
  navigation: [
    { name: "Sobre mí", href: "/about" },
    { name: "Servicios", href: "/services" },
    { name: "Horarios", href: "/hours" },
    { name: "Precios", href: "/pricing" },
  ],
  socialMediaComingSoonNote: "Redes sociales próximamente…",
  serviceComingSoonMessage: "Opciones online próximamente",
  contactInfo: [
    {
      icon: "ri-map-pin-line",
      title: "Dirección",
      content: enSiteData.address,
      link: null,
    },
    {
      icon: "ri-whatsapp-line",
      title: "Teléfono / WhatsApp",
      content: enSiteData.phone,
      link: `https://wa.me/${enSiteData.phone.replace(/\D/g, "")}`,
    },
    {
      icon: "ri-mail-line",
      title: "Correo",
      content: enSiteData.email,
      link: `mailto:${enSiteData.email}`,
    },
  ],
  features: [
    {
      title: "GUIRIFIT",
      description:
        "Entrenamiento funcional en estudio con Coach Shawn. Grupos de hasta seis para supervisar técnica, progresión y ritmo en cada persona.",
      image: "",
    },
    {
      title: "Entrenamiento personal",
      description:
        "Entrenamiento uno a uno adaptado a tus objetivos y nivel, o clases privadas con amigos o familia en grupos de 2 a 4 personas.",
      image: "",
    },
    {
      title: "Entrenamiento al aire libre",
      description:
        "Únete a un grupo de hasta diez socios en primavera y otoño en un parque local de calistenia: entrenamiento tipo HIIT y vitamina D.",
      image: "",
    },
    {
      title: "Coaching online",
      description:
        "Entrena a tu ritmo y horario con planes y seguimiento a distancia.",
      image: "",
    },
    {
      title: "Apoyo nutricional",
      description:
        "Consigue un plan de nutrición personalizado que complemente tu entrenamiento y mejore tu rendimiento.",
      image: "",
    },
    {
      title: "Comunidad",
      description:
        "Únete a una comunidad de apoyo de guiris y locales apasionados del fitness y ayudaos a alcanzar vuestras metas.",
      image: "",
    },
  ],
  classes: [
    {
      name: "GUIRIFIT",
      slug: "guirifit",
      description:
        "Entrenamiento funcional y HIIT en grupos reducidos con Coach Shawn (máx. 6).",
      detailedDescription:
        "Entrenamiento funcional en estudio con Coach Shawn. Grupos de hasta seis para supervisar técnica, progresión y ritmo en cada persona.",
      duration: "60 min",
      difficulty: "Todos los niveles",
      image: "",
      benefits: [
        "Máx. 6 participantes por clase",
        "HIIT y fitness funcional",
        "Progresiones para todos los niveles",
        "Rutinas variadas con frecuencia",
      ],
      trainer: "Coach Shawn",
      whatToExpect:
        "Sesiones en estudio con progresiones en cada ejercicio, movimiento funcional y circuitos HIIT. El tope de seis personas mantiene el grupo manejable para corregir y acompañar a todos.",
    },
    {
      name: "Entrenamiento personal",
      slug: "personal-training",
      description: "1 a 1 o grupos privados de 2 a 4 con Coach Shawn.",
      detailedDescription:
        "¿Objetivos concretos? Plan personalizado para ti—o entrena con amigos o familia en grupos privados de 2 a 4 para compartir responsabilidad y reducir el coste por persona.",
      duration: "60 min",
      difficulty: "Todos los niveles",
      image: "",
      benefits: [
        "Individual o grupos privados (2–4)",
        "Plan personalizado",
        "Entrenos orientados a objetivos",
        "Orientación nutricional incluida",
      ],
      trainer: "Coach Shawn",
      whatToExpect:
        "Definimos objetivos (tuyos o del grupo), valoro el nivel actual y creo un plan adaptado. Misma calidad de coaching en solitario o con personas de confianza.",
    },
    {
      name: "Entrenamiento al aire libre",
      slug: "outdoor-training",
      description:
        "Entrenamiento grupal de temporada (hasta 10) en un parque de calistenia local.",
      detailedDescription:
        "Sesiones al aire libre con la comunidad GUIRIFIT: nuevos amigos, motivación y vitamina D.",
      duration: "60 min",
      difficulty: "Todos los niveles",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop&q=80",
      benefits: [
        "Al aire libre",
        "Grupo y responsabilidad",
        "Variado y divertido",
        "Rutinas distintas cada día",
      ],
      trainer: "Coach Shawn",
      whatToExpect:
        "Donde empezó todo: progresiones para todos los niveles, fitness funcional e HIIT con rutina nueva cada día.",
    },
    {
      name: "Coaching online",
      slug: "online-coaching",
      description:
        "Planes adaptados a ti con feedback y apoyo de Coach Shawn.",
      detailedDescription:
        "Entrena a tu ritmo con un plan personalizado y revisión de forma y progreso conmigo.",
      duration: "30 min por semana",
      difficulty: "Todos los niveles",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80",
      benefits: [
        "Plan personalizado",
        "Entrenos según objetivos",
        "Horario flexible",
        "Orientación nutricional incluida",
      ],
      trainer: "Coach Shawn",
      whatToExpect:
        "Definimos objetivos, valoro tu nivel y creo un plan adaptado a tus necesidades.",
    },
    {
      name: "Apoyo nutricional",
      slug: "nutrition-support",
      description:
        "Consigue un plan de nutrición personalizado que complemente tu entrenamiento y mejore tu rendimiento.",
      detailedDescription:
        "La salud va más allá del gimnasio. Te ayudo con un plan sostenible y realista según tus objetivos.",
      duration: "60 min",
      difficulty: "Todos los niveles",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop&q=80",
      benefits: [
        "Nutrición personalizada",
        "Comidas según objetivos",
        "Sostenible (sin dietas de moda)",
        "Adaptado a tu estilo de vida",
      ],
      trainer: "Coach Shawn",
      whatToExpect:
        "Cuestionario inicial, plan personalizado y reunión para ajustes según lo que ya disfrutas comiendo.",
    },
    {
      name: "Comunidad",
      slug: "community",
      description:
        "Únete a una comunidad de apoyo de guiris y locales apasionados del fitness y ayudaos a alcanzar vuestras metas.",
      detailedDescription:
        "Creo en una comunidad fuerte, sin egos, donde el apoyo mutuo es clave para salud y felicidad.",
      duration: "Para siempre",
      difficulty: "Todos los niveles",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop&q=80",
      benefits: [
        "Comunidad de apoyo",
        "Nuevas amistades",
        "Motivación entre pares",
        "Sin juicios",
      ],
      trainer: "Tus compañeros",
      whatToExpect:
        "No es una clase de pago: grupo de WhatsApp para progreso, dudas, apoyo y quedadas (senderismo, tapas…).",
    },
  ],
  faqs: [
    {
      question: "¿Tengo que estar en forma para entrenar contigo?",
      answer:
        "¡Para nada! Recibo a todos los niveles. Me especializo en ayudarte a empezar y ganar movilidad, fuerza, resistencia y confianza poco a poco.",
    },
    {
      question: "¿Qué debo traer?",
      answer:
        "Poco: agua, toalla, ropa cómoda y energía. Puedes traer tu material, pero tendré extras disponibles.",
    },
    {
      question: "¿Hay prueba antes de comprometerme?",
      answer:
        "Ofrezco una consulta gratuita de 20 minutos online (o presencial si prefieres). En primavera/otoño, la primera sesión al aire libre es gratis si es tu primera vez conmigo.",
    },
    {
      question: "¿Debo comer antes o después de la sesión?",
      answer:
        "Respuesta corta: ¡ambas!\n\nComida ligera con carbohidratos y proteína 1–2 h antes para energía. Después, comida rica en proteína para recuperar y construir músculo.",
    },
    {
      question: "¿Cuál es tu horario?",
      answer:
        "Cambia según la temporada: primavera/otoño (exterior) vs verano/invierno (estudio). Consulta el calendario aquí. Respondo WhatsApp y correo en 24 h.",
      answerLink: { href: "/hours", label: "aquí" },
    },
    {
      question: "¿Puedo entrenar con un compañero?",
      answer:
        "¡Claro! Clases privadas para 2–4 personas y sesiones al aire libre más grandes en primavera/otoño (hasta 10). Ideal para entrenar con alguien y manteneros responsables.",
    },
    {
      question: "¿Ofreces coaching nutricional?",
      answer:
        "Estoy completando la certificación, pero tengo años de experiencia. No promuevo dietas de moda: planes sostenibles y realistas para tus objetivos.",
    },
  ],
  testimonials: [
    {
      name: "Sarah Johnson",
      role: "Miembro desde hace 2 años",
      content:
        "GUIRIFIT ha transformado mi camino fitness. Los entrenadores son increíbles y la comunidad muy solidaria.",
      rating: 5,
    },
    {
      name: "Mike Chen",
      role: "Miembro desde hace 1 año",
      content:
        "¡El mejor entrenamiento en la ciudad! Equipamiento top y horarios que encajan con mi vida.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Miembro desde hace 6 meses",
      content:
        "Me encanta la variedad de clases. Las sesiones HIIT son intensas y muy gratificantes. ¡Recomendado!",
      rating: 5,
    },
  ],
  successStories: [
    {
      name: "Jessica Martinez",
      age: 32,
      duration: "8 meses",
      result: "Perdió 20 kg",
      story:
        "Al principio dudaba, pero GUIRIFIT cambió mi vida. Entrenadores y comunidad me mantuvieron motivada.",
      beforeImage:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop&q=80",
      afterImage:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=600&fit=crop&q=80",
    },
    {
      name: "David Thompson",
      age: 28,
      duration: "6 meses",
      result: "Ganó 9 kg de músculo",
      story:
        "El programa de fuerza y la nutrición me ayudaron a lograr el físico que buscaba.",
      beforeImage:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=600&fit=crop&q=80",
      afterImage:
        "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&h=600&fit=crop&q=80",
    },
    {
      name: "Lisa Anderson",
      age: 35,
      duration: "1 año",
      result: "Completó su primer maratón",
      story:
        "De no correr a terminar un maratón: los programas de cardio y las clases me dieron resistencia y confianza.",
      beforeImage:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=600&fit=crop&q=80",
      afterImage:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop&q=80",
    },
  ],
  trainers: [
    {
      name: "Coach Shawn",
      role: "Entrenador de gimnasio y personal",
      specialization: "Fitness funcional e HIIT en circuito",
      experience: "Más de 25 años de experiencia fitness",
      bio: "Soy entrenador personal y de gimnasio certificado, especializado en ayudar a personas de todas las edades y niveles. He entrenado HIIT, HYROX, CrossFit, calistenia, TRX, kettlebells, circuitos, running, kickboxing muay thai y yoga. Actualmente completo la certificación en nutrición.",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&q=80",
      certificationIssuers: [
        {
          institute: "European Personal Training Institute (EPTI)",
          institutionShort: "EPTI",
          logo: "epti",
          certifications: [
            { name: "Master Gym Instructor" },
            { name: "Master Personal Trainer" },
            { name: "Kettlebell Trainer" },
            { name: "Suspension (TRX) Trainer" },
            { name: "Circuit Trainer" },
            { name: "Padwork & Boxing Trainer" },
            { name: "Outdoor Trainer" },
          ],
        },
        {
          institute: "CrossFit",
          institutionShort: "CrossFit",
          logo: "crossfit",
          certifications: [
            { name: "Level 1 Instructor", inProgress: true },
          ],
        },
        {
          institute: "National Academy of Sports Medicine (NASM)",
          institutionShort: "NASM",
          logo: "nasm",
          certifications: [{ name: "Nutrition Coach", inProgress: true }],
        },
      ] satisfies TrainerCertificationIssuer[],
    },
  ],
  history: [
    {
      year: "1998",
      title: "Mis primeros pasos",
      description:
        "Empecé cross y fuerza en el instituto y llevo obsesionado con el fitness desde entonces.",
    },
    {
      year: "2002",
      title: "Subiendo el listón",
      description:
        "Seguí aprendiendo sobre HIIT y técnica en levantamientos pesados para ganar fuerza.",
    },
    {
      year: "2008",
      title: "Competición",
      description:
        "Más enfoque en rendimiento y entrenamiento estructurado.",
    },
    {
      year: "2013",
      title: "Vida de oficina",
      description:
        "Equilibrar trabajo sedentario con entrenamiento constante.",
    },
    {
      year: "2022",
      title: "Volver a entrenar fuerte",
      description:
        "Retomé el entrenamiento intenso con nuevas metas y métodos.",
    },
    {
      year: "2026",
      title: "Pasión convertida en negocio",
      description:
        "Coach certificado ayudando a personas de todos los niveles con fitness funcional, HIIT, calistenia y más, mientras termino la certificación en nutrición.",
    },
  ],
  paymentOptions: {
    methods: [
      "Bizum",
      "Venmo",
      "PayPal",
      "Apple Pay",
      "Google Pay",
      "Transferencia bancaria",
    ],
    categories: [
      {
        title: "Coaching online",
        comingSoonNote: "Todas las opciones por definir",
        plans: [
          {
            type: "Sesión suelta",
            description: "Revisión puntual y ajuste del programa",
          },
          {
            type: "Mensual",
            description:
              "Plan personalizado con feedback semanal y mensajes",
          },
          {
            type: "Bloque 10 semanas",
            description: "Programa estructurado con revisiones de forma",
          },
          {
            type: "Anual",
            description: "Coaching remoto todo el año — consultar detalles",
          },
          {
            type: "Complemento",
            description: "Combinar con entrenamiento presencial (híbrido)",
          },
        ],
      },
    ],
    freeSeasonalClass: {
      title: "Clase grupal de temporada gratis",
      description:
        "¡Clientes nuevos pueden probar una clase de temporada gratis!",
    },
    freeConsultation: {
      title: "Consulta gratuita de 20 minutos",
      description: "Válida para GUIRIFIT y entrenamiento personal.",
    },
  },
  pricingFaqs: [
    {
      question: "¿Puedo cambiar o cancelar mi plan mensual en cualquier momento?",
      answer:
        "Sí, con una semana de aviso antes de fin de mes. Sin contratos a largo plazo.",
    },
    {
      question:
        "Si tengo GUIRIFIT o entrenamiento personal, ¿incluye clases al aire libre?",
      answer: "No, son opciones separadas.",
    },
    {
      question: "¿Puedo pagar con tarjeta?",
      answer: "De momento no, pero puede haber esa opción en el futuro.",
    },
  ],
  pricingSectionCopy: {
    guirifit: {
      title: "GUIRIFIT",
      subtitle: "Máx. 6 por clase • Entrenamiento funcional estilo HIIT",
    },
    personalTraining: {
      title: "Entrenamiento personal",
      subtitle:
        "1–4 personas • Tarifa base €30/sesión en individual • Descuentos por volumen hasta 18% • Mejores resultados juntos",
    },
    outdoor: {
      title: "Entrenamiento al aire libre (temporada)",
    },
    nutrition: {
      title: "Apoyo nutricional",
    },
    onlineCoaching: {
      title: "Coaching online",
      tbd: "Todas las opciones por definir",
    },
  },
};
