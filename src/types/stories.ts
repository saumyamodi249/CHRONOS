export interface StoryChapter {
  heading: string;
  wiki: string;
}

export interface Story {
  slug: string;
  title: string;
  category: string;
  deck: string;
  cover: string;
  chapters: StoryChapter[];
}
