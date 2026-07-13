import mongoose from "mongoose";

const siteSettingsSchema = new mongoose.Schema(
    {
        siteName: { type: String, default: "Md Sakib Hossen" },
        tagline: { type: String, default: "Full Stack Web Developer" },
        email: { type: String, default: "" },
        phone: { type: String, default: "" },
        address: { type: String, default: "" },
        socials: {
            linkedin: { type: String, default: "" },
            github: { type: String, default: "" },
            twitter: { type: String, default: "" },
            facebook: { type: String, default: "" },
        },
        seoDefaultTitle: { type: String, default: "" },
        seoDefaultDescription: { type: String, default: "" },
        ogImage: { type: String, default: "" },
        logo: { type: String, default: "" },
    },
    { timestamps: true }
);

// Singleton pattern — always operate on the one settings document
siteSettingsSchema.statics.getSingleton = async function () {
    let settings = await this.findOne();
    if (!settings) {
        settings = await this.create({});
    }
    return settings;
};

export default mongoose.models.SiteSettings || mongoose.model("SiteSettings", siteSettingsSchema);