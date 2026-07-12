export default function Footer() {
  return (
    <footer className="border-t border-(--color-border) py-12 mt-24">
      <div className="max-w-7xl mx-auto px-6 text-center text-(--color-text-secondary) text-sm">
        © {new Date().getFullYear()} Md Sakib Hossen. All rights reserved.
      </div>
    </footer>
  );
}
