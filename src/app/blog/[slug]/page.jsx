import { notFound } from "next/navigation";
import { posts, getPostBySlug } from "@/lib/blogData";
import BlogDetailContent from "@/components/sections/BlogDetailContent";
// import BlogDetailContent from "@/components/sections/BlogDetailContent";

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) return {};

  return {
    title: `${post.title} | Md Sakib Hossen`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  return <BlogDetailContent post={post} />;
}
