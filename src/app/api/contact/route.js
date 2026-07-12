import connectDB from "@/lib/db";
import Message from "@/models/message";
import { contactSchema } from "@/lib/validations/contactSchema";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
    try {
        const body = await request.json();
        const parsed = contactSchema.safeParse(body);

        if (!parsed.success) {
            return Response.json(
                { error: parsed.error.flatten().fieldErrors },
                { status: 400 }
            );
        }

        const { name, email, message } = parsed.data;

        await connectDB();
        const newMessage = await Message.create(parsed.data);

        await resend.emails.send({
            from: "Portfolio Contact <onboarding@resend.dev>",
            to: process.env.CONTACT_RECEIVER_EMAIL,
            replyTo: email,
            subject: `New message from ${name}`,
            html: `
        <div style="font-family: sans-serif; line-height: 1.6;">
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, "<br/>")}</p>
        </div>
      `,
        });

        return Response.json({ success: true, id: newMessage._id }, { status: 201 });
    } catch (error) {
        return Response.json({ error: "Something went wrong" }, { status: 500 });
    }
}