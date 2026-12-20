import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { Shield, Star, Users, FileText, FileSearch, Calculator, CalendarClock, ArrowRight, ArrowUpRight, Hospital, Smile, SmilePlus, Sparkles, Scissors, Eye, Baby, Stethoscope } from "lucide-react";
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
      {/* Hero: dark, editorial */}
      <section className="relative overflow-hidden bg-midnight text-white grain">
        {/* glow */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1100px] h-[700px] rounded-full opacity-60"
            style={{ background: "radial-gradient(closest-side, rgba(19,55,236,0.55), rgba(19,55,236,0) 70%)" }} />
          <div className="absolute top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-40"
            style={{ background: "radial-gradient(closest-side, rgba(91,200,245,0.45), rgba(91,200,245,0) 70%)" }} />
          <div className="absolute inset-0 opacity-[0.07]"
            style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "radial-gradient(ellipse at 50% 0%, black 30%, transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse at 50% 0%, black 30%, transparent 75%)" }} />
        </div>

        {/* Header */}
        <header className="relative z-50 px-6 sm:px-8 py-5">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Link to="/" className="text-3xl font-light tracking-tight text-white" style={{ fontFamily: "Georgia, serif" }}>
              cadu
            </Link>
            <NavMenu isMarketplace={false} tone="dark" />
          </div>
        </header>

        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 pt-4 sm:pt-16 pb-16 sm:pb-28">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
            <div>
              <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}
                className="text-[2.6rem] leading-[1.02] sm:text-7xl lg:text-[5.25rem] mb-4 sm:mb-6"
                style={{ fontFamily: "var(--font-display)" }}>
                Find better ways<br className="hidden sm:block" /> to pay for <em className="text-gradient-brand pr-1">care.</em>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.12 }}
                className="text-[15px] sm:text-lg text-white/70 mb-6 sm:mb-10 leading-relaxed max-w-lg">
                Whether you already have a bill or you're planning care, Cadu helps you compare ways to pay, for free. Browsing on Cadu won't affect your credit.
              </motion.p>

              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50 mb-3">Where are you right now?</p>
              <div className="grid sm:grid-cols-2 gap-3 max-w-xl">
                {[
                  { to: "/cant-afford-medical-bill", path: "have_bill", icon: FileText, title: "I already have a bill", sub: "Lower it, get help, or set up a payment plan", cta: "Start here" },
                  { to: createPageUrl("Onboarding"), path: "planning", icon: CalendarClock, title: "I'm planning care", sub: "Compare financing before a procedure", cta: "Compare options" },
                ].map(({ to, path, icon: Icon, title, sub, cta }) => (
                  <Link
                    key={path}
                    to={to}
                    onClick={() => track("home_path_clicked", { path })}
                    className="group flex items-start gap-3 rounded-2xl glass p-4 sm:p-5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-none hover:bg-white hover:text-foreground hover:shadow-[0_20px_50px_-20px_rgba(19,55,236,0.7)] focus-visible:outline-none focus-visible:bg-none focus-visible:bg-white focus-visible:text-foreground active:bg-none active:bg-white active:text-foreground"
                  >
                    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 text-white flex-shrink-0 transition-colors group-hover:bg-primary group-focus-visible:bg-primary group-active:bg-primary">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span>
                      <span className="block font-semibold">{title}</span>
                      <span className="block text-sm text-white/65 mt-0.5 transition-colors group-hover:text-muted-foreground group-focus-visible:text-muted-foreground group-active:text-muted-foreground">{sub}</span>
                      <span className="inline-flex items-center gap-1 text-sm text-[#8fd8f8] font-semibold mt-2.5 transition-colors group-hover:text-primary group-focus-visible:text-primary group-active:text-primary">{cta} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                    </span>
                  </Link>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2.5 mt-5">
                <Link to="/ExplainMyBill" className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-foreground hover:border-white">
                  <FileSearch className="w-4 h-4 text-[#8fd8f8] group-hover:text-primary" />
                  Explain my bill <span className="text-white/50 group-hover:text-muted-foreground">· free tool</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link to={createPageUrl("Calculators")} className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-foreground hover:border-white">
                  <Calculator className="w-4 h-4 text-[#8fd8f8] group-hover:text-primary" />
                  Financial calculators
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Product preview */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="relative hidden lg:block"
            >
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-[#1337ec]/40 to-[#5bc8f5]/10 blur-2xl" aria-hidden />
              <div className="relative rounded-3xl glass p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-white/50">Example comparison</p>
                    <p className="text-lg font-semibold mt-1">$5,000 · 24 months</p>
                  </div>
                  <span className="text-[11px] rounded-full bg-emerald-400/15 text-emerald-300 px-2.5 py-1 font-medium">No impact to credit</span>
                </div>
                <div className="space-y-2.5">
                  {[
                    { n: "CareCredit", t: "Card · promo financing", p: "$208–$287" },
                    { n: "Prosper Healthcare", t: "Fixed-rate personal loan", p: "$228–$295" },
                    { n: "Cherry", t: "Payment plan via provider", p: "$208–$295" },
                    { n: "PayZen", t: "Hospital payment plan", p: "About $208" },
                  ].map((o, i) => (
                    <div key={o.n} className={`flex items-center justify-between rounded-2xl px-4 py-3.5 ${i === 0 ? "bg-white text-foreground" : "bg-white/[0.06] border border-white/10"}`}>
                      <div className="flex items-center gap-3">
                        <span className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold ${i === 0 ? "bg-primary text-white" : "bg-white/10 text-white"}`}>
                          {o.n.split(" ").map(w => w[0]).slice(0, 2).join("")}
                        </span>
                        <div>
                          <p className="text-sm font-semibold leading-tight">{o.n}</p>
                          <p className={`text-xs ${i === 0 ? "text-muted-foreground" : "text-white/50"}`}>{o.t}</p>
                        </div>
                      </div>
                      <p className="text-sm font-semibold tabular-nums">{o.p}<span className={`font-normal ${i === 0 ? "text-muted-foreground" : "text-white/50"}`}>/mo</span></p>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-white/40 mt-4">Estimates only. Each lender sets its own terms.</p>
              </div>
            </motion.div>
          </div>

          {/* Trust strip */}
          <div className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-px rounded-2xl overflow-hidden border border-white/10 bg-white/10">
            {[
              { icon: Users, stat: "Free to use", label: "No credit card needed" },
              { icon: Star, stat: "12 options, one place", label: "Payment plans, medical credit, loans" },
              { icon: Shield, stat: "No credit check", label: "Browsing on Cadu won't affect your credit" },
            ].map(({ icon: Icon, stat, label }) => (
              <div key={label} className="flex items-center gap-4 bg-midnight/80 px-6 py-5">
                <Icon className="w-5 h-5 text-[#8fd8f8] flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">{stat}</p>
                  <p className="text-sm text-white/55">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 sm:px-8 py-20 sm:py-28 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-12 sm:mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-4">How Cadu works</p>
            <h2 className="text-4xl sm:text-5xl text-foreground leading-[1.05]" style={{ fontFamily: "var(--font-display)" }}>
              One calm place to weigh <em>every</em> way to pay.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { n: "01", t: "Tell us about your care", d: "Amount, procedure and a rough credit range. It takes about a minute, and email is optional." },
              { n: "02", t: "See your options side by side", d: "Estimated monthly payments, credit fit and fine print like deferred interest, in plain English." },
              { n: "03", t: "Go directly to the lender", d: "Cadu is a marketplace, not a lender. You apply with the option you choose, on your terms." },
            ].map(({ n, t, d }) => (
              <div key={n} className="group rounded-3xl border border-border/70 bg-gradient-to-b from-white to-[hsl(228_60%_98%)] p-7 shadow-soft hover:shadow-lift transition-shadow">
                <p className="text-5xl text-primary/80 mb-6" style={{ fontFamily: "var(--font-display)" }}>{n}</p>
                <p className="text-lg font-semibold text-foreground mb-2">{t}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by procedure */}
      <section className="px-6 sm:px-8 pb-20 sm:pb-28 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-4">Browse by procedure</p>
              <h2 className="text-4xl sm:text-5xl text-foreground leading-[1.05]" style={{ fontFamily: "var(--font-display)" }}>
                Financing for the care you need.
              </h2>
            </div>
            <Link to={createPageUrl("Marketplace")} className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-primary whitespace-nowrap">
              See all options <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Hospital & ER Bills", page: "emergency-medical-financing", icon: Hospital },
              { label: "Dental", page: "dental-financing", icon: Smile },
              { label: "Cosmetic Surgery", page: "cosmetic-financing", icon: Sparkles },
              { label: "Plastic Surgery", page: "plastic-surgery-financing", icon: Scissors },
              { label: "Orthodontics", page: "orthodontic-financing", icon: SmilePlus },
              { label: "Vision & LASIK", page: "vision-financing", icon: Eye },
              { label: "Fertility & IVF", page: "fertility-financing", icon: Baby },
              { label: "General Surgery", page: "general-surgery-financing", icon: Stethoscope },
            ].map(({ label, page, icon: Icon }) => (
              <Link
                key={page}
                to={createPageUrl(page)}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-white px-5 py-5 hover:border-primary/40 hover:shadow-lift transition-all"
              >
                <span className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-sm font-semibold text-foreground">{label}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-6 sm:px-8 pb-20 sm:pb-28 bg-white">
        <div className="relative max-w-6xl mx-auto overflow-hidden rounded-[2rem] bg-midnight text-white px-8 sm:px-14 py-14 sm:py-20 grain">
          <div aria-hidden className="absolute -top-32 -right-24 w-[520px] h-[520px] rounded-full opacity-70"
            style={{ background: "radial-gradient(closest-side, rgba(19,55,236,0.6), rgba(19,55,236,0) 70%)" }} />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl leading-[1.05] mb-4" style={{ fontFamily: "var(--font-display)" }}>
                See what Cadu can do <em className="text-gradient-brand pr-1">for you.</em>
              </h2>
              <p className="text-white/65 max-w-md">Three quick questions, then your options side by side. Browsing on Cadu won't affect your credit.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to={createPageUrl("Onboarding")} className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-foreground px-7 py-3.5 text-sm font-semibold hover:bg-white/90 transition-colors">
                Find my options <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to={createPageUrl("Marketplace")} className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors">
                Browse all 12
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
