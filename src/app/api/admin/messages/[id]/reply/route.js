import { auth } from "@/auth";
import connectDB from "@/lib/db";
import Message from "@/models/message";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request, { params }) {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const { replyText } = await request.json();

    if (!replyText || !replyText.trim()) {
        return Response.json({ error: "Reply cannot be empty" }, { status: 400 });
    }

    await connectDB();
    const original = await Message.findById(id);
    if (!original) return Response.json({ error: "Not found" }, { status: 404 });

    const result = await resend.emails.send({
        from: "Md Sakib Hossen <onboarding@resend.dev>",
        to: original.email,
        subject: `Re: Your message to Md Sakib Hossen`,
        html: `
      <div style="font-family: sans-serif; line-height: 1.6;">
        <p>Hi ${original.name},</p>
        <p>${replyText.replace(/\n/g, "<br/>")}</p>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;" />
        <p style="color: #888; font-size: 13px;">Your original message: "${original.message}"</p>
      </div>
    `,
    });

    if (result.error) {
        console.error("[Resend] Reply failed:", result.error);
        return Response.json({ error: result.error.message || "Failed to send" }, { status: 500 });
    }

    return Response.json({ success: true, id: result.data?.id });
}