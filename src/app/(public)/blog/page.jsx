import connectDB from "@/lib/db";
import BlogPost from "@/models/blogPost";
import BlogListContent from "@/components/sections/BlogListContent";

export const metadata = {
  title: "Blog | Md Sakib Hossen",
  description: "Articles on web development, animation, design, and SEO.",
};

export default async function BlogPage() {
  await connectDB();
  const posts = await BlogPost.find({ published: true })
    .sort({ createdAt: -1 })
    .lean();

 const formatted = posts.map((post) => ({
   _id: post._id.toString(),
   title: post.title,
   slug: post.slug,
   excerpt: post.excerpt,
   coverImage: post.coverImage,
   tags: post.tags,
   publishedAt: post.createdAt.toISOString(),
   readTime: "5 min read",
 }));

  return <BlogListContent posts={formatted} />;
}
