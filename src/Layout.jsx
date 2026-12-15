import { HelmetProvider } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import MobileNav from "@/components/MobileNav";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import LegacyRedirect from "@/components/LegacyRedirect";
import { useEffect } from "react";
import { setCurrentPath, track, getVisitSource } from "@/lib/track";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  // Onboarding is a focused form: no bottom tab bar covering its Back/Continue buttons.
  const hideMobileNav = location.pathname.toLowerCase().startsWith("/onboarding");

  // Keep track of the current and previous page for funnel attribution.
  useEffect(() => {
    setCurrentPath(location.pathname);
  }, [location.pathname]);

  // Funnel step 1: every page view, with where the visit came from.
  // Blog posts are told apart by their ?post= slug.
  const postSlug = new URLSearchParams(location.search).get("post");
  useEffect(() => {
    const source = getVisitSource();
    track("page_viewed", {
      page_name: currentPageName || null,
      post: postSlug || null,
      is_landing: Boolean(source.is_landing),
      channel: source.channel || null,
      referrer_domain: source.referrer_domain || null,
      utm_source: source.utm_source || null,
      utm_campaign: source.utm_campaign || null,
      landing_page: source.landing_page || null,
    });
  }, [location.pathname, postSlug]);

  // Funnel step: any click on a "find my options" style link (to Onboarding or Marketplace).
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest?.("a[href]");
      if (!link) return;
      const url = new URL(link.href, window.location.origin);
      if (url.origin !== window.location.origin) return;
      const dest = url.pathname.toLowerCase();
      if (dest.startsWith("/onboarding") || dest.startsWith("/marketplace")) {
        track("cta_clicked", {
          destination: dest.startsWith("/onboarding") ? "onboarding" : "marketplace",
          procedure: url.searchParams.get("procedure") || null,
          link_text: (link.textContent || "").trim().slice(0, 40),
        });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <HelmetProvider>
      <ScrollToTop />
      <LegacyRedirect />
      <div
        className="min-h-screen flex flex-col"
        style={{
          paddingTop: "env(safe-area-inset-top)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <div className={`flex-1 ${hideMobileNav ? "" : "pb-16 md:pb-0"}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.18 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
        <Footer />
        {!hideMobileNav && <MobileNav />}
      </div>
    </HelmetProvider>
  );
}