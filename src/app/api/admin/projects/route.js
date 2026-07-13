import { auth } from "@/auth";
import connectDB from "@/lib/db";
import Project from "@/models/project";
import { projectSchema } from "@/lib/validations/projectSchema";

export async function GET() {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const projects = await Project.find().sort({ createdAt: -1 }).lean();

    return Response.json({ projects });
}

export async function POST(request) {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = projectSchema.safeParse(body);

    if (!parsed.success) {
        return Response.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
    }

    await connectDB();

    const existing = await Project.findOne({ slug: parsed.data.slug });
    if (existing) {
        return Response.json({ error: { slug: ["Slug already in use"] } }, { status: 400 });
    }

    const tagsArray = parsed.data.tags.split(",").map((t) => t.trim()).filter(Boolean);
    const project = await Project.create({ ...parsed.data, tags: tagsArray });

    return Response.json({ project }, { status: 201 });
}