import bcrypt from "bcryptjs";

const password = process.argv[2];

if (!password) {
    console.log("Usage: node src/scripts/hashPassword.js yourPassword");
    process.exit(1);
}

const hash = await bcrypt.hash(password, 12);
const encoded = Buffer.from(hash, "utf-8").toString("base64");

console.log("Add this to .env.local as ADMIN_PASSWORD_HASH_B64:");
console.log(encoded);