export type Region = "Africa" | "Asia" | "Europe" | "Americas" | "Middle East" | "Global";
export type Subject = "Politics" | "War" | "Religion" | "Science" | "Architecture" | "Culture" | "Exploration" | "Society";

export interface TimelineEvent {
  id: string;
  year: number; // negative = BCE
  approx?: boolean; // true when the commonly cited year is traditional or estimated
  title: string;
  region: Region;
  subject: Subject;
  wiki: string; // Wikipedia article used as the source for details
}

export const REGIONS: Region[] = ["Africa", "Asia", "Europe", "Americas", "Middle East", "Global"];
export const SUBJECTS: Subject[] = ["Politics", "War", "Religion", "Science", "Architecture", "Culture", "Exploration", "Society"];

/**
 * Small curated dataset. Years are the commonly cited ones; entries marked `approx`
 * are traditional or estimated dates. Each entry links to a Wikipedia article for details and sources.
 */
export const EVENTS: TimelineEvent[] = [
  { id: "narmer", year: -3100, approx: true, title: "Egypt unified under Narmer (traditional date)", region: "Africa", subject: "Politics", wiki: "Narmer" },
  { id: "indus", year: -2600, approx: true, title: "Indus Valley cities enter their mature phase", region: "Asia", subject: "Society", wiki: "Indus Valley Civilisation" },
  { id: "giza", year: -2560, approx: true, title: "Great Pyramid of Giza built", region: "Africa", subject: "Architecture", wiki: "Great Pyramid of Giza" },
  { id: "hammurabi", year: -1754, approx: true, title: "Code of Hammurabi", region: "Middle East", subject: "Politics", wiki: "Code of Hammurabi" },
  { id: "kadesh", year: -1274, approx: true, title: "Battle of Kadesh", region: "Middle East", subject: "War", wiki: "Battle of Kadesh" },
  { id: "olympics", year: -776, approx: true, title: "First Olympic Games (traditional date)", region: "Europe", subject: "Culture", wiki: "Ancient Olympic Games" },
  { id: "republic", year: -509, approx: true, title: "Roman Republic founded (traditional date)", region: "Europe", subject: "Politics", wiki: "Roman Republic" },
  { id: "marathon", year: -490, title: "Battle of Marathon", region: "Europe", subject: "War", wiki: "Battle of Marathon" },
  { id: "alexander", year: -323, title: "Death of Alexander the Great", region: "Middle East", subject: "Politics", wiki: "Alexander the Great" },
  { id: "ashoka", year: -268, approx: true, title: "Ashoka becomes emperor of the Maurya Empire", region: "Asia", subject: "Politics", wiki: "Ashoka" },
  { id: "qin", year: -221, title: "Qin Shi Huang unifies China", region: "Asia", subject: "Politics", wiki: "Qin Shi Huang" },
  { id: "caesar", year: -44, title: "Assassination of Julius Caesar", region: "Europe", subject: "Politics", wiki: "Assassination of Julius Caesar" },
  { id: "augustus", year: -27, title: "Augustus becomes first Roman emperor", region: "Europe", subject: "Politics", wiki: "Augustus" },
  { id: "vesuvius", year: 79, title: "Mount Vesuvius erupts and buries Pompeii", region: "Europe", subject: "Society", wiki: "Eruption of Mount Vesuvius in 79 AD" },
  { id: "colosseum", year: 80, title: "Colosseum inaugurated in Rome", region: "Europe", subject: "Architecture", wiki: "Colosseum" },
  { id: "maya", year: 250, approx: true, title: "Classic period of the Maya begins", region: "Americas", subject: "Culture", wiki: "Maya civilization" },
  { id: "milan", year: 313, title: "Edict of Milan", region: "Europe", subject: "Religion", wiki: "Edict of Milan" },
  { id: "westfall", year: 476, title: "Western Roman Empire ends", region: "Europe", subject: "Politics", wiki: "Fall of the Western Roman Empire" },
  { id: "hagia", year: 537, title: "Hagia Sophia completed", region: "Middle East", subject: "Architecture", wiki: "Hagia Sophia" },
  { id: "hijra", year: 622, title: "The Hijra to Medina", region: "Middle East", subject: "Religion", wiki: "Hijra (Islam)" },
  { id: "charlemagne", year: 800, title: "Charlemagne crowned emperor", region: "Europe", subject: "Politics", wiki: "Charlemagne" },
  { id: "borobudur", year: 800, approx: true, title: "Borobudur built in Java", region: "Asia", subject: "Architecture", wiki: "Borobudur" },
  { id: "hastings", year: 1066, title: "Battle of Hastings", region: "Europe", subject: "War", wiki: "Battle of Hastings" },
  { id: "angkor", year: 1150, approx: true, title: "Angkor Wat built", region: "Asia", subject: "Architecture", wiki: "Angkor Wat" },
  { id: "delhi", year: 1206, title: "Delhi Sultanate begins", region: "Asia", subject: "Politics", wiki: "Delhi Sultanate" },
  { id: "genghis", year: 1206, title: "Genghis Khan proclaimed ruler of the Mongols", region: "Asia", subject: "Politics", wiki: "Genghis Khan" },
  { id: "magna", year: 1215, title: "Magna Carta sealed", region: "Europe", subject: "Politics", wiki: "Magna Carta" },
  { id: "musa", year: 1324, approx: true, title: "Mansa Musa's pilgrimage to Mecca", region: "Africa", subject: "Culture", wiki: "Mansa Musa" },
  { id: "plague", year: 1347, title: "Black Death reaches Europe", region: "Europe", subject: "Society", wiki: "Black Death" },
  { id: "ahmedabad", year: 1411, title: "Ahmedabad founded by Ahmad Shah I", region: "Asia", subject: "Politics", wiki: "Ahmedabad" },
  { id: "jama", year: 1424, title: "Jama Masjid of Ahmedabad completed", region: "Asia", subject: "Architecture", wiki: "Jama Masjid, Ahmedabad" },
  { id: "gutenberg", year: 1440, approx: true, title: "Gutenberg develops the printing press", region: "Europe", subject: "Science", wiki: "Johannes Gutenberg" },
  { id: "machu", year: 1450, approx: true, title: "Machu Picchu built under the Inca", region: "Americas", subject: "Architecture", wiki: "Machu Picchu" },
  { id: "constantinople", year: 1453, title: "Fall of Constantinople", region: "Europe", subject: "War", wiki: "Fall of Constantinople" },
  { id: "columbus", year: 1492, title: "Columbus reaches the Americas", region: "Americas", subject: "Exploration", wiki: "Christopher Columbus" },
  { id: "gama", year: 1498, title: "Vasco da Gama reaches Calicut", region: "Asia", subject: "Exploration", wiki: "Vasco da Gama" },
  { id: "panipat", year: 1526, title: "First Battle of Panipat opens the Mughal era", region: "Asia", subject: "War", wiki: "First Battle of Panipat" },
  { id: "copernicus", year: 1543, title: "Copernicus publishes De revolutionibus", region: "Europe", subject: "Science", wiki: "Nicolaus Copernicus" },
  { id: "taj", year: 1632, title: "Construction of the Taj Mahal begins", region: "Asia", subject: "Architecture", wiki: "Taj Mahal" },
  { id: "principia", year: 1687, title: "Newton publishes the Principia", region: "Europe", subject: "Science", wiki: "Philosophiæ Naturalis Principia Mathematica" },
  { id: "plassey", year: 1757, title: "Battle of Plassey", region: "Asia", subject: "War", wiki: "Battle of Plassey" },
  { id: "us1776", year: 1776, title: "United States Declaration of Independence", region: "Americas", subject: "Politics", wiki: "United States Declaration of Independence" },
  { id: "french", year: 1789, title: "French Revolution begins", region: "Europe", subject: "Politics", wiki: "French Revolution" },
  { id: "haiti", year: 1804, title: "Haiti declares independence", region: "Americas", subject: "Politics", wiki: "Haitian Revolution" },
  { id: "1857", year: 1857, title: "Indian Rebellion of 1857", region: "Asia", subject: "War", wiki: "Indian Rebellion of 1857" },
  { id: "suez", year: 1869, title: "Suez Canal opens", region: "Africa", subject: "Science", wiki: "Suez Canal" },
  { id: "wright", year: 1903, title: "Wright brothers' first powered flight", region: "Americas", subject: "Science", wiki: "Wright brothers" },
  { id: "ww1", year: 1914, title: "First World War begins", region: "Global", subject: "War", wiki: "World War I" },
  { id: "russia", year: 1917, title: "Russian Revolution", region: "Europe", subject: "Politics", wiki: "Russian Revolution" },
  { id: "ww2", year: 1939, title: "Second World War begins", region: "Global", subject: "War", wiki: "World War II" },
  { id: "ww2end", year: 1945, title: "Second World War ends", region: "Global", subject: "War", wiki: "End of World War II in Asia" },
  { id: "india47", year: 1947, title: "India gains independence", region: "Asia", subject: "Politics", wiki: "Indian Independence Act 1947" },
  { id: "apollo", year: 1969, title: "Apollo 11 lands on the Moon", region: "Global", subject: "Science", wiki: "Apollo 11" },
  { id: "wall", year: 1989, title: "Fall of the Berlin Wall", region: "Europe", subject: "Politics", wiki: "Berlin Wall" },
];
