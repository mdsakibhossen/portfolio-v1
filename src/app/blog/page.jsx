import BlogListContent from "@/components/sections/BlogListContent";
import { posts } from "@/lib/blogData";

export const metadata = {
  title: "Blog | Md Sakib Hossen",
  description: "Articles on web development, animation, design, and SEO.",
};

export default function BlogPage() {
  return <BlogListContent posts={posts} />;
}
