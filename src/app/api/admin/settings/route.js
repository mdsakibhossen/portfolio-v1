import { auth } from "@/auth";
import connectDB from "@/lib/db";
import SiteSettings from "@/models/siteSettings";
import { siteSettingsSchema } from "@/lib/validations/settingsSchema";

export async function GET() {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const settings = await SiteSettings.getSingleton();

    return Response.json({
        settings: {
            siteName: settings.siteName,
            tagline: settings.tagline,
            email: settings.email,
            phone: settings.phone,
            address: settings.address,
            linkedin: settings.socials.linkedin,
            github: settings.socials.github,
            twitter: settings.socials.twitter,
            facebook: settings.socials.facebook,
            seoDefaultTitle: settings.seoDefaultTitle,
            seoDefaultDescription: settings.seoDefaultDescription,
            ogImage: settings.ogImage,
            logo: settings.logo,
        },
    });
}

export async function PUT(request) {
    const session = await auth();
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = siteSettingsSchema.safeParse(body);

    if (!parsed.success) {
        return Response.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
    }

    await connectDB();
    const settings = await SiteSettings.getSingleton();

    const { linkedin, github, twitter, facebook, ...rest } = parsed.data;

    Object.assign(settings, rest);
    settings.socials = { linkedin, github, twitter, facebook };
    await settings.save();

    return Response.json({ success: true });
}