import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Linkedin } from "lucide-react";

const columns = [
  {
    title: "Get help",
    links: [
      { label: "Help with a bill", to: "/cant-afford-medical-bill" },
      { label: "Explain my bill", to: "/ExplainMyBill" },
      { label: "Compare options", to: createPageUrl("Marketplace") },
      { label: "Calculators", to: createPageUrl("Calculators") },
    ],
  },
  {
    title: "Financing for",
    links: [
      { label: "Dental", to: createPageUrl("dental-financing") },
      { label: "Cosmetic surgery", to: createPageUrl("cosmetic-financing") },
      { label: "Vision & LASIK", to: createPageUrl("vision-financing") },
      { label: "Fertility & IVF", to: createPageUrl("fertility-financing") },
    ],
  },
  {
    title: "Cadu",
    links: [
      { label: "About", to: createPageUrl("About") },
      { label: "Guides", to: "/Blog" },
      { label: "Contact", to: createPageUrl("ContactUs") },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-midnight text-white/60 px-6 sm:px-8 pt-14 pb-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Link to="/" className="text-3xl font-light tracking-tight text-white" style={{ fontFamily: "Georgia, serif" }}>
              cadu
            </Link>
            <p className="mt-3 text-sm leading-relaxed max-w-xs">
              Compare medical financing options in one place. Browsing on Cadu won't affect your credit.
            </p>
            <a
              href="https://www.linkedin.com/company/cadunow/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cadu on LinkedIn"
              className="mt-5 inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 hover:border-white/40 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40 mb-4">{col.title}</p>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="hover:text-white transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap gap-4 items-center justify-between text-xs text-white/45">
          <p>© 2026 Cadu, LLC · Healthcare Finance Marketplace. Cadu is a marketplace, not a lender.</p>
          <div className="flex gap-5">
            <Link to={createPageUrl("Privacy")} className="hover:text-white transition-colors">Privacy</Link>
            <Link to={createPageUrl("TermsOfService")} className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to={createPageUrl("AffiliateDisclosure")} className="hover:text-white transition-colors">Affiliate Disclosure</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
