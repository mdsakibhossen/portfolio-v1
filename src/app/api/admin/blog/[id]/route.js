import { auth } from "@/auth";
import connectDB from "@/lib/db";
import BlogPost from "@/models/blogPost";
import { blogSchema } from "@/lib/validations/blogSchema";

export async function GET(request, { params }) {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    await connectDB();
    const post = await BlogPost.findById(id).lean();

    if (!post) return Response.json({ error: "Not found" }, { status: 404 });

    return Response.json({ post });
}

export async function PUT(request, { params }) {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const body = await request.json();
    const parsed = blogSchema.safeParse(body);

    if (!parsed.success) {
        return Response.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
    }

    await connectDB();

    const duplicate = await BlogPost.findOne({ slug: parsed.data.slug, _id: { $ne: id } });
    if (duplicate) {
        return Response.json({ error: { slug: ["Slug already in use"] } }, { status: 400 });
    }

    const tagsArray = parsed.data.tags.split(",").map((t) => t.trim()).filter(Boolean);
    const post = await BlogPost.findByIdAndUpdate(id, { ...parsed.data, tags: tagsArray }, { new: true });

    if (!post) return Response.json({ error: "Not found" }, { status: 404 });

    return Response.json({ post });
}

export async function DELETE(request, { params }) {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    await connectDB();
    await BlogPost.findByIdAndDelete(id);

    return Response.json({ success: true });
}