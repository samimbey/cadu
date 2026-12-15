import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ExternalLink, Check, Info, AlertTriangle, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { base44 } from "@/api/base44Client";
import { track } from "@/lib/track";
import { accessFor, ctaLabelFor } from "@/lib/lenderAccess";
import { useState } from "react";

const LOGO_BASE = "https://media.base44.com/images/public/699ddfc1277ab7410d96d61c/";
const LENDER_LOGOS = {
  carecredit: "cf2cd49be326558ca4379818ad0ea6f5_lender-carecredit.jpg",
  prosper: "b6db391315e41d51fc8b6cb27730c5d3_lender-prosper.jpg",
  lendingclub: "054918b66b89eb3cd7e572d8f2b22659_lender-happen.jpg",
  alphaeon: "cede8bb92c5e58a1f44712c93cb0f5fe_lender-alphaeon.png",
  greensky: "e789b27559747e4a02d0f324f3e0ffa1_lender-greensky.png",
  accessone: "58cf33b826d3f5c0c0178c8990aab9dd_lender-accessone.png",
  scratchpay: "b40d0b3adb83a3d1fa53145e98cfdd4c_lender-scratchpay.jpg",
  sunbit: "865344170a0da024775840c8d31c746d_lender-sunbit.jpg",
  cherry: "bdd50f6a03962a4ec1de41f81e09ce65_lender-cherry.png",
  payzen: "b1015c2a49cd324db357c0388f25e036_lender-payzen.png",
  patientfi: "f003bb4e841afae84e4d0b7bc95efa59_lender-patientfi.svg",
  carepayment: "732d367a68ba7ef6376c1f88514bea2e_lender-carepayment.jpg",
};

