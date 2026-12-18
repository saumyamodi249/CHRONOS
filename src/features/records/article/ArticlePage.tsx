import { ArticleProvider } from "../../../hooks/records";
import ArticleHero from "./ArticleHero";
import ArticleBody from "./ArticleBody";
import ArticleRelated from "./ArticleRelated";

export default function ArticlePage() {
  return (
    <ArticleProvider>
      <ArticleHero />
      <ArticleBody />
      <ArticleRelated />
    </ArticleProvider>
  );
}
