import BlogView from "../../../components/BlogView";
import { blogMetadata } from "../../../lib/blog-content";
import "../../blog.css";

export const metadata = blogMetadata("en");

export default function BlogPage() {
  return <BlogView locale="en" />;
}
