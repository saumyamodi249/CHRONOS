export interface StoryChapter { heading: string; wiki: string }
export interface Story {
  slug: string;
  title: string;
  category: string;
  deck: string;
  cover: string; // Wikipedia article whose lead image is used
  chapters: StoryChapter[];
}

/** Story framing is editorial; every chapter's text and image is fetched live from Wikipedia. */
export const STORIES: Story[] = [
  {
    slug: "stones-that-built-eternity", title: "The stones that built eternity", category: "Architecture",
    deck: "Six buildings, six civilizations, and the ambitions that raised them.", cover: "Great Pyramid of Giza",
    chapters: [
      { heading: "The pyramid that outlasted an age", wiki: "Great Pyramid of Giza" },
      { heading: "A temple above Athens", wiki: "Parthenon" },
      { heading: "An arena for the empire", wiki: "Colosseum" },
      { heading: "A dome that changed building", wiki: "Hagia Sophia" },
      { heading: "A temple city in the forest", wiki: "Angkor Wat" },
      { heading: "A tomb in white marble", wiki: "Taj Mahal" },
    ],
  },
  {
    slug: "empires-of-the-subcontinent", title: "Empires of the Indian subcontinent", category: "Civilization",
    deck: "From the first cities to the great imperial courts.", cover: "Mughal Empire",
    chapters: [
      { heading: "The first cities", wiki: "Indus Valley Civilisation" },
      { heading: "An empire that spanned the subcontinent", wiki: "Maurya Empire" },
      { heading: "A classical age", wiki: "Gupta Empire" },
      { heading: "Sultans in Delhi", wiki: "Delhi Sultanate" },
      { heading: "The Mughal court", wiki: "Mughal Empire" },
    ],
  },
  {
    slug: "cities-lost-and-found", title: "Cities lost and found", category: "Archaeology",
    deck: "Places that disappeared from the map and the people who uncovered them.", cover: "Pompeii",
    chapters: [
      { heading: "Troy", wiki: "Troy" },
      { heading: "Pompeii", wiki: "Pompeii" },
      { heading: "Mohenjo-daro", wiki: "Mohenjo-daro" },
      { heading: "Petra", wiki: "Petra" },
      { heading: "Tikal", wiki: "Tikal" },
      { heading: "Vijayanagara and Hampi", wiki: "Hampi" },
    ],
  },
  {
    slug: "ideas-that-changed-the-world", title: "Ideas that changed the world", category: "Inventions",
    deck: "Writing, print, science and steam: the tools that rebuilt daily life.", cover: "Printing press",
    chapters: [
      { heading: "Writing in clay", wiki: "Cuneiform" },
      { heading: "Words multiplied", wiki: "Printing press" },
      { heading: "A new way to know", wiki: "Scientific Revolution" },
      { heading: "Power from steam", wiki: "Steam engine" },
      { heading: "A world remade", wiki: "Industrial Revolution" },
    ],
  },
  {
    slug: "revolutions", title: "Revolutions", category: "Wars and revolutions",
    deck: "Moments when whole political orders were overturned.", cover: "French Revolution",
    chapters: [
      { heading: "The American Revolution", wiki: "American Revolution" },
      { heading: "The French Revolution", wiki: "French Revolution" },
      { heading: "The Haitian Revolution", wiki: "Haitian Revolution" },
      { heading: "The Russian Revolution", wiki: "Russian Revolution" },
      { heading: "The Indian independence movement", wiki: "Indian independence movement" },
    ],
  },
  {
    slug: "voices-from-the-past", title: "Voices from the past", category: "Personalities",
    deck: "Rulers, thinkers and scientists who left a mark on their times.", cover: "Leonardo da Vinci",
    chapters: [
      { heading: "Ashoka", wiki: "Ashoka" },
      { heading: "Cleopatra", wiki: "Cleopatra" },
      { heading: "Genghis Khan", wiki: "Genghis Khan" },
      { heading: "Akbar", wiki: "Akbar" },
      { heading: "Leonardo da Vinci", wiki: "Leonardo da Vinci" },
      { heading: "Marie Curie", wiki: "Marie Curie" },
    ],
  },
  {
    slug: "art-as-evidence", title: "Art as evidence", category: "Art and culture",
    deck: "What paintings, sculptures and caves tell us about the people who made them.", cover: "Lascaux",
    chapters: [
      { heading: "Paintings in the dark", wiki: "Lascaux" },
      { heading: "An army of clay", wiki: "Terracotta Army" },
      { heading: "Caves of Ajanta", wiki: "Ajanta Caves" },
      { heading: "The Renaissance portrait", wiki: "Mona Lisa" },
      { heading: "A wave from Edo-period Japan", wiki: "The Great Wave off Kanagawa" },
    ],
  },
];
export const getStory = (slug?: string) => STORIES.find((s) => s.slug === slug);
