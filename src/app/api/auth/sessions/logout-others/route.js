import { auth } from "@/auth";
import connectDB from "@/lib/db";
import AdminSession from "@/models/adminSession";

export async function POST() {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    await AdminSession.deleteMany({
        email: session.user.email,
        sessionId: { $ne: session.sessionId },
    });

    return Response.json({ success: true });
}