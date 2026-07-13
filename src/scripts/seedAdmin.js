import bcrypt from "bcryptjs";
import connectDB from "../lib/db.js";
import Admin from "../models/admin.js";

const email = process.argv[2];
const password = process.argv[3];
const name = process.argv[4] || "Md Sakib Hossen";

if (!email || !password) {
    console.log("Usage: node src/scripts/seedAdmin.js you@email.com yourPassword \"Your Name\"");
    process.exit(1);
}

await connectDB();

const existing = await Admin.findOne({ email });
if (existing) {
    console.log("Admin already exists for this email. Aborting to avoid overwrite.");
    process.exit(0);
}

const passwordHash = await bcrypt.hash(password, 12);
await Admin.create({ email, passwordHash, name });

console.log("Admin created in MongoDB:", email);
process.exit(0);