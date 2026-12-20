import { useState, useEffect, useCallback, useMemo } from "react";
import usePullToRefresh from "@/hooks/usePullToRefresh";
import PullToRefreshIndicator from "@/components/PullToRefreshIndicator";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { RefreshCw, Scale, X, Sparkles } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";

import { Helmet } from "react-helmet-async";
import FinanceCard, { LenderLogo } from "@/components/marketplace/FinanceCard";
import ComparisonModal from "@/components/marketplace/ComparisonModal";
import FilterBar from "@/components/marketplace/FilterBar";
import NavMenu from "@/components/marketplace/NavMenu";
import AdvisorDrawer from "@/components/marketplace/AdvisorDrawer";
import { track, amountBucket } from "@/lib/track";
import { accessFor } from "@/lib/lenderAccess";

// Healthcare finance options data
const financeOptions = [
  {
    id: "carecredit",
    name: "CareCredit",
    logo: "https://www.carecredit.com/assets/img/carecredit-logo.svg",
    description: "The leading healthcare credit card for medical expenses, accepted at over 250,000 providers nationwide.",
    aprRange: "0% - 32.99%",
    minCredit: "good",
    loanRange: "$200 - $25,000",
    promoOffer: "0% for 6-24 mo",
    promoDetails: "No interest if paid in full within promotional period on purchases of $200 or more",
    rating: 4.5,
    reviews: 15420,
    repaymentTerms: "6-60 months",
    applicationTime: "Minutes",
    fundingTime: "Instant decision",
    features: ["Wide provider network", "No annual fee", "Promotional financing", "Mobile app"],
    applyUrl: "https://www.carecredit.com/apply/",
    procedures: ["dental", "cosmetic", "vision", "hearing", "veterinary", "general_medical"],
    matchScore: 95,
    featured: true,
  },
  {
    id: "prosper",
    name: "Prosper Healthcare Lending",
    logo: "https://www.prosper.com/images/prosper-logo.svg",
    description: "Personal loans specifically designed for healthcare procedures with competitive rates and flexible terms.",
    aprRange: "8.99% - 35.99%",
    minCredit: "fair",
    loanRange: "$2,000 - $50,000",
    promoOffer: "Fixed rates",
    promoDetails: "Lock in a fixed rate for the life of your loan with no prepayment penalties",
    rating: 4.3,
    reviews: 8750,
    repaymentTerms: "24-72 months",
    applicationTime: "5 minutes",
    fundingTime: "1-3 business days",
    features: ["Fixed rates", "No prepayment penalty", "Direct pay to provider", "Soft credit check"],
    applyUrl: "https://www.prosper.com/healthcare",
    procedures: ["dental", "cosmetic", "vision", "fertility", "bariatric", "general_medical"],
    matchScore: 88,
    featured: false,
  },
  {
    id: "lendingclub",
    name: "Happen Bank",
    logo: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=100&h=100&fit=crop",
    description: "Formerly LendingClub — one of America's largest online lending marketplaces, offering personal loans for medical expenses.",
    aprRange: "5.96% - 35.99%",
    minCredit: "fair",
    loanRange: "$1,000 - $75,000",
    promoOffer: null,
    promoDetails: null,
    rating: 4.4,
    reviews: 12300,
    repaymentTerms: "24-84 months",
    applicationTime: "Minutes",
    fundingTime: "2-4 business days",
    features: ["Joint applications", "No origination fee options", "Rate checking", "Autopay discount"],
    applyUrl: "https://www.happen.com/financing-solutions/health-wellness",
    procedures: ["dental", "cosmetic", "vision", "fertility", "bariatric", "general_medical", "other"],
    matchScore: 85,
    featured: false,
  },
  {
    id: "alphaeon",
    name: "Alphaeon Credit",
    logo: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=100&h=100&fit=crop",
    description: "Premium financing for elective healthcare including cosmetic surgery, dermatology, and dental.",
    aprRange: "0% - 32.99%",
    minCredit: "good",
    loanRange: "$250 - $25,000",
    promoOffer: "0% for 6-24 mo",
    promoDetails: "Interest-free financing options available at participating providers",
    rating: 4.2,
    reviews: 5600,
    repaymentTerms: "6-84 months",
    applicationTime: "Minutes",
    fundingTime: "Instant decision",
    features: ["High credit limits", "Multiple promo options", "Provider partnership", "Recurring charges"],
    applyUrl: "https://goalphaeon.com/doctor-locator",
    procedures: ["cosmetic", "dental", "vision", "dermatology"],
    matchScore: 82,
    featured: true,
  },
  {
    id: "greensky",
    name: "GreenSky",
    logo: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=100&h=100&fit=crop",
    description: "Flexible payment plans for healthcare with a simple application process and convenient mobile access.",
    aprRange: "0% - 29.99%",
    minCredit: "good",
    loanRange: "$500 - $25,000",
    promoOffer: "Deferred interest",
    promoDetails: "No interest if paid in full during promotional period",
    rating: 4.1,
    reviews: 7800,
    repaymentTerms: "6-144 months",
    applicationTime: "2 minutes",
    fundingTime: "Same day",
    features: ["Mobile app", "Extended terms", "Large network", "Easy payments"],
    applyUrl: "https://www.greensky.com/patient-solutions-faq/",
    procedures: ["dental", "cosmetic", "hearing", "general_medical"],
    matchScore: 78,
    featured: false,
  },
  {
    id: "accessone",
    name: "AccessOne",
    logo: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=100&h=100&fit=crop",
    description: "Patient-friendly payment plans with no credit check required and flexible terms.",
    aprRange: "0% - low interest",
    minCredit: "poor",
    loanRange: "No min or max",
    promoOffer: "0% or low interest",
    promoDetails: "Choose a 0% interest plan or a low-interest plan with lower monthly payments — no credit check and no credit reporting",
    rating: 4.6,
    reviews: 3200,
    repaymentTerms: "3-60 months",
    applicationTime: "Minutes",
    fundingTime: "Instant",
    features: ["No credit check", "0% interest", "Flexible payments", "Hospital partnerships"],
    applyUrl: "https://accessonepay.com/patients/",
    procedures: ["general_medical", "dental", "vision", "other"],
    matchScore: 92,
    featured: false,
  },
  {
    id: "scratchpay",
    name: "Scratchpay",
    logo: "https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=100&h=100&fit=crop",
    description: "Simple, transparent financing for veterinary and healthcare costs with no hidden fees.",
    aprRange: "0% - 36%",
    minCredit: "fair",
    loanRange: "$200 - $10,000",
    promoOffer: "0% plans available",
    promoDetails: "Interest-free payment plans at participating providers",
    rating: 4.7,
    reviews: 9500,
    repaymentTerms: "12-24 months",
    applicationTime: "1 minute",
    fundingTime: "Instant decision",
    features: ["Quick process", "No hidden fees", "Vet focused", "Simple application"],
    applyUrl: "https://scratchpay.com/practices/search",
    procedures: ["veterinary", "dental", "vision"],
    matchScore: 86,
    featured: false,
  },
  {
    id: "sunbit",
    name: "Sunbit",
    logo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=100&h=100&fit=crop",
    description: "Buy now, pay later technology for healthcare with a soft credit check and broad eligibility criteria.",
    aprRange: "0% - 35.99%",
    minCredit: "poor",
    loanRange: "$50 - $20,000",
    promoOffer: "Soft credit check",
    promoDetails: "Soft credit check with broad eligibility criteria — no hard inquiry to apply",
    rating: 4.4,
    reviews: 6800,
    repaymentTerms: "3-72 months",
    applicationTime: "30 seconds",
    fundingTime: "Instant",
    features: ["Broad eligibility", "No hard credit check", "Quick application", "Flexible terms"],
    applyUrl: "https://sunbit.com/consumer/shop-directory",
    procedures: ["dental", "vision", "veterinary", "hearing"],
    matchScore: 90,
    featured: false,
  },
  {
    id: "cherry",
    name: "Cherry",
    logo: "https://cdn.prod.website-files.com/681bf1d6f7dea459fe255c59/682df0cf8d8937cd51191c64_Logo-Primary-1.svg",
    description: "The most loved medical payment plan in America — true 0% APR, no deferred interest, and broad eligibility with no hard credit check.",
    aprRange: "0% - 35.99%",
    minCredit: "fair",
    loanRange: "$35 - $65,000",
    promoOffer: "True 0% APR",
    promoDetails: "True 0% APR — no deferred or retroactive interest. No hidden fees.",
    rating: 4.8,
    reviews: 11200,
    repaymentTerms: "1-60 months",
    applicationTime: "30 seconds",
    fundingTime: "Instant decision",
    features: ["Broad eligibility", "No hard credit check", "True 0% APR", "No data selling"],
    applyUrl: "https://withcherry.com/general-finder",
    procedures: ["dental", "cosmetic", "vision", "veterinary", "hearing", "general_medical", "other"],
    matchScore: 91,
    featured: true,
  },
  {
    id: "payzen",
    name: "PayZen",
    logo: "https://payzen.com/wp-content/uploads/2024/01/payzen-logo.svg",
    description: "AI-powered patient financing with personalized, interest-free payment plans tailored to each patient's ability to pay. Named Best in KLAS 2026 for Patient Financing Services.",
    aprRange: "0%",
    minCredit: "poor",
    loanRange: "Any amount",
    promoOffer: "0% interest",
    promoDetails: "Personalized interest-free payment plans based on your ability to pay — no one-size-fits-all plans",
    rating: 4.8,
    reviews: 3100,
    repaymentTerms: "Flexible",
    applicationTime: "Minutes",
    fundingTime: "Quick enrollment",
    features: ["AI-powered personalization", "0% interest", "No credit impact", "Non-recourse options"],
    applyUrl: "https://payzen.com/patient-financing/",
    procedures: ["general_medical", "dental", "cosmetic", "fertility", "bariatric", "other"],
    matchScore: 87,
    featured: false,
  },
  {
    id: "patientfi",
    name: "PatientFi",
    logo: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=100&h=40&fit=crop",
    description: "The friendly way to pay for healthcare — soft credit checks and flexible financing for a wide range of procedures.",
    aprRange: "5.99% - 34.99%",
    minCredit: "good",
    loanRange: "$200 - $60,000",
    promoOffer: "0% available",
    promoDetails: "0% APR promotional plans available at participating providers",
    rating: 4.3,
    reviews: 4900,
    repaymentTerms: "6-60 months",
    applicationTime: "30 seconds",
    fundingTime: "Instant decision",
    features: ["Soft credit check", "Fixed rates", "Quick application", "Wide procedure coverage"],
    applyUrl: "https://search.patientfi.com/",
    procedures: ["cosmetic", "dental", "vision", "fertility", "general_medical", "other"],
    matchScore: 83,
    featured: false,
  },
  {
    id: "carepayment",
    name: "CarePayment",
    logo: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=100&h=100&fit=crop",
    description: "0.00% APR patient financing offered through more than 2,000 U.S. hospitals and healthcare facilities. You enroll through your provider's billing office.",
    aprRange: "0%",
    minCredit: "poor",
    loanRange: "No min or max",
    promoOffer: "0% APR",
    promoDetails: "No interest, no application fee, and no credit check — enroll through a participating provider",
    rating: 4.4,
    reviews: 2100,
    repaymentTerms: "Up to 60 months",
    applicationTime: "A few minutes",
    fundingTime: "Quick enrollment",
    features: ["0% APR", "No credit check", "No application fee", "Provider-sponsored"],
    applyUrl: "https://www.carepayment.com/for-patients/",
    procedures: ["general_medical", "dental", "other"],
    matchScore: 84,
    featured: false,
  },
];

