import { auth } from "@/auth";
import connectDB from "@/lib/db";
import AdminSession from "@/models/adminSession";

export async function GET() {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const sessions = await AdminSession.find({ email: session.user.email })
        .sort({ lastActive: -1 })
        .lean();

    const formatted = sessions.map((s) => ({
        sessionId: s.sessionId,
        userAgent: s.userAgent,
        createdAt: s.createdAt,
        lastActive: s.lastActive,
        isCurrent: s.sessionId === session.sessionId,
    }));

    return Response.json({ sessions: formatted });
}

export async function DELETE(request) {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const { sessionId } = await request.json();

    await connectDB();
    await AdminSession.deleteOne({ sessionId, email: session.user.email });

    return Response.json({ success: true });
}