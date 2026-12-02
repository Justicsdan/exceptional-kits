import Link from "next/link";
import BrandLogo from "./BrandLogo";

const PHONE_DISPLAY = "0803 239 2875";
const EMAIL_ADDRESS = "sales@ekwkits.com";
const X_HANDLE = "@ekwkits";
const X_PROFILE_URL = "https://x.com/ekwkits";
const INSTAGRAM_URL = "https://www.instagram.com/ekwkits?knvt=MWhuNDZidDJwN3g3aw==";

const QUICK_LINKS = [
  { label: "Overview", href: "/" },
  { label: "Catalogue", href: "/catalog" },
  { label: "Workshop & QC", href: "/production" },
  { label: "Sectors", href: "/sectors" },
  { label: "Order & Reorder Quote", href: "/quote" },
];

function XIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <rect width="24" height="24" rx="6" fill="#000000" />
      <path
        fill="#FFFFFF"
        d="M17.6 5.5h2.2l-4.8 5.48 5.65 7.52h-4.43l-3.47-4.54-3.97 4.54H6.58l5.14-5.87L6.3 5.5h4.54l3.13 4.14zm-.77 11.68h1.22L10.17 6.75H8.86z"
      />
    </svg>
  );
}

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="igGradFooter" x1="15%" y1="85%" x2="85%" y2="15%">
          <stop offset="0%" stopColor="#FEDA75" />
          <stop offset="25%" stopColor="#FA7E1E" />
          <stop offset="50%" stopColor="#D62976" />
          <stop offset="75%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#igGradFooter)" />
      <rect
        x="6.5"
        y="6.5"
        width="11"
        height="11"
        rx="3.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
      />
      <circle
        cx="12"
        cy="12"
        r="2.4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
      />
      <circle cx="15.3" cy="8.7" r="0.95" fill="#FFFFFF" />
    </svg>
  );
}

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

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={X_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow ${X_HANDLE} on X`}
                title={`Follow ${X_HANDLE} on X`}
                className="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-slate-700 bg-slate-900 transition hover:border-slate-500"
              >
                <XIcon className="h-5 w-5" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow @ekwkits on Instagram"
                title="Follow @ekwkits on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-slate-700 bg-slate-900 transition hover:border-slate-500"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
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
