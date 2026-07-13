import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        category: { type: String, required: true },
        description: { type: String, required: true },
        fullDescription: { type: String, required: true },
        tags: { type: [String], default: [] },
        liveUrl: { type: String, default: "" },
        sourceUrl: { type: String, default: "" },
        coverImage: { type: String, default: "" },
        featured: { type: Boolean, default: false },
    },
    { timestamps: true }
);

export default mongoose.models.Project || mongoose.model("Project", projectSchema);