export const site = {
  name: "Alcance",
  title:
    "Alcance: webs, turnos online y respuestas automáticas para consultorios odontológicos de Salta",
};

export const links = {
  assessment: {
    href: "https://agcondori95.github.io/alcance-autoevaluacion/",
    label: "Hacer la autoevaluación",
  },
  instagram: {
    href: "https://ig.me/m/somosalcance.web",
    label: "Escribir por Instagram",
  },
};

export const instagramProfile = "https://www.instagram.com/somosalcance.web/";

export const header = {
  skipLink: "Ir al contenido",
  logoLabel: "Alcance, inicio",
  menuLabel: "Secciones",
  menu: [
    { href: "#servicios", label: "Servicios" },
    { href: "#como-trabajamos", label: "Cómo trabajamos" },
    { href: "#quienes-somos", label: "Quiénes somos" },
    { href: "#preguntas", label: "Preguntas" },
  ],
};

export const hero = {
  title: "Tu consultorio responde aunque estés atendiendo.",
  lead: "Alcance crea webs, turnos online y respuestas automáticas para consultorios odontológicos de Salta.",
  chat: {
    question: "¿Tienen turno el jueves?",
    answer: "Sí, a las 9:45 o a las 16:45.",
    confirmation: "Turno reservado: jueves 16:45",
    label: "Ejemplo de conversación",
  },
};

export const problem = {
  title: "Lo que se pierde mientras atendés",
  messages: {
    title: "Mensajes sin responder",
    text: "Quien no recibe respuesta puede escribirle a otro.",
    sample: [
      { text: "¿Hacen ortodoncia?", unread: 2 },
      { text: "Hola, quiero un turno", unread: 1 },
      { text: "¿Están abiertos?", unread: 3 },
    ],
  },
  absences: {
    title: "Ausencias",
    text: "El sillón queda vacío y ya es tarde para ofrecer ese horario.",
    sample: [
      { text: "Control", time: "15:15", missed: false },
      { text: "No vino", time: "16:00", missed: true },
      { text: "Limpieza", time: "16:45", missed: false },
    ],
  },
  listing: {
    title: "Datos viejos en Google",
    text: "Te encuentran, pero no logran comunicarse.",
    sample: {
      name: "Tu consultorio",
      hours: "Abierto hasta las 13",
      phone: "Teléfono anterior",
    },
  },
};

export const method = {
  title: "Cómo trabajamos",
  steps: [
    { title: "Nos contás", text: "Hacés la autoevaluación o nos escribís." },
    {
      title: "Te proponemos",
      text: "Por escrito: qué incluye, cuánto cuesta y cuánto tarda.",
    },
    { title: "Lo armamos", text: "Nada se publica sin tu aprobación." },
    {
      title: "Arranca",
      text: "Te mostramos cómo usarlo. [COMPLETAR: soporte posterior]",
    },
  ],
};

export const about = {
  title: "Quiénes somos",
  photo: "[COMPLETAR: foto del equipo]",
  paragraphs: [
    "[COMPLETAR: nombres y qué hace cada uno]",
    "[COMPLETAR: por qué trabajan con consultorios odontológicos]",
    "Trabajamos en Salta, Argentina.",
  ],
};

export const faq = {
  title: "Preguntas frecuentes",
  items: [
    {
      question: "¿Cuánto cuesta?",
      answer:
        "Depende de los servicios que elijas. Vas a tener el precio por escrito antes de decidir. [COMPLETAR: precios o forma de pago]",
    },
    {
      question: "¿Cuánto tarda?",
      answer:
        "El plazo figura en la propuesta y depende también de cuándo nos pases los datos. [COMPLETAR: plazo de cada servicio]",
    },
    {
      question: "¿Reemplaza a mi secretaria?",
      answer:
        "No. Se ocupa de lo repetitivo, como pasar horarios o confirmar turnos. Las urgencias y el trato con cada paciente siguen en manos de una persona.",
    },
    {
      question: "¿Qué pasa con los datos de los pacientes?",
      answer:
        "Para reservar se piden solo los datos necesarios, y las respuestas automáticas no piden información clínica. [COMPLETAR: dónde se guardan, quién accede y por cuánto tiempo]",
    },
  ],
};

export const closing = {
  title: "Empezá con seis preguntas",
  text: "La autoevaluación es gratis, no pide datos y no guarda tus respuestas.",
};

export const footer = {
  text: "Alcance. Salta, Argentina.",
  instagram: "Instagram: @somosalcance.web",
};

export const notFound = {
  title: "Esta página no existe",
  text: "Puede que el enlace esté mal escrito o que la página ya no esté.",
  action: "Ir al inicio",
};
