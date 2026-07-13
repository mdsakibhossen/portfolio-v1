import mongoose from "mongoose";

const blogPostSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        excerpt: { type: String, required: true },
        content: { type: String, required: true },
        coverImage: { type: String, default: "" },
        tags: { type: [String], default: [] },
        published: { type: Boolean, default: true },
    },
    { timestamps: true }
);

export default mongoose.models.BlogPost || mongoose.model("BlogPost", blogPostSchema);