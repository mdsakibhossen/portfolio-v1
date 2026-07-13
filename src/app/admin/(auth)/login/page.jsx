import LoginForm from "@/components/admin/LoginForm";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const session = await auth();
  if (session) redirect("/admin");

  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <LoginForm />
    </section>
  );
}
