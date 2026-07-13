import connectDB from "@/lib/db";
import SiteSettings from "@/models/siteSettings";

export async function getSiteSettings() {
    await connectDB();
    const settings = await SiteSettings.getSingleton();

    return {
        siteName: settings.siteName,
        tagline: settings.tagline,
        email: settings.email,
        phone: settings.phone,
        address: settings.address,
        socials: {
            linkedin: settings.socials.linkedin,
            github: settings.socials.github,
            twitter: settings.socials.twitter,
            facebook: settings.socials.facebook,
        },
        seoDefaultTitle: settings.seoDefaultTitle,
        seoDefaultDescription: settings.seoDefaultDescription,
        ogImage: settings.ogImage,
        logo: settings.logo,
    };
}