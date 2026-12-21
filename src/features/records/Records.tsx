import ArticlePage from "./article/ArticlePage";
import ArtifactPage from "./artifact/ArtifactPage";

export default function Records({ type }: { type: "article" | "artifact" }) {
  return type === "article" ? <ArticlePage /> : <ArtifactPage />;
}