export function LenderLogo({ option, size = "md" }) {
  const [failed, setFailed] = useState(false);
  const file = LENDER_LOGOS[option.id];
  const initials = option.name.split(" ").map(w => w[0]).slice(0, 2).join("");
  const box = size === "sm" ? "w-9 h-9 rounded-lg" : "w-14 h-14 rounded-xl";
  if (!file || failed) {
    return (
      <div className={cn(box, "bg-primary flex items-center justify-center flex-shrink-0")}>
        <span className={cn("text-primary-foreground font-bold", size === "sm" ? "text-xs" : "text-lg")}>{initials}</span>
      </div>
    );
  }
  return (
    <div className={cn(box, "bg-white border border-slate-200 flex items-center justify-center flex-shrink-0 overflow-hidden")}>
      <img
        src={LOGO_BASE + file}
        alt={`${option.name} logo`}
        loading="lazy"
        className="w-full h-full object-contain"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

const CREDIT_NEEDED = { poor: "Low or none OK", fair: "Fair (620+)", good: "Good (680+)", excellent: "Excellent (720+)" };
const EST_TERM = 24;

const nums = (s) => (String(s || "").match(/\d[\d,]*(\.\d+)?/g) || []).map(n => parseFloat(n.replace(/,/g, "")));

function monthlyPayment(principal, aprPct, months) {
  const r = aprPct / 1200;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

// Rough monthly payment range for the visitor's amount, from the lender's APR range and terms.
function estimatePayment(option, amount) {
  if (!amount) return null;
  const aprs = nums(option.aprRange);
  if (!aprs.length) return null;
  const lowApr = aprs[0];
  const highApr = aprs.length > 1 ? aprs[aprs.length - 1] : (/low interest/i.test(option.aprRange) ? null : aprs[0]);
  const terms = nums(option.repaymentTerms);
  let months = EST_TERM;
  if (terms.length >= 2) months = Math.min(Math.max(EST_TERM, terms[0]), terms[terms.length - 1]);
  else if (terms.length === 1 && /up to/i.test(option.repaymentTerms)) months = Math.min(EST_TERM, terms[0]);
  const lo = Math.round(monthlyPayment(amount, lowApr, months));
  const hi = highApr == null ? null : Math.round(monthlyPayment(amount, highApr, months));
  const range = nums(option.loanRange);
  let rangeNote = null;
  if (range.length >= 2) {
    if (amount > range[1]) rangeNote = `This lender's max is $${range[1].toLocaleString()} — less than your $${amount.toLocaleString()}.`;
    else if (amount < range[0]) rangeNote = `This lender's minimum is $${range[0].toLocaleString()}.`;
  }
  return { lo, hi, months, rangeNote };
}

function fitBadge(option) {
  if (option.creditFit === true) return { label: "Fits your credit", color: "bg-emerald-100 text-emerald-700 border-emerald-200" };
  if (option.creditFit === false) return { label: "Harder to qualify with your credit", color: "bg-amber-50 text-amber-800 border-amber-200" };
  if (option.lowCreditOk) return { label: "Low or no credit OK", color: "bg-emerald-100 text-emerald-700 border-emerald-200" };
  return null;
}

export default function FinanceCard({ option, index, isSelected, onSelect, onCompare, isComparing, hideMatchScore, funnelContext = {}, amount }) {
  const est = estimatePayment(option, amount);
  const badge = !hideMatchScore ? fitBadge(option) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 3) * 0.08 }}
      className="h-full"
    >
      <Card className={cn(
        "relative overflow-hidden transition-all duration-300 hover:shadow-lg h-full",
        isSelected && "ring-2 ring-primary shadow-lg"
      )}>
        <CardContent className="p-6 flex flex-col h-full">
          {/* Header: logo, name, and (when relevant) one fit label */}
          <div className="flex items-center gap-3 mb-3">
            <LenderLogo option={option} />
            <div className="min-w-0">
              <h3 className="font-bold text-lg text-foreground leading-tight">{option.name}</h3>
              {badge && (
                <span className={cn("inline-block mt-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border", badge.color)}>
                  {badge.label}
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {option.description}
          </p>

          {/* The number people care about most */}
          {est && (
            <div className="rounded-lg bg-primary/5 border border-primary/15 px-4 py-3 mb-3">
              <p className="text-xl font-bold text-foreground">
                {est.hi == null
                  ? `From $${est.lo.toLocaleString()}/mo`
                  : est.lo === est.hi
                    ? `About $${est.lo.toLocaleString()}/mo`
                    : `$${est.lo.toLocaleString()} – $${est.hi.toLocaleString()}/mo`}
              </p>
              <p className="text-xs text-muted-foreground">
                Est. for ${amount.toLocaleString()} over {est.months} months
              </p>
              {est.rangeNote && <p className="text-xs text-amber-700 mt-1">{est.rangeNote}</p>}
            </div>
          )}

          {/* Three quick facts */}
          <dl className="grid grid-cols-3 gap-2 mb-3 text-center">
            <div className="bg-muted/50 rounded-lg px-2 py-2">
              <dt className="text-[11px] text-muted-foreground">APR</dt>
              <dd className="text-sm font-semibold text-foreground leading-snug">{option.aprRange}</dd>
            </div>
            <div className="bg-muted/50 rounded-lg px-2 py-2">
              <dt className="text-[11px] text-muted-foreground">Credit</dt>
              <dd className="text-sm font-semibold text-foreground leading-snug">{CREDIT_NEEDED[option.minCredit] || option.minCredit}</dd>
            </div>
            <div className="bg-muted/50 rounded-lg px-2 py-2">
              <dt className="text-[11px] text-muted-foreground">Amounts</dt>
              <dd className="text-sm font-semibold text-foreground leading-snug">{option.loanRange}</dd>
            </div>
          </dl>

          {/* At most one short heads-up per card */}
          {option.deferredInterest ? (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger className="flex items-start gap-1.5 text-left text-xs text-amber-800 mb-3">
                  <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  <span><span className="font-semibold">Deferred interest:</span> pay the promo balance off in time, or interest is charged back to day one.</span>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-xs max-w-xs">If the promo balance isn't paid in full by the end of the promo period, you may be charged interest back to the original purchase date.</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ) : option.viaProvider ? (
            <p className="flex items-start gap-1.5 text-xs text-blue-800 mb-3">
              <Building2 className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
              <span><span className="font-semibold">Ask your hospital:</span> offered through hospital billing offices that use {option.name}.</span>
            </p>
          ) : (option.access === "find_provider" || option.access === "ask_provider") ? (
            <p className="flex items-start gap-1.5 text-xs text-blue-800 mb-3">
              <Building2 className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
              <span><span className="font-semibold">Through your provider:</span> only available at practices that offer {option.name}.</span>
            </p>
          ) : option.promoOffer ? (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger className="flex items-start gap-1.5 text-left text-xs text-muted-foreground mb-3">
                  <Check className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{option.promoOffer}{option.repaymentTerms ? ` · ${option.repaymentTerms}` : ""}</span>
                  <Info className="w-3 h-3 flex-shrink-0 mt-0.5" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-xs max-w-xs">{option.promoDetails}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ) : option.repaymentTerms ? (
            <p className="flex items-start gap-1.5 text-xs text-muted-foreground mb-3">
              <Check className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
              <span>Terms: {option.repaymentTerms}</span>
            </p>
          ) : null}

          <div className="mt-auto">
          <p className="text-[11px] text-muted-foreground mb-2">
            Browsing on Cadu won't affect your credit. Estimates only — confirm terms with the lender.
          </p>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => onCompare(option)}
              className={cn(
                "flex-1 h-11 sm:h-8 text-sm sm:text-xs",
                isComparing && "bg-primary/10 border-primary"
              )}
            >
              {isComparing ? "Selected" : "Compare"}
            </Button>
            <Button 
              size="sm" 
              onClick={() => {
                track("apply_now_clicked", {
                  lender: option.name,
                  lender_id: option.id,
                  source: "card",
                  cta_type: accessFor(option.id),
                  position: index + 1,
                  match_score: option.matchScore ?? null,
                  ...funnelContext,
                });
                base44.entities.Click.create({ lender_name: option.name, lender_id: option.id, apply_url: option.applyUrl });
                window.open(option.applyUrl, '_blank');
              }}
              className="flex-1 h-11 sm:h-8 text-sm sm:text-xs bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {ctaLabelFor(option.id)}
              <ExternalLink className="w-4 h-4 ml-1" />
            </Button>
          </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}