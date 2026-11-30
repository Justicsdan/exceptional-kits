import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Barlow_Condensed, Instrument_Serif } from "next/font/google";

const body = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--nf-body" });
const display = Barlow_Condensed({ subsets: ["latin"], weight: ["700", "800"], display: "swap", variable: "--nf-display" });
const editorial = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap", variable: "--nf-editorial" });
import "./globals.css";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ekwkits.com"),
  title: {
    default: "Exceptional Kits and Wears | Security Uniforms & Tactical Kits, Lagos",
    template: "%s | Exceptional Kits and Wears",
  },
  description:
    "Direct workshop production of security uniforms, duty shirts, tactical vests, branded caps and crested school kits. Request a custom quote.",
  openGraph: {
    type: "website",
    siteName: "Exceptional Kits and Wears",
    locale: "en_NG",
    title: "Exceptional Kits and Wears",
    description: "Security uniforms, tactical kits and crested duty wear made direct from our workshop.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" suppressHydrationWarning className={`h-full antialiased ${body.variable} ${display.variable} ${editorial.variable}`}>
      <body className="min-h-full flex flex-col overflow-x-hidden bg-white text-slate-900">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("ekw-theme");var d=t==="dark";var el=document.documentElement;el.classList.toggle("dark",d);el.style.colorScheme=d?"dark":"light";}catch(e){}})();`,
          }}
        />

        {children}
              <FloatingWhatsApp />
      </body>
    </html>
  );
}
