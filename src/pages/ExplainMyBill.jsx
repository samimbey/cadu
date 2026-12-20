import { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Helmet } from "react-helmet-async";
import { ArrowRight, CheckCircle, ChevronDown, ChevronUp, Phone, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import NavMenu from "@/components/marketplace/NavMenu";
import RelatedPages from "@/components/RelatedPages";
import ExplainMyBill from "@/components/calculators/ExplainMyBill";

const LAST_REVIEWED = "December 2026";

const sources = [
  {
    label: "CMS: Your medical bill rights when you're not using insurance (good faith estimates)",
    href: "https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/know-your-rights/without-insurance",
  },
  {
    label: "CMS: Dispute a bill that's $400+ over your good faith estimate",
    href: "https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/get-help/dispute-medical-bill",
  },
  {
    label: "CMS: How to apply for hospital financial assistance",
    href: "https://www.cms.gov/medical-bill-rights/help/guides/financial-assistance",
  },
  {
    label: "IRS: Financial assistance policies at nonprofit hospitals (Section 501(r))",
    href: "https://www.irs.gov/charities-non-profits/financial-assistance-policies-faps",
  },
  {
    label: "CFPB: Medical debt and your credit report",
    href: "https://www.consumerfinance.gov/about-us/blog/medical-debt-anything-already-paid-or-under-500-should-no-longer-be-on-your-credit-report",
  },
  {
    label: "AnnualCreditReport.com: Get your free credit reports",
    href: "https://www.annualcreditreport.com",
  },
];

const PAGE_TITLE = "Explain My Medical Bill: How to Read, Check & Negotiate It | Cadu";
const PAGE_DESCRIPTION =
  "Upload your medical bill for a free plain-English breakdown, then learn how to spot billing errors, ask for financial assistance and negotiate what you owe.";

const faqs = [
  {
    q: "Can you really negotiate a medical bill?",
    a: "Often, yes. Providers regularly correct billing errors, apply financial assistance, offer self-pay or prompt-pay discounts, and set up payment plans. Start by asking for an itemized bill and checking it against your insurance Explanation of Benefits (EOB).",
  },
  {
    q: "What is an itemized bill and how do I get one?",
    a: "An itemized bill lists every individual charge, usually with a billing code, date and price. The summary statement most people receive does not. Call the provider's billing office and ask for an itemized bill with billing codes. It is the starting point for spotting errors.",
  },
  {
    q: "What is the difference between a medical bill and an EOB?",
    a: "The bill comes from your provider and says what they are charging you. The Explanation of Benefits (EOB) comes from your insurer and shows what was billed, what the plan paid and what you are responsible for. The EOB is not a bill, but the amount you owe on the bill should match it.",
  },
  {
    q: "Do nonprofit hospitals have to offer financial assistance?",
    a: "Yes. Under federal tax law, nonprofit hospitals must have a written financial assistance policy and must accept applications for at least 240 days from the first bill after discharge. Many for-profit providers also offer assistance, so it is always worth asking.",
  },
  {
    q: "I don't have insurance and my bill is much higher than my estimate. What can I do?",
    a: "If you were uninsured or self-pay, providers usually must give you a good faith estimate when you schedule care at least 3 business days ahead. If the bill is at least $400 more than that provider's estimate, you may be able to dispute it through the federal patient-provider dispute process, generally within 120 days of the bill date.",
  },
  {
    q: "Will an unpaid medical bill hurt my credit?",
    a: "The three major credit bureaus do not report medical collections under $500, remove medical collections once they are paid, and wait a year before reporting unpaid medical collections. Larger unpaid medical collections can still appear after that, and some states have stronger protections.",
  },
  {
    q: "Is the Explain My Bill tool free? What happens to my bill?",
    a: "Yes, it is free. Your bill is stored privately and shared with the AI only through a link that expires after a few minutes. The explanation is educational, not financial, legal or medical advice, so always confirm details with your provider or insurer.",
  },
];

const errors = [
  "Duplicate charges for the same service, supply or medication",
  "Services, tests or supplies you never received",
  "Wrong dates, wrong patient details or the wrong insurance on file",
  "A code for a more complex visit or procedure than you actually had (upcoding)",
  "Separate charges for items that should be bundled into one procedure",
  "Insurance payments or adjustments that were never applied",
  "Out-of-network charges for emergency care or for providers you did not choose",
];

const steps = [
  {
    title: "Get the itemized bill and your EOB",
    body: "Ask the billing office for an itemized bill with billing codes. If you have insurance, find the matching Explanation of Benefits in your insurer's portal. You can't check a bill you can't see line by line.",
  },
  {
    title: "Check for errors before anything else",
    body: "Compare each line against the EOB and against what actually happened. Billing mistakes are common, and fixing one is the fastest way to lower a bill. Upload your bill above for a plain-English breakdown of every line.",
  },
  {
    title: "Ask about financial assistance",
    body: "Ask whether the provider has a financial assistance or charity care policy and request the application. Nonprofit hospitals must accept applications for at least 240 days from the first bill after discharge, and many reduce or forgive bills for patients under their income limits.",
  },
  {
    title: "Ask for the self-pay or prompt-pay price",
    body: "If insurance won't cover the bill, or you're uninsured, ask for the cash or self-pay rate. Many providers also discount a balance you can pay in one lump sum. Ask exactly what discount is available and get it in writing.",
  },
  {
    title: "Use your No Surprises Act rights",
    body: "If you were uninsured or self-pay and the bill is at least $400 more than that provider's good faith estimate, you may be able to dispute it. If you have insurance, you're generally protected from surprise out-of-network bills for emergency care.",
  },
  {
    title: "Set up a payment plan, in writing",
    body: "If you still owe money, ask for an interest-free payment plan and the longest term available. Get the terms in writing and confirm the account won't be sent to collections while you keep to the plan.",
  },
];

const callScript = [
  "\"Can you send me an itemized bill with the billing codes for each charge?\"",
  "\"I found a charge I don't think is right. Can you review it and put my account on hold while you do?\"",
  "\"Do you have a financial assistance or charity care policy? How do I apply?\"",
  "\"What is your self-pay price, and is there a discount if I pay in full?\"",
  "\"Can I set up an interest-free payment plan, and can you confirm that in writing?\"",
];

function FAQ({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl p-6 cursor-pointer" onClick={() => setOpen((o) => !o)}>
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-semibold text-foreground">{q}</h3>
        {open ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        )}
      </div>
      {open && <p className="text-muted-foreground text-sm leading-relaxed mt-3">{a}</p>}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mt-12 pt-12 border-t border-border">
      <h2 className="text-2xl font-normal text-foreground mb-4" style={{ fontFamily: "var(--font-display)" }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function ExplainMyBillPage() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cadunow.com/ExplainMyBill" />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:site_name" content="Cadu" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          })}
        </script>
      </Helmet>

      <header className="border-b border-border px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link to={createPageUrl("Home")}>
            <span className="text-2xl font-light tracking-tight text-primary" style={{ fontFamily: "Georgia, serif" }}>
              cadu
            </span>
          </Link>
          <NavMenu />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-14">
        <p className="text-sm uppercase tracking-widest text-primary mb-4 font-medium">Free medical bill explainer</p>
        <h1 className="text-4xl font-normal text-foreground mb-5 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
          Explain My Medical Bill: How to Read, Check and Negotiate It
        </h1>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Medical bills are full of codes, abbreviations and adjustments that make it hard to tell what you actually owe,
          or whether you owe it at all. Upload a photo of your bill and we'll explain every line in plain English and
          flag charges worth questioning.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Below the tool, you'll find a step-by-step guide to spotting billing errors, asking for financial assistance and
          negotiating the balance before you pay.
        </p>
        <a
          href="#bill-tool"
          onClick={(e) => { e.preventDefault(); document.getElementById("bill-tool")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
          className="md:hidden flex items-center justify-center gap-2 w-full h-12 mb-6 rounded-xl bg-primary text-primary-foreground font-medium"
        >
          Upload your bill now <ArrowRight className="w-4 h-4" />
        </a>
        <div className="flex gap-3 p-4 mb-10 rounded-xl border border-border bg-secondary text-sm text-muted-foreground">
          <Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
          <p>
            <strong className="text-foreground">General information, not legal or financial advice.</strong> Your rights can
            depend on your state, your insurance plan and the provider. Last reviewed {LAST_REVIEWED}; see the official
            sources at the end of this page.
          </p>
        </div>

        <div id="bill-tool" className="scroll-mt-4 border border-border rounded-2xl p-4 sm:p-6 md:p-8 bg-white shadow-sm">
          <ExplainMyBill />
        </div>

        <Section title="How to read a medical bill">
          <p className="text-muted-foreground leading-relaxed mb-5">
            Most people receive a summary statement that shows a total and a due date. To understand what you're paying for,
            you need three documents side by side:
          </p>
          <div className="space-y-4 mb-6">
            {[
              {
                label: "The itemized bill",
                desc: "Every individual charge from the provider, usually with a date, a billing code and a price. Ask for it if you only received a summary.",
              },
              {
                label: "Your Explanation of Benefits (EOB)",
                desc: "Sent by your insurer, not the provider. It shows what was billed, what your plan paid, any discounts it negotiated and what you're responsible for. It isn't a bill, but your bill should match it.",
              },
              {
                label: "Any estimate you received",
                desc: "A quote or good faith estimate from before your care. Compare it with the final bill to see what changed.",
              },
            ].map(({ label, desc }) => (
              <div key={label} className="border border-border rounded-xl p-5">
                <p className="font-semibold text-foreground mb-1">{label}</p>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
          <p className="text-muted-foreground leading-relaxed mb-3">The codes you'll see most often:</p>
          <ul className="space-y-2">
            {[
              ["CPT / HCPCS codes", "identify the procedure, visit, test or supply you were charged for."],
              ["ICD-10 codes", "describe the diagnosis or reason for the care. A wrong one can cause insurance to deny a claim."],
              ["Revenue codes", "on hospital bills group charges by department, such as pharmacy, lab or room and board."],
              ["Adjustments", "are amounts written off by the provider, often because of your insurer's negotiated rate."],
              ["Patient responsibility", "is the part you're asked to pay after insurance, such as a deductible, copay or coinsurance."],
            ].map(([term, desc]) => (
              <li key={term} className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                <span className="text-muted-foreground">
                  <strong className="text-foreground font-semibold">{term}</strong> {desc}
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="7 common medical billing errors to check for">
          <p className="text-muted-foreground leading-relaxed mb-4">
            Billing mistakes are common, and catching one is often the quickest way to lower what you owe. Look for:
          </p>
          <ul className="space-y-2 mb-4">
            {errors.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            If something looks wrong, call the billing office, ask them to review it and ask that your account be put on
            hold while they do. Keep notes of who you spoke to and when.
          </p>
        </Section>

        <Section title="How to negotiate a medical bill, step by step">
          <ol className="space-y-5">
            {steps.map(({ title, body }, i) => (
              <li key={title} className="flex gap-4">
                <span className="w-7 h-7 rounded-full bg-primary/10 text-primary text-sm font-semibold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-5">
            <p className="font-semibold text-foreground text-sm mb-1">Free help applying for hospital financial assistance</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              <a href="https://dollarfor.org" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">Dollar For</a>{" "}
              is a national nonprofit that helps patients check whether they qualify for a hospital's charity care program and
              walks them through the application, free of charge. Cadu isn't affiliated with Dollar For.
            </p>
          </div>
        </Section>

        <Section title="What to say when you call the billing office">
          <div className="bg-secondary rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Phone className="w-4 h-4 text-primary" />
              <p className="font-semibold text-foreground text-sm">Questions to ask, in this order</p>
            </div>
            <ul className="space-y-3">
              {callScript.map((line) => (
                <li key={line} className="text-sm text-foreground leading-relaxed">
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-muted-foreground leading-relaxed mt-4 text-sm">
            Stay polite and specific, and ask for anything you agree on to be confirmed in writing. If the bill is large or
            complicated, a medical billing advocate can review it and negotiate for you, usually for a fee.
          </p>
        </Section>

        <Section title="Medical bills and your credit">
          <p className="text-muted-foreground leading-relaxed mb-4">
            Under the major credit bureaus' current policies, medical collections under $500 aren't reported, paid medical
            collections are removed, and unpaid medical collections aren't added until a year after they go to collections.
            A federal rule that would have removed medical debt from credit reports entirely was struck down in 2025, so
            larger unpaid medical collections can still appear after that year.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Several states have stronger protections. If you see a medical collection on your report that shouldn't be there,
            you can dispute it with the credit bureau for free.
          </p>
        </Section>

        <Section title="When financing makes sense">
          <p className="text-muted-foreground leading-relaxed mb-4">
            Try the steps above first: correcting errors, financial assistance and an interest-free payment plan are usually
            cheaper than borrowing. If you still owe a balance you can't cover, financing can turn it into a fixed monthly
            payment. Compare the total cost, not just the monthly amount, and read the terms on any 0% offer carefully.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to={createPageUrl("Marketplace")}>
              <Button className="w-full sm:w-auto">
                Compare Financing Options <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to={createPageUrl("Calculators")}>
              <Button variant="outline" className="w-full sm:w-auto">
                Estimate Monthly Payments
              </Button>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Struggling with a bill you can't pay?{" "}
            <Link to="/cant-afford-medical-bill" className="text-primary underline underline-offset-2">
              See your options if you can't afford a medical bill
            </Link>
            .
          </p>
        </Section>

        <Section title="When to get professional help">
          <p className="text-muted-foreground leading-relaxed mb-4">
            This guide covers the common steps, but some situations call for an expert. Consider getting help if:
          </p>
          <ul className="space-y-2 mb-4">
            {[
              ["The bill is large or complicated,", "for example a hospital stay or surgery: a medical billing advocate can review it and negotiate for you, usually for a fee."],
              ["Your insurer denied a claim:", "your plan must explain how to appeal, and your state insurance department can help if the appeal stalls."],
              ["You're being sued, threatened with legal action or contacted by collectors you think are acting unfairly:", "talk to a consumer lawyer or local legal aid office, or contact your state attorney general's consumer protection office."],
              ["You think a surprise-billing rule was broken:", "you can submit a complaint through the federal No Surprises Help Desk at cms.gov."],
            ].map(([lead, rest]) => (
              <li key={lead} className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                <span className="text-muted-foreground">
                  <strong className="text-foreground font-semibold">{lead}</strong> {rest}
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <section className="mt-16 pt-12 border-t border-border">
          <h2 className="text-2xl font-normal text-foreground mb-8" style={{ fontFamily: "var(--font-display)" }}>
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <FAQ key={faq.q} {...faq} />
            ))}
          </div>
        </section>

        <section className="mt-16 pt-12 border-t border-border">
          <h2 className="text-xl font-normal text-foreground mb-2" style={{ fontFamily: "var(--font-display)" }}>
            Sources
          </h2>
          <p className="text-sm text-muted-foreground mb-4">Last reviewed {LAST_REVIEWED}. Rules can change, so check the official pages below.</p>
          <ul className="space-y-2">
            {sources.map(({ label, href }) => (
              <li key={href} className="text-sm">
                <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <p className="text-xs text-muted-foreground mt-12 pb-8 leading-relaxed">
          This page is general information, not financial, legal or medical advice. Rules and protections can vary by state
          and by plan. Cadu operates an informational marketplace and is not a lender, creditor, medical billing service or
          financial advisor. Cadu does not originate loans or make credit decisions, and may receive compensation from
          providers when users click links or obtain financing.
        </p>

        <RelatedPages currentPage="ExplainMyBill" />
      </main>
    </div>
  );
}
