import { auth } from "@/auth";
import connectDB from "@/lib/db";
import Project from "@/models/project";
import { projectSchema } from "@/lib/validations/projectSchema";

export async function GET(request, { params }) {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    await connectDB();
    const project = await Project.findById(id).lean();

    if (!project) return Response.json({ error: "Not found" }, { status: 404 });

    return Response.json({ project });
}

export async function PUT(request, { params }) {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const body = await request.json();
    const parsed = projectSchema.safeParse(body);

    if (!parsed.success) {
        return Response.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
    }

    await connectDB();

    const duplicate = await Project.findOne({ slug: parsed.data.slug, _id: { $ne: id } });
    if (duplicate) {
        return Response.json({ error: { slug: ["Slug already in use"] } }, { status: 400 });
    }

    const tagsArray = parsed.data.tags.split(",").map((t) => t.trim()).filter(Boolean);
    const project = await Project.findByIdAndUpdate(
        id,
        { ...parsed.data, tags: tagsArray },
        { new: true }
    );

    if (!project) return Response.json({ error: "Not found" }, { status: 404 });

    return Response.json({ project });
}

export async function DELETE(request, { params }) {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    await connectDB();
    await Project.findByIdAndDelete(id);

    return Response.json({ success: true });
}