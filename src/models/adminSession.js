import mongoose from "mongoose";

const adminSessionSchema = new mongoose.Schema({
    sessionId: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    userAgent: { type: String, default: "Unknown device" },
    createdAt: { type: Date, default: Date.now },
    lastActive: { type: Date, default: Date.now },
});

export default mongoose.models.AdminSession || mongoose.model("AdminSession", adminSessionSchema);