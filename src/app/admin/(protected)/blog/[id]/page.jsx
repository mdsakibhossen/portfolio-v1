// src/app/admin/(protected)/blog/[id]/page.js
import connectDB from "@/lib/db";
import BlogPost from "@/models/blogPost";
import BlogForm from "@/components/admin/BlogForm";
import { notFound } from "next/navigation";

export default async function EditBlogPage({ params }) {
  const { id } = await params;
  await connectDB();
  const post = await BlogPost.findById(id).lean();

  if (!post) notFound();

  const initialData = {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    coverImage: post.coverImage,
    tags: post.tags.join(", "),
    published: post.published,
  };

  return <BlogForm initialData={initialData} postId={id} />;
}
