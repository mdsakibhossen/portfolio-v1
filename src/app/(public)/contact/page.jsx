
import ContactForm from "@/components/sections/ContactForm";
import ContactInfo from "@/components/sections/ContactInfo";

export const metadata = {
  title: "Contact Me | Md Sakib Hossen",
  description: "Get in touch to discuss your next web project.",
};

export default function ContactPage() {
  return (
    <section className="pt-40 pb-24 md:pb-32 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        <ContactForm />
        <ContactInfo />
      </div>
    </section>
  );
}
