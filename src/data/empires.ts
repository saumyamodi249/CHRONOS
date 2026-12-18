import type { Empire, EmpireEra } from "../types/empire-and-kingdom";

export const EMPIRES: Empire[] = [
  { title: "Ancient Egypt", era: "Ancient", region: "North Africa", span: "3100 – 30 BCE" },
  { title: "Achaemenid Empire", era: "Ancient", region: "Persia", span: "550 – 330 BCE" },
  { title: "Maurya Empire", era: "Ancient", region: "South Asia", span: "322 – 185 BCE" },
  { title: "Han dynasty", era: "Ancient", region: "East Asia", span: "202 BCE – 220 CE" },
  { title: "Roman Empire", era: "Ancient", region: "Mediterranean", span: "27 BCE – 476 CE" },
  { title: "Maya civilization", era: "Ancient", region: "Mesoamerica", span: "2000 BCE – 1697 CE" },
  { title: "Byzantine Empire", era: "Medieval", region: "Eastern Mediterranean", span: "330 – 1453 CE" },
  { title: "Tang dynasty", era: "Medieval", region: "East Asia", span: "618 – 907 CE" },
  { title: "Khmer Empire", era: "Medieval", region: "Southeast Asia", span: "802 – 1431 CE" },
  { title: "Chola dynasty", era: "Medieval", region: "South India", span: "300 BCE – 1279 CE" },
  { title: "Mongol Empire", era: "Medieval", region: "Eurasia", span: "1206 – 1368 CE" },
  { title: "Mali Empire", era: "Medieval", region: "West Africa", span: "1235 – 1670 CE" },
  { title: "Ottoman Empire", era: "Early Modern", region: "Anatolia & Balkans", span: "1299 – 1922 CE" },
  { title: "Ming dynasty", era: "Early Modern", region: "East Asia", span: "1368 – 1644 CE" },
  { title: "Inca Empire", era: "Early Modern", region: "Andes", span: "1438 – 1533 CE" },
  { title: "Spanish Empire", era: "Early Modern", region: "Iberia & Americas", span: "1492 – 1976 CE" },
  { title: "Mughal Empire", era: "Early Modern", region: "South Asia", span: "1526 – 1857 CE" },
  { title: "Tokugawa shogunate", era: "Early Modern", region: "Japan", span: "1603 – 1868 CE" },
];

export const EMPIRE_ERAS: { id: EmpireEra; label: string }[] = [
  { id: "all", label: "All eras" },
  { id: "Ancient", label: "Ancient" },
  { id: "Medieval", label: "Medieval" },
  { id: "Early Modern", label: "Early Modern" },
];
