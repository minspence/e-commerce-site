import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 bg-white border-t border-stone-100 py-6 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <p className="text-sm text-stone-400">
          &copy; {new Date().getFullYear()} Bakery Name
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-6">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm text-stone-500 hover:text-stone-800 transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
