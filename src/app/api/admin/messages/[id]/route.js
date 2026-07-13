import { auth } from "@/auth";
import connectDB from "@/lib/db";
import Message from "@/models/message";

export async function PATCH(request, { params }) {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const body = await request.json();

    await connectDB();
    const message = await Message.findByIdAndUpdate(
        id,
        { read: body.read },
        { new: true }
    );

    if (!message) return Response.json({ error: "Not found" }, { status: 404 });

    return Response.json({ success: true });
}

export async function DELETE(request, { params }) {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    await connectDB();
    await Message.findByIdAndDelete(id);

    return Response.json({ success: true });
}