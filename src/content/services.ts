export interface Service {
  id: "web" | "turnos" | "respuestas";
  name: string;
  summary: string;
  demoLabel: string;
  included: string[];
  excluded: string[];
  needed: string[];
}

export const servicesHeading = "Servicios";

export const serviceDetails = {
  toggle: "Qué incluye, qué no y qué necesito",
  included: "Incluye",
  excluded: "No incluye",
  needed: "Necesito de vos",
};

export const webService: Service = {
  id: "web",
  name: "Web para tu consultorio",
  summary:
    "Qué hacés, dónde estás y cuándo atendés. Con tu estilo, no con una plantilla.",
  demoLabel: "Ejemplo: consultorio y datos inventados",
  included: [
    "Tratamientos, horarios, dirección y contacto",
    "Diseño para celular y computadora",
    "Revisión de tu ficha de Google",
  ],
  excluded: ["Publicidad paga", "Manejo de redes sociales", "Sesión de fotos"],
  needed: [
    "Datos y horarios al día",
    "Lista de tratamientos",
    "Fotos, si tenés",
    "Acceso a tu ficha de Google",
  ],
};

export const bookingService: Service = {
  id: "turnos",
  name: "Turnos online",
  summary:
    "Tus pacientes eligen día y hora sin llamar. Vos decidís qué horarios se ofrecen.",
  demoLabel: "Ejemplo: probalo, no reserva nada real",
  included: [
    "Agenda con tus días y horarios",
    "Confirmación al paciente",
    "Recordatorio antes del turno",
    "Cancelación que libera el horario",
  ],
  excluded: ["Historia clínica", "Cobro de consultas"],
  needed: [
    "Días y horarios de cada profesional",
    "Duración de cada consulta",
    "Una persona que revise la agenda",
  ],
};

export const repliesService: Service = {
  id: "respuestas",
  name: "Respuestas automáticas",
  summary:
    "En Instagram y WhatsApp, lo que se repite se contesta solo, con textos que vos aprobás. Lo demás pasa a una persona.",
  demoLabel: "Ejemplo: conversación inventada",
  included: [
    "Respuestas en Instagram o WhatsApp sobre horarios, dirección y tratamientos",
    "Enlace para reservar, si usás turnos online",
    "Aviso cuando tiene que contestar una persona",
  ],
  excluded: [
    "Diagnósticos ni indicaciones médicas",
    "Atención de urgencias",
    "Respuestas que no hayas aprobado",
  ],
  needed: [
    "Las preguntas que más te hacen",
    "Tu aprobación de cada respuesta",
    "Una persona que siga las conversaciones",
    "Un número del consultorio, si querés usar WhatsApp",
    "Tu autorización de acceso a Instagram o WhatsApp, que se define con cada consultorio. Nunca pido contraseñas por chat.",
  ],
};

export const services: Service[] = [webService, bookingService, repliesService];
