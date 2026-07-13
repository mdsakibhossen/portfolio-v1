import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import connectDB from "@/lib/db";
import AdminSession from "@/models/adminSession";

export const { handlers, signIn, signOut, auth } = NextAuth({
    session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
    providers: [
        Credentials({
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials, req) {
                const { email, password } = credentials;

                if (email !== process.env.ADMIN_EMAIL) return null;

                const storedHash = Buffer.from(process.env.ADMIN_PASSWORD_HASH_B64, "base64").toString("utf-8");
                const valid = await bcrypt.compare(password, storedHash);
                if (!valid) return null;

                await connectDB();
                const sessionId = randomUUID();
                const userAgent = req?.headers?.get?.("user-agent") || "Unknown device";

                await AdminSession.create({ sessionId, email, userAgent });

                return { id: sessionId, email, name: "Md Sakib Hossen", sessionId };
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.sessionId = user.sessionId;
                token.email = user.email;
                token.name = user.name;
            }

            if (token.sessionId) {
                await connectDB();
                const session = await AdminSession.findOne({ sessionId: token.sessionId });

                if (!session) {
                    return {};
                }

                session.lastActive = new Date();
                await session.save();
            }

            return token;
        },
        async session({ session, token }) {
            if (!token?.sessionId) return null;
            session.user.email = token.email;
            session.user.name = token.name;
            session.sessionId = token.sessionId;
            return session;
        },
    },
    pages: {
        signIn: "/admin/login",
    },
});