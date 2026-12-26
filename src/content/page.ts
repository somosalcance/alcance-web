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
    { href: "#como-trabajo", label: "Cómo trabajo" },
    { href: "#quien-soy", label: "Quién soy" },
    { href: "#preguntas", label: "Preguntas" },
  ],
};

export const hero = {
  title: "Tu consultorio responde aunque estés atendiendo.",
  lead: "En Alcance creo webs, turnos online y respuestas automáticas para consultorios odontológicos de Salta.",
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
  title: "Cómo trabajo",
  steps: [
    { title: "Me contás", text: "Hacés la autoevaluación o me escribís." },
    {
      title: "Te propongo",
      text: "Por escrito: qué incluye, cuánto cuesta y cuánto tarda.",
    },
    { title: "Lo armo", text: "Nada se publica sin tu aprobación." },
    { title: "Arranca", text: "Te muestro cómo usarlo." },
  ],
};

export const about = {
  title: "Quién soy",
  paragraphs: [
    "Soy Álvaro Condorí, desarrollador web de Salta. Alcance es mi proyecto: armo webs, turnos online y respuestas automáticas para consultorios odontológicos.",
    "Revisé 19 consultorios de Salta en Google Maps en diciembre de 2026, y 13 no mostraban web propia en su ficha. Quiero ayudar a que ningún paciente quede sin respuesta.",
  ],
};

export const faq = {
  title: "Preguntas frecuentes",
  items: [
    {
      question: "¿Cuánto cuesta?",
      answer:
        "Depende de los servicios que elijas. Vas a tener el precio por escrito antes de decidir.",
    },
    {
      question: "¿Cuánto tarda?",
      answer:
        "El plazo figura en la propuesta y depende también de cuándo me pases los datos.",
    },
    {
      question: "¿Reemplaza a mi secretaria?",
      answer:
        "No. Se ocupa de lo repetitivo, como pasar horarios o confirmar turnos. Las urgencias y el trato con cada paciente siguen en manos de una persona.",
    },
    {
      question: "¿Qué pasa con los datos de los pacientes?",
      answer:
        "Los turnos se gestionan en la cuenta de tu consultorio. Se piden solo los datos necesarios para el turno, sin información clínica. Los ven las personas que vos autorices, y vos decidís cuándo borrarlos. Accedo solo para configurar o dar soporte, con tu permiso.",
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
