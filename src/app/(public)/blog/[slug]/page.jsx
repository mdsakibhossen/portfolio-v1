import { notFound } from "next/navigation";
import connectDB from "@/lib/db";
import BlogPost from "@/models/blogPost";
import BlogDetailContent from "@/components/sections/BlogDetailContent";
import { getSiteSettings } from "@/lib/getSiteSettings";

export async function generateStaticParams() {
  await connectDB();
  const posts = await BlogPost.find({ published: true }).select("slug").lean();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  await connectDB();
  const post = await BlogPost.findOne({ slug, published: true }).lean();

  if (!post) return {};

  const settings = await getSiteSettings();

  return {
    title: `${post.title} | ${settings.siteName}`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.createdAt,
      images: [post.coverImage || settings.ogImage].filter(Boolean),
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  await connectDB();
  const post = await BlogPost.findOne({ slug, published: true }).lean();

  if (!post) notFound();

  const formatted = {
    _id: post._id.toString(),
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    coverImage: post.coverImage,
    tags: post.tags,
    published: post.published,
    publishedAt: post.createdAt.toISOString(),
    readTime: "5 min read",
  };

  return <BlogDetailContent post={formatted} />;
}
