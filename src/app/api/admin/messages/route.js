import { auth } from "@/auth";
import connectDB from "@/lib/db";
import Message from "@/models/message";

export async function GET() {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const messages = await Message.find().sort({ createdAt: -1 }).lean();

    const formatted = messages.map((m) => ({
        _id: m._id.toString(),
        name: m.name,
        email: m.email,
        message: m.message,
        read: m.read || false,
        createdAt: m.createdAt.toISOString(),
    }));

    return Response.json({ messages: formatted });
}