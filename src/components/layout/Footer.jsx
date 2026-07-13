import Link from "next/link";
import { getSiteSettings } from "@/lib/getSiteSettings";

export default async function Footer() {
  const settings = await getSiteSettings();

  const socialLinks = [
    { label: "LinkedIn", href: settings.socials.linkedin },
    { label: "GitHub", href: settings.socials.github },
    { label: "Twitter", href: settings.socials.twitter },
    { label: "Facebook", href: settings.socials.facebook },
  ].filter((s) => s.href);

  return (
    <footer className="border-t border-border py-12 mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
          <div>
            <p className="font-bold text-lg mb-2">{settings.siteName}</p>
            <p className="text-sm text-text-secondary">{settings.tagline}</p>
          </div>

          {socialLinks.length > 0 && (
            <div className="flex gap-4">
              {socialLinks.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-accent transition-colors"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <p className="text-center text-text-secondary text-sm">
          © {new Date().getFullYear()} {settings.siteName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
