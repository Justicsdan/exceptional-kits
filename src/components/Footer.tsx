import Link from "next/link";
import BrandLogo from "./BrandLogo";

const PHONE_DISPLAY = "0803 239 2875";
const EMAIL_ADDRESS = "sales@ekwkits.com";

const QUICK_LINKS = [
  { label: "Overview", href: "/" },
  { label: "Catalogue", href: "/catalog" },
  { label: "Workshop & QC", href: "/production" },
  { label: "Sectors", href: "/sectors" },
  { label: "Order & Reorder Quote", href: "/quote" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#07142E] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <BrandLogo variant="dark" />
            <p className="max-w-md text-sm leading-relaxed text-slate-300">
              Direct workshop tailoring and bulk supply of security uniforms,
              tactical &amp; duty gear, custom cresting, and academy uniforms
              for schools and organizations.
            </p>
            <div>
              <Link
                href="/quote"
                className="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F4C] transition hover:bg-slate-100"
              >
                Get a custom quote
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Navigation
            </p>
            <ul className="space-y-2 text-sm text-slate-300">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Walk-in &amp; Customer Service
            </p>
            <div className="space-y-1 text-sm text-slate-200">
              <p className="font-semibold text-white">
                7A Adeniyi Ogunsanya, Ipaja, Lagos
              </p>
              <p className="text-slate-300">Nigeria · Nationwide dispatch</p>
            </div>

            <div className="space-y-2 text-sm">
              <div>
                <span className="text-slate-400">Tel / WhatsApp: </span>
                <a
                  href={`tel:${PHONE_DISPLAY.replace(/\s+/g, "")}`}
                  className="font-medium text-white underline underline-offset-4 hover:text-slate-200"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>
              <div>
                <span className="text-slate-400">Email: </span>
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="font-medium text-white underline underline-offset-4 hover:text-slate-200"
                >
                  {EMAIL_ADDRESS}
                </a>
              </div>
            </div>

            <div className="pt-1">
              <a
                href="#top"
                className="text-xs font-medium text-slate-300 underline underline-offset-4 hover:text-white"
              >
                Back to top ↑
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800/80 pt-6 text-xs text-slate-400">
          © {new Date().getFullYear()} Exceptional Kits and Wears. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
