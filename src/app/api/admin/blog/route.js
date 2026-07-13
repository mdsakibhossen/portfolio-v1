import { auth } from "@/auth";
import connectDB from "@/lib/db";
import BlogPost from "@/models/blogPost";
import { blogSchema } from "@/lib/validations/blogSchema";

export async function GET() {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const posts = await BlogPost.find().sort({ createdAt: -1 }).lean();

    return Response.json({ posts });
}

export async function POST(request) {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = blogSchema.safeParse(body);

    if (!parsed.success) {
        return Response.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
    }

    await connectDB();

    const existing = await BlogPost.findOne({ slug: parsed.data.slug });
    if (existing) {
        return Response.json({ error: { slug: ["Slug already in use"] } }, { status: 400 });
    }

    const tagsArray = parsed.data.tags.split(",").map((t) => t.trim()).filter(Boolean);
    const post = await BlogPost.create({ ...parsed.data, tags: tagsArray });

    return Response.json({ post }, { status: 201 });
}