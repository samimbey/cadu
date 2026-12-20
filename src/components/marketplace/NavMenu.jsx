import { useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu, X, LayoutGrid, Home, Info, Lock, Settings, ChevronDown, ChevronUp, Mail, BookOpen, Calculator, FileSearch, HandHeart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const marketplaceNavItems = [
  { label: "Home", page: "Home", icon: Home },
  { label: "Help With a Bill", page: "cant-afford-medical-bill", icon: HandHeart },
  { label: "Marketplace", page: "Marketplace", icon: LayoutGrid },
  { label: "Blog", page: "Blog", icon: BookOpen },
  { label: "About Us", page: "About", icon: Info },
  { label: "Contact Us", page: "ContactUs", icon: Mail },
  { label: "Financial Calculators", page: "Calculators", icon: Calculator },
  { label: "Explain My Bill", page: "ExplainMyBill", icon: FileSearch },
  { label: "Update Preferences", page: "Onboarding", icon: Settings },
];

const defaultNavItems = [
  { label: "Home", page: "Home", icon: Home },
  { label: "Help With a Bill", page: "cant-afford-medical-bill", icon: HandHeart },
  { label: "Marketplace", page: "Marketplace", icon: LayoutGrid },
  { label: "Blog", page: "Blog", icon: BookOpen },
  { label: "About Us", page: "About", icon: Info },
  { label: "Contact Us", page: "ContactUs", icon: Mail },
  { label: "Financial Calculators", page: "Calculators", icon: Calculator },
  { label: "Explain My Bill", page: "ExplainMyBill", icon: FileSearch },
  { label: "Get Started", page: "Onboarding", icon: Settings },
];

// Shown inline in the header on larger screens; everything stays in the menu too.
const desktopLinks = [
  { label: "Home", page: "Home", href: "/" },
  { label: "Help With a Bill", page: "cant-afford-medical-bill" },
  { label: "Explain My Bill", page: "ExplainMyBill" },
  { label: "Compare Options", page: "Marketplace" },
  { label: "Guides", page: "Blog" },
];

const procedureLinks = [
  { label: "Hospital & ER Bills", page: "emergency-medical-financing" },
  { label: "Dental Financing", page: "dental-financing" },
  { label: "Cosmetic Surgery", page: "cosmetic-financing" },
  { label: "Plastic Surgery", page: "plastic-surgery-financing" },
  { label: "Orthodontic Financing", page: "orthodontic-financing" },
  { label: "Vision & LASIK", page: "vision-financing" },
  { label: "Fertility & IVF", page: "fertility-financing" },
  { label: "General Surgery", page: "general-surgery-financing" },
];

const resourceLinks = [
  { label: "Medical Financing", page: "medical-financing" },
  { label: "CareCredit Alternatives", page: "carecredit-alternatives" },
  { label: "Can't Afford My Bill", page: "cant-afford-medical-bill" },
  { label: "Emergency Medical Financing", page: "emergency-medical-financing" },
  { label: "Credit for Medical Bills", page: "credit-for-medical-bills" },
];

export default function NavMenu({ isMarketplace = false, tone = "light" }) {
  const dark = tone === "dark";
  const [open, setOpen] = useState(false);
  const [proceduresOpen, setProceduresOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const navItems = isMarketplace ? marketplaceNavItems : defaultNavItems;

  const currentPath = typeof window !== "undefined" ? window.location.pathname.toLowerCase() : "";

  return (
    <>
      <div className="flex items-center gap-1">
        <nav className="hidden lg:flex items-center gap-1 mr-2" aria-label="Main">
          {desktopLinks.map(({ label, page, href: fixedHref }) => {
            const href = fixedHref || createPageUrl(page);
            const active = page === "Home"
              ? currentPath === "/" || currentPath === "/home"
              : currentPath === href.toLowerCase();
            return (
              <Link
                key={page}
                to={href}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                  dark
                    ? active ? "text-white" : "text-white/70 hover:text-white hover:bg-white/10"
                    : active ? "text-primary font-semibold" : "text-foreground/80 hover:text-primary hover:bg-secondary"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={() => setOpen(true)}
          className={`p-2 rounded-full transition-colors ${dark ? "hover:bg-white/10" : "hover:bg-secondary"}`}
          aria-label="Open menu"
        >
          <Menu className={`w-5 h-5 ${dark ? "text-white" : "text-foreground"}`} />
        </button>
      </div>

      {/* Portal to <body> so the drawer always sits above page content, floating buttons and the tab bar. */}
      {typeof document !== "undefined" && createPortal(
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/30 z-[250]"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed top-0 right-0 h-full w-64 shadow-xl z-[260] flex flex-col"
              style={{ backgroundColor: "#ffffff" }}
            >
              <div className="flex items-center justify-between p-5 border-b border-border">
                <span className="text-xl font-light tracking-tight text-primary" style={{ fontFamily: "Georgia, serif" }}>
                  cadu
                </span>
                <button onClick={() => setOpen(false)} className="p-1 rounded-md hover:bg-secondary transition-colors">
                  <X className="w-5 h-5 text-foreground" />
                </button>
              </div>

              <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {navItems.map(({ label, page, icon: Icon }) => (
                  <Link
                    key={page}
                    to={createPageUrl(page)}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                  >
                    <Icon className="w-4 h-4 text-muted-foreground" />
                    {label}
                  </Link>
                ))}

                {/* By Procedure sub-links */}
                <div className="pt-2 border-t border-border mt-2">
                  <button
                    onClick={() => setProceduresOpen(p => !p)}
                    className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary transition-colors"
                  >
                    <span>By Procedure</span>
                    {proceduresOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {proceduresOpen && (
                    <div className="mt-1 space-y-0.5 pl-3">
                      {procedureLinks.map(({ label, page }) => (
                        <Link
                          key={page}
                          to={createPageUrl(page)}
                          onClick={() => setOpen(false)}
                          className="block px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                        >
                          {label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Resources sub-links */}
                <div className="pt-2 border-t border-border mt-2">
                  <button
                    onClick={() => setResourcesOpen(p => !p)}
                    className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary transition-colors"
                  >
                    <span>Resources</span>
                    {resourcesOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {resourcesOpen && (
                    <div className="mt-1 space-y-0.5 pl-3">
                      {resourceLinks.map(({ label, page }) => (
                        <Link
                          key={page}
                          to={createPageUrl(page)}
                          onClick={() => setOpen(false)}
                          className="block px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                        >
                          {label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>,
      document.body
      )}
    </>
  );
}