// Promos where interest is charged back to the start date if the balance isn't paid in full in time.
const DEFERRED_INTEREST = new Set(["carecredit", "alphaeon", "greensky"]);
// Plans a patient gets through their hospital or provider's billing office, not by applying directly.
const VIA_PROVIDER = new Set(["accessone", "carepayment", "payzen"]);
const CREDIT_RANK = { poor: 0, fair: 1, good: 2, excellent: 3 };
const CREDIT_LABEL = { excellent: "Excellent credit", good: "Good credit", fair: "Fair credit", poor: "Credit below 620", unknown: "Credit not sure" };
const PROCEDURE_LABEL = { general_medical: "General medical", dental: "Dental", cosmetic: "Cosmetic", vision: "Vision", fertility: "Fertility", bariatric: "Weight loss", cardiology: "Cardiology", hearing: "Hearing", other: "Other" };

export default function Marketplace() {
  const urlParams = new URLSearchParams(window.location.search);
  const personalized = urlParams.has("credit") && Boolean(urlParams.get("credit"));
  const amount = parseInt(urlParams.get("amount")) || 5000;
  const credit = urlParams.get("credit") || "good";
  const procedure = urlParams.get("procedure") || "general_medical";
  // "Not sure" is treated as fair credit, so we don't promise approvals we can't back up.
  const creditRank = CREDIT_RANK[credit] ?? CREDIT_RANK.fair;

  const [filters, setFilters] = useState({
    sortBy: "match",
    lowCreditOnly: false,
    promoOnly: false,
  });

  const [compareList, setCompareList] = useState([]);
  const [showComparison, setShowComparison] = useState(false);
  const [showAdvisor, setShowAdvisor] = useState(false);
  const [dismissBanner, setDismissBanner] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = useCallback(async () => {
    setRefreshKey(k => k + 1);
    await new Promise(r => setTimeout(r, 600));
  }, []);

  const { isPulling, pullProgress, isRefreshing } = usePullToRefresh(handleRefresh);

  // Check if user has completed onboarding (optional — fails gracefully for public users)
  const { data: userProfile } = useQuery({
    queryKey: ['userProfile'],
    queryFn: async () => {
      try {
        const isAuthed = await base44.auth.isAuthenticated();
        if (!isAuthed) return null;
        const user = await base44.auth.me();
        if (!user?.email) return null;
        const profiles = await base44.entities.UserProfile.filter({ email: user.email });
        return profiles[0] || null;
      } catch {
        return null;
      }
    },
    retry: false,
  });

  const isOnboarded = userProfile?.onboarding_completed;

  const funnelContext = {
    procedure,
    credit,
    amount_bucket: amountBucket(amount),
    personalized,
  };

  // Funnel step: offers shown.
  useEffect(() => {
    track("marketplace_viewed", funnelContext);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Calculate match scores based on user profile
  const calculateMatchScore = (option) => {
    let score = option.matchScore;
    
    // Adjust based on credit score
    if (creditRank >= (CREDIT_RANK[option.minCredit] ?? 0)) {
      score += 5;
    } else {
      score -= 15;
    }

    // Adjust based on procedure type
    if (option.procedures.includes(procedure)) {
      score += 5;
    } else {
      score -= 10;
    }

    // Adjust based on amount
    const [minAmount, maxAmount] = option.loanRange
      .replace(/[^0-9,-]/g, "")
      .split("-")
      .map(n => parseInt(n.replace(",", "")));
    
    if (amount >= minAmount && (!maxAmount || amount <= maxAmount)) {
      score += 3;
    }

    return Math.min(100, Math.max(0, score));
  };

  const processedOptions = useMemo(() => {
    let options = financeOptions.map(opt => ({
      ...opt,
      matchScore: calculateMatchScore(opt),
      // null when we don't know the visitor's credit yet
      creditFit: personalized ? creditRank >= (CREDIT_RANK[opt.minCredit] ?? 0) : null,
      lowCreditOk: opt.minCredit === "poor",
      deferredInterest: DEFERRED_INTEREST.has(opt.id),
      viaProvider: VIA_PROVIDER.has(opt.id),
      access: accessFor(opt.id),
    }));

    // Apply filters
    if (filters.lowCreditOnly) {
      options = options.filter(opt => opt.lowCreditOk);
    }

    if (filters.promoOnly) {
      options = options.filter(opt => opt.promoOffer);
    }

    // Sort
    switch (filters.sortBy) {
      case "apr":
        options.sort((a, b) => parseFloat(a.aprRange) - parseFloat(b.aprRange));
        break;
      case "amount":
        options.sort((a, b) => {
          const aMax = parseInt(a.loanRange.replace(/[^0-9]/g, "").slice(-5));
          const bMax = parseInt(b.loanRange.replace(/[^0-9]/g, "").slice(-5));
          return bMax - aMax;
        });
        break;
      case "funding": {
        const fundingOrder = { "Instant": 0, "Instant approval": 0, "Same day": 1, "1-3 business days": 2, "2-4 business days": 3 };
        options.sort((a, b) => (fundingOrder[a.fundingTime] ?? 5) - (fundingOrder[b.fundingTime] ?? 5));
        break;
      }
      case "approval":
        options.sort((a, b) => {
          const aHigh = a.features.some(f => /approv/i.test(f)) ? 1 : 0;
          const bHigh = b.features.some(f => /approv/i.test(f)) ? 1 : 0;
          return bHigh - aHigh || b.matchScore - a.matchScore;
        });
        break;
      default:
        // Lenders that fit the visitor's credit first, then by score.
        options.sort((a, b) => (Number(b.creditFit) - Number(a.creditFit)) || (b.matchScore - a.matchScore));
    }

    return options;
  }, [filters, credit, procedure, amount, personalized]);

  const fitCount = processedOptions.filter(o => o.creditFit).length;

  const toggleCompare = (option) => {
    if (!compareList.find(o => o.id === option.id)) {
      track("compare_added", { lender_id: option.id });
    }
    setCompareList(prev => {
      if (prev.find(o => o.id === option.id)) {
        return prev.filter(o => o.id !== option.id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), option];
      }
      return [...prev, option];
    });
  };

  const handleFilterChange = (key, value) => {
    track("marketplace_filter_changed", { filter: key, value: String(value) });
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      sortBy: "match",
      lowCreditOnly: false,
      promoOnly: false,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <PullToRefreshIndicator isRefreshing={isRefreshing} pullProgress={pullProgress} />
      <Helmet>
        <title>Healthcare Financing Options — Cadu Marketplace</title>
        <meta name="description" content="Browse and compare personalized healthcare financing options. Find medical loans, payment plans, and 0% APR offers matched to your credit score and procedure." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cadunow.com/Marketplace" />
        <meta property="og:title" content="Healthcare Financing Options — Cadu Marketplace" />
        <meta property="og:description" content="Browse and compare personalized healthcare financing options. Find medical loans, payment plans, and 0% APR offers matched to your credit score and procedure." />
        <meta property="og:image" content="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/699ddfc1277ab7410d96d61c/cc2dd15c6_ChatGPTImageFeb24202602_23_35PM.png" />
        <meta property="og:site_name" content="Cadu" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Healthcare Financing Options — Cadu Marketplace" />
        <meta name="twitter:description" content="Compare personalized healthcare financing from top lenders. Find medical loans and 0% APR offers." />
        <meta name="twitter:image" content="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/699ddfc1277ab7410d96d61c/cc2dd15c6_ChatGPTImageFeb24202602_23_35PM.png" />
      </Helmet>
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link to={createPageUrl("Home")} className="flex items-center gap-2">
                <span className="text-2xl font-light tracking-tight text-primary" style={{ fontFamily: "Georgia, serif" }}>
                  cadu
                </span>
              </Link>
            </div>
            
            <NavMenu isMarketplace={true} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-4 sm:py-8">
        {/* Soft Gate Banner */}
        {!isOnboarded && !personalized && !dismissBanner && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-4 sm:mb-6 flex items-start sm:items-center justify-between gap-2"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
              <span className="text-sm font-medium text-foreground">
                See which of these fit your credit in 3 quick questions. Browsing on Cadu won't affect your credit.
              </span>
              <Link to={createPageUrl("Onboarding")} className="inline-flex items-center min-h-[44px] sm:min-h-0 text-sm font-semibold text-primary hover:underline whitespace-nowrap">
                Start →
              </Link>
            </div>
            <button
              onClick={() => setDismissBanner(true)}
              className="p-2 -m-1 hover:bg-primary/10 rounded-lg transition-colors"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </motion.div>
        )}

        {/* Summary Banner */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-secondary rounded-xl p-4 sm:p-6 mb-4 sm:mb-8 border border-border"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-normal text-foreground mb-2" style={{ fontFamily: "var(--font-display)" }}>
                {personalized ? "Your Payment Options" : "All Payment Options"}
              </h1>
              {personalized ? (
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="font-medium">
                    ${amount.toLocaleString()} needed
                  </Badge>
                  <Badge variant="secondary" className="font-medium">
                    {CREDIT_LABEL[credit] || "Credit not sure"}
                  </Badge>
                  <Badge variant="secondary" className="font-medium">
                    {PROCEDURE_LABEL[procedure] || procedure.replace("_", " ")}
                  </Badge>
                  <Link to={createPageUrl("Onboarding")} className="text-xs text-primary hover:underline self-center ml-1">Change</Link>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground max-w-xl">
                  Monthly payments below are estimated for a ${amount.toLocaleString()} balance over 24 months.{" "}
                  <Link to={createPageUrl("Onboarding")} className="text-primary hover:underline">Enter your amount and credit</Link> to see which options fit you.
                </p>
              )}
            </div>
            <div className="text-right">
              {personalized ? (
                <>
                  <p className="text-3xl font-bold text-primary">{fitCount}</p>
                  <p className="text-sm text-muted-foreground">{fitCount === 1 ? "option fits" : "options fit"} your credit</p>
                  <p className="text-xs text-muted-foreground mt-0.5">of {processedOptions.length} shown</p>
                </>
              ) : (
                <>
                  <p className="text-3xl font-bold text-primary">{processedOptions.length}</p>
                  <p className="text-sm text-muted-foreground">options</p>
                </>
              )}
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <div className="mb-6">
          <FilterBar 
            filters={filters} 
            onFilterChange={handleFilterChange} 
            onReset={resetFilters}
          />
        </div>

        {/* Compare Bar */}
        {compareList.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-20 left-4 right-4 md:bottom-4 md:left-auto md:right-4 md:w-auto bg-card border shadow-lg rounded-xl p-3 sm:p-4 z-40"
          >
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {compareList.map((opt) => (
                  <div key={opt.id} className="rounded-xl border-2 border-background">
                    <LenderLogo option={opt} size="sm" />
                  </div>
                ))}
              </div>
              <span className="text-sm font-medium">
                {compareList.length} selected
              </span>
              <Button onClick={() => { track("compare_opened", { count: compareList.length }); setShowComparison(true); }}>
                <Scale className="w-4 h-4 mr-2" />
                Compare
              </Button>
            </div>
          </motion.div>
        )}

        {/* Options Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 pb-24">
          {processedOptions.map((option, index) => (
            <FinanceCard
              key={option.id}
              option={option}
              index={index}
              isSelected={false}
              onSelect={() => {}}
              onCompare={toggleCompare}
              isComparing={compareList.some(o => o.id === option.id)}
              funnelContext={funnelContext}
              hideMatchScore={false}
              amount={amount}
            />
          ))}
        </div>

        {processedOptions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No options match your current filters.</p>
            <Button onClick={resetFilters} variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset Filters
            </Button>
          </div>
        )}
      </main>

      {/* Disclaimer */}
      <div className="max-w-6xl mx-auto px-6 pb-8">
        <p className="text-xs text-muted-foreground leading-relaxed border-t border-border pt-6">
          <strong>Disclaimer:</strong> Cadu operates an informational marketplace and is not a lender, creditor, financial institution, or financial advisor. Cadu does not originate loans or make credit decisions. All loan approvals, rates, fees, and terms are determined solely by the applicable third-party financial service provider. Displayed rates, terms, and offers are approximate, for informational purposes only, and subject to change without notice. They may vary based on your individual creditworthiness, state of residence, and other factors. Cadu does not guarantee that you will be matched with a provider or receive a loan offer. Cadu may receive compensation from providers when users click links, submit information, apply for, or obtain financing — this may influence product placement. Always verify current terms directly with the lender before applying. The information on this site should not be relied upon as financial, legal, or tax advice. Rates and terms shown were last verified in October 2026.
        </p>
      </div>

      {/* Comparison Modal */}
      <ComparisonModal
        isOpen={showComparison}
        onClose={() => setShowComparison(false)}
        options={compareList}
        funnelContext={funnelContext}
      />

      {/* Advisor FAB — visible to all users */}
      <button
        onClick={() => { track("advisor_opened", { procedure }); setShowAdvisor(true); }}
        className={`fixed right-4 md:right-6 z-[199] ${compareList.length > 0 ? "bottom-40 md:bottom-28" : "bottom-20 md:bottom-6"} flex items-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-full shadow-lg hover:bg-primary/90 transition-all`}
      >
        <Sparkles className="w-4 h-4" />
        <span className="text-sm font-medium">Ask Advisor</span>
      </button>

      <AdvisorDrawer open={showAdvisor} onOpenChange={setShowAdvisor} />
    </div>
  );
}