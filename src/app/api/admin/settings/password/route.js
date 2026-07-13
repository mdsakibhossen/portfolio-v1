import { auth } from "@/auth";
import connectDB from "@/lib/db";
import Admin from "@/models/admin";
import bcrypt from "bcryptjs";
import { passwordChangeSchema } from "@/lib/validations/settingsSchema";

export async function POST(request) {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = passwordChangeSchema.safeParse(body);

    if (!parsed.success) {
        return Response.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
    }

    await connectDB();
    const admin = await Admin.findOne({ email: session.user.email });
    if (!admin) return Response.json({ error: { currentPassword: ["Admin not found"] } }, { status: 404 });

    const valid = await bcrypt.compare(parsed.data.currentPassword, admin.passwordHash);
    if (!valid) {
        return Response.json({ error: { currentPassword: ["Current password is incorrect"] } }, { status: 400 });
    }

    admin.passwordHash = await bcrypt.hash(parsed.data.newPassword, 12);
    await admin.save();

    return Response.json({ success: true });
}