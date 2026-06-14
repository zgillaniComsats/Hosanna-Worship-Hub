import { Music, Baby, Users, BookOpen, Hand, HeartHandshake } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Ministry = {
  num: string;
  title: string;
  short: string;
  long: string;
  icon: LucideIcon;
};

export const ministries: Ministry[] = [
  {
    num: "01",
    title: "Alabanza y Adoración",
    short: "Música que eleva el corazón hacia Dios.",
    long: "Nuestro equipo de alabanza prepara cada servicio con oración y excelencia. Cantantes, músicos y técnicos trabajan juntos para crear un espacio donde la congregación pueda encontrarse con la presencia del Señor.",
    icon: Music,
  },
  {
    num: "02",
    title: "Ministerio Infantil",
    short: "Sembrando la Palabra en los más pequeños.",
    long: "Cada domingo los niños viven una experiencia diseñada para su edad: historias bíblicas, cantos, juegos y enseñanzas que siembran valores eternos en un ambiente seguro y lleno de alegría.",
    icon: Baby,
  },
  {
    num: "03",
    title: "Jóvenes",
    short: "Una generación apasionada por Cristo.",
    long: "Los viernes nuestros jóvenes se reúnen para alabar, estudiar la Palabra y compartir la vida. Creemos en una juventud valiente, auténtica y comprometida con el evangelio en su escuela, trabajo y familia.",
    icon: Users,
  },
  {
    num: "04",
    title: "Estudio Bíblico",
    short: "Profundizando en las Escrituras juntos.",
    long: "Los miércoles abrimos la Palabra en grupos pequeños para estudiar con calma, preguntar sin temor y aplicar las enseñanzas a la vida diaria. Una comunidad que crece en conocimiento y comunión.",
    icon: BookOpen,
  },
  {
    num: "05",
    title: "Oración e Intercesión",
    short: "Sostenemos a la iglesia en oración.",
    long: "Un equipo dedicado a interceder por la congregación, las familias, la ciudad y las naciones. Nos reunimos cada semana para clamar, escuchar y responder al llamado de Dios en oración.",
    icon: Hand,
  },
  {
    num: "06",
    title: "Servicio Comunitario",
    short: "Llevando el amor de Cristo a la ciudad.",
    long: "Salimos al encuentro de nuestra comunidad con despensas, jornadas médicas, apoyo escolar y obras de misericordia. La fe que confesamos se expresa en manos que sirven al prójimo.",
    icon: HeartHandshake,
  },
];
