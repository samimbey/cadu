import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { Shield, Star, Users, FileText, CalendarClock, ArrowRight } from "lucide-react";
import { track } from "@/lib/track";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import NavMenu from "@/components/marketplace/NavMenu";

export default function Home() {
  return (
    <div className="bg-white flex flex-col">
      <Helmet>
        <meta name="google-site-verification" content="jwqga7txdvW8UANkw0P-VpZJA7tBfBMuYWOhBG13fiI" />
        <title>Cadu — Healthcare Finance Marketplace</title>
        <meta name="description" content="Compare healthcare financing options from top lenders. Find the best medical loans, payment plans, and 0% APR offers for dental, cosmetic, vision, and more." />
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cadunow.com" />
        <meta property="og:title" content="Cadu — Healthcare Finance Marketplace" />
        <meta property="og:description" content="Compare healthcare financing options from top lenders. Find the best medical loans, payment plans, and 0% APR offers for dental, cosmetic, vision, and more." />
        <meta property="og:image" content="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/699ddfc1277ab7410d96d61c/cc2dd15c6_ChatGPTImageFeb24202602_23_35PM.png" />
        <meta property="og:site_name" content="Cadu" />
        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Cadu — Healthcare Finance Marketplace" />
        <meta name="twitter:description" content="Compare healthcare financing options from top lenders. Find medical loans, payment plans, and 0% APR offers." />
        <meta name="twitter:image" content="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/699ddfc1277ab7410d96d61c/cc2dd15c6_ChatGPTImageFeb24202602_23_35PM.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Cadu",
          "url": "https://cadunow.com",
          "description": "Healthcare Finance Marketplace — compare medical loans and payment plans from top lenders.",
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://cadunow.com/marketplace",
            "query-input": "required name=search_term_string"
          }
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FinancialService",
          "name": "Cadu",
          "url": "https://cadunow.com",
          "description": "Compare healthcare financing options from top lenders. Find the best medical loans, payment plans, and 0% APR offers.",
          "serviceType": "Healthcare Financing Marketplace",
          "areaServed": "US",
          "audience": { "@type": "Audience", "audienceType": "Patients seeking healthcare financing" }
        })}</script>
      </Helmet>
      {/* Header */}
      <header className="border-b border-border px-8 py-5">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="text-3xl font-light tracking-tight text-primary" style={{ fontFamily: "Georgia, serif" }}>
            cadu
          </span>
          <NavMenu isMarketplace={false} />
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex items-center px-6 sm:px-8">
        <div className="max-w-5xl mx-auto w-full py-8 sm:py-24">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="max-w-2xl">
              <h1
                className="text-4xl sm:text-6xl font-normal text-foreground mb-4 sm:mb-6 leading-tight"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                Find Better Ways to Pay for Care
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed max-w-md">
                Whether you already have a bill or you're planning care, Cadu helps you find a way to pay — free, and without checking your credit.
              </p>

              <p className="text-sm font-medium text-foreground mb-3">Where are you right now?</p>
              <div className="grid sm:grid-cols-2 gap-3 max-w-xl">
                <Link
                  to="/cant-afford-medical-bill"
                  onClick={() => track("home_path_clicked", { path: "have_bill" })}
                  className="group flex items-start gap-3 rounded-xl border-2 border-primary bg-primary/5 p-4 hover:bg-primary/10 transition-colors"
                >
                  <FileText className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span>
                    <span className="block font-semibold text-foreground">I already have a bill</span>
                    <span className="block text-sm text-muted-foreground mt-0.5">Lower it, get help, or set up a payment plan</span>
                    <span className="inline-flex items-center gap-1 text-sm text-primary font-medium mt-2">Start here <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" /></span>
                  </span>
                </Link>
                <Link
                  to={createPageUrl("Onboarding")}
                  onClick={() => track("home_path_clicked", { path: "planning" })}
                  className="group flex items-start gap-3 rounded-xl border-2 border-border p-4 hover:border-primary transition-colors"
                >
                  <CalendarClock className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span>
                    <span className="block font-semibold text-foreground">I'm planning care</span>
                    <span className="block text-sm text-muted-foreground mt-0.5">Compare financing before a procedure</span>
                    <span className="inline-flex items-center gap-1 text-sm text-primary font-medium mt-2">Compare options <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" /></span>
                  </span>
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-5 text-sm">
                <Link to="/ExplainMyBill" className="text-primary hover:underline">Explain my bill (free tool) →</Link>
                <Link to={createPageUrl("Calculators")} className="text-primary hover:underline">Financial calculators →</Link>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-shrink-0 w-full max-w-sm lg:max-w-md"
            >
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/699ddfc1277ab7410d96d61c/cc2dd15c6_ChatGPTImageFeb24202602_23_35PM.png"
                alt="Healthcare finance options"
                className="w-full h-auto"
              />
            </motion.div>
          </div>

          {/* Browse by Procedure */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-16"
          >
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-4">Browse by procedure</p>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Hospital & ER Bills", page: "emergency-medical-financing" },
                { label: "Dental Financing", page: "dental-financing" },
                { label: "Cosmetic Surgery", page: "cosmetic-financing" },
                { label: "Plastic Surgery", page: "plastic-surgery-financing" },
                { label: "Orthodontic Financing", page: "orthodontic-financing" },
                { label: "Vision & LASIK", page: "vision-financing" },
                { label: "Fertility & IVF", page: "fertility-financing" },
                { label: "General Surgery", page: "general-surgery-financing" },
              ].map(({ label, page }) => (
                <Link
                  key={page}
                  to={createPageUrl(page)}
                  className="px-4 py-2 rounded-full border border-border text-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Trust stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-24 pt-12 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-10"
          >
            {[
              { icon: Users, stat: "Free to use", label: "No credit card needed" },
              { icon: Star, stat: "Top lenders", label: "Compared for you" },
              { icon: Shield, stat: "No credit check", label: "Browsing on Cadu won't affect your credit" },
            ].map(({ icon: Icon, stat, label }) => (
              <div key={label} className="flex items-center gap-4">
                <Icon className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">{stat}</p>
                  <p className="text-sm text-muted-foreground">{label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </main>


    </div>
  );
}