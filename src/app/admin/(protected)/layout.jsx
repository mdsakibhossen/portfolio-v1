import { redirect } from "next/navigation";
import { auth } from "@/auth";
import AuthSessionProvider from "@/components/providers/SessionProvider";
import Sidebar from "@/components/admin/Sidebar";

export default async function AdminLayout({ children }) {
  const session = await auth();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <AuthSessionProvider session={session}>
      <div className="flex flex-col md:flex-row min-h-screen bg-bg-base">
        <Sidebar />
        <main className="flex-1 p-6 md:p-12">{children}</main>
      </div>
    </AuthSessionProvider>
  );
}
