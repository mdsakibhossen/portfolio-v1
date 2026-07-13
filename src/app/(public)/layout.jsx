import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { getSiteSettings } from "@/lib/getSiteSettings";

export default async function PublicLayout({ children }) {
  const settings = await getSiteSettings();

  return (
    <>
      <Navbar siteName={settings.siteName} logo={settings.logo} />
      {children}
      <Footer />
    </>
  );
}
