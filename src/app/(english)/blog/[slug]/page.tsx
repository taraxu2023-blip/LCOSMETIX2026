import { notFound } from "next/navigation";
import BlogView from "../../../../components/BlogView";
import { blogArticles, getBlogArticle } from "../../../../data/blog";
import { blogMetadata } from "../../../../lib/blog-content";
import "../../../blog.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return blogArticles.map(({ slug }) => ({ slug }));
}

async function resolveArticle(params: Props["params"]) {
  const article = getBlogArticle((await params).slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: Props) {
  return blogMetadata("en", await resolveArticle(params));
}

export default async function BlogArticlePage({ params }: Props) {
  return <BlogView locale="en" original={await resolveArticle(params)} />;
}
