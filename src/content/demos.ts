// Invented data. Every demo is labelled "Ejemplo" on the page.

export const websiteDemo = {
  address: "loslapachos.ejemplo",
  name: "Los Lapachos",
  menu: ["Tratamientos", "Horarios", "Contacto"],
  headline: "Odontología para toda la familia",
  action: "Reservar un turno",
  hours: "Lunes a viernes, 9 a 13 y 16 a 20",
  street: "Calle Inventada 123, Salta",
};

export const bookingDemo = {
  treatment: "Limpieza",
  duration: "45 minutos",
  month: "Enero 2027",
  dayLegend: "Día",
  timeLegend: "Horarios libres",
  days: [
    {
      short: "Lun",
      number: 11,
      value: "lunes 11",
      times: ["9:00", "10:30", "17:30"],
    },
    {
      short: "Mar",
      number: 12,
      value: "martes 12",
      times: ["11:15", "16:00", "18:15"],
    },
    {
      short: "Mié",
      number: 13,
      value: "miércoles 13",
      times: ["9:45", "12:00", "19:00"],
    },
    {
      short: "Jue",
      number: 14,
      value: "jueves 14",
      times: ["9:45", "11:15", "16:45"],
    },
    {
      short: "Vie",
      number: 15,
      value: "viernes 15",
      times: ["10:30", "12:00", "16:00"],
    },
  ],
  initialDay: "jueves 14",
  initialTime: "16:45",
  action: "Reservar turno",
  note: "El paciente recibe la confirmación y vos lo ves en tu agenda.",
};

export function bookingConfirmation(day: string, time: string): string {
  return `Turno de ejemplo reservado: ${day} a las ${time}.`;
}

export interface ChatEntry {
  from: "patient" | "auto" | "person" | "handoff";
  author?: string;
  text: string;
}

export const chatDemo: ChatEntry[] = [
  { from: "patient", author: "Paciente", text: "Hola, ¿atienden los sábados?" },
  {
    from: "auto",
    author: "Respuesta automática",
    text: "¡Hola! Atendemos de lunes a viernes, de 9 a 13 y de 16 a 20.",
  },
  {
    from: "patient",
    author: "Paciente",
    text: "Me duele una muela desde ayer",
  },
  {
    from: "auto",
    author: "Respuesta automática",
    text: "Ya le aviso al consultorio para que te conteste una persona.",
  },
  { from: "handoff", text: "Marta tomó la conversación" },
  {
    from: "person",
    author: "Marta, del consultorio",
    text: "Hola, contame un poco más y te busco un lugar.",
  },
];
