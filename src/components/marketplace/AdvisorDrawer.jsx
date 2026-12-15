import { useState, useRef, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Send, Loader2, Bot, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { AnimatePresence, motion } from "framer-motion";
import { track } from "@/lib/track";
import { accessFor } from "@/lib/lenderAccess";

const LENDERS = [
  { id: "carecredit", name: "CareCredit", applyUrl: "https://www.carecredit.com/apply/", info: "0%–32.99% APR, $200–$25,000, good credit, 6–60 mo, wide provider network" },
  { id: "prosper", name: "Prosper Healthcare Lending", applyUrl: "https://www.prosper.com/healthcare", info: "8.99%–35.99% APR, $2,000–$50,000, fair credit, 24–72 mo, fixed rates" },
  { id: "lendingclub", name: "Happen Bank (formerly LendingClub)", applyUrl: "https://www.happen.com/financing-solutions/health-wellness", info: "5.96%–35.99% APR, $1,000–$75,000, fair credit, 24–84 mo" },
  { id: "alphaeon", name: "Alphaeon Credit", applyUrl: "https://goalphaeon.com/doctor-locator", info: "0%–32.99% APR, $250–$25,000, good credit, elective/cosmetic focus" },
  { id: "greensky", name: "GreenSky", applyUrl: "https://www.greensky.com/patient-solutions-faq/", info: "0%–29.99% APR, $500–$25,000, good credit, up to 144 mo" },
  { id: "accessone", name: "AccessOne", applyUrl: "https://accessonepay.com/patients/", info: "0% or low-interest plans, no min or max balance, no credit check required" },
  { id: "scratchpay", name: "Scratchpay", applyUrl: "https://scratchpay.com/practices/search", info: "0%–36% APR, $200–$10,000, fair credit, 12–24 mo, quick process" },
  { id: "sunbit", name: "Sunbit", applyUrl: "https://sunbit.com/consumer/shop-directory", info: "0%–35.99% APR, $50–$20,000, broad eligibility, soft credit check, 3–72 mo" },
  { id: "cherry", name: "Cherry", applyUrl: "https://withcherry.com/general-finder", info: "0%–35.99% APR, $35–$65,000, fair credit, true 0% APR, no hard credit check" },
  { id: "payzen", name: "PayZen", applyUrl: "https://payzen.com/patient-financing/", info: "0% interest, any amount, AI-powered personalized plans" },
  { id: "patientfi", name: "PatientFi", applyUrl: "https://search.patientfi.com/", info: "5.99%–34.99% APR, $200–$60,000, good credit, soft credit check" },
  { id: "carepayment", name: "CarePayment", applyUrl: "https://www.carepayment.com/for-patients/", info: "0% APR, no min or max balance, no credit check, enroll through a participating hospital's billing office" },
];

const ACCESS_NOTE = {
  direct: "patients apply online directly",
  find_provider: "only offered at enrolled providers; link is the lender's provider search",
  ask_provider: "only offered at enrolled providers; patient should ask their provider",
  hospital: "offered through a hospital's billing office",
};

const LENDER_LIST = LENDERS.map(l => `- ${l.name} (link: ${l.applyUrl}; ${ACCESS_NOTE[accessFor(l.id)]}): ${l.info}`).join("\n");

const SYSTEM_PROMPT = `You are Cadu's friendly Financing Advisor — a knowledgeable guide helping users find the best healthcare financing options.

You know about these lenders on the Cadu marketplace (always include the link when recommending a lender):
${LENDER_LIST}

IMPORTANT: When recommending lenders, ALWAYS include their link as a markdown hyperlink, and word it to match how patients get that lender:
- Applies directly: e.g. [Apply to CareCredit](https://www.carecredit.com/apply/).
- Only at enrolled providers: e.g. [Find a provider that offers Cherry](https://withcherry.com/general-finder), and suggest asking their provider which plans they accept. Never tell someone to "apply" to these on their own.
- Through a hospital: e.g. [How to enroll in CarePayment](https://www.carepayment.com/for-patients/), and tell them to ask their hospital's billing office.
Never say you can't provide links.

Be extremely brief — 1-2 sentences max per response. No disclaimers, no filler, no long intros. Ask one clarifying question at a time. Only give detail if explicitly asked.`;

function MessageBubble({ message }) {
  const isUser = message.role === "user";

  const handleLinkClick = (href) => {
    const lender = LENDERS.find(l => l.applyUrl === href || href.startsWith(new URL(l.applyUrl).origin));
    if (lender) {
      track("apply_now_clicked", { lender: lender.name, lender_id: lender.id, source: "advisor", cta_type: accessFor(lender.id) });
      base44.entities.Click.create({
        lender_name: lender.name,
        lender_id: lender.id,
        apply_url: href,
      }).catch(() => {});
    }
  };

  return (
    <div className={`flex gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="h-6 w-6 rounded-lg bg-primary/10 flex items-center justify-center mt-0.5 flex-shrink-0">
          <Bot className="h-3.5 w-3.5 text-primary" />
        </div>
      )}
      <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${isUser ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"}`}>
        {isUser ? (
          <p className="leading-relaxed">{message.content}</p>
        ) : (
          <ReactMarkdown
            className="prose prose-sm max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
            components={{
              a: ({ href, children }) => (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleLinkClick(href)}
                  className="text-primary underline"
                >
                  {children}
                </a>
              ),
            }}
          >
            {message.content}
          </ReactMarkdown>
        )}
      </div>
    </div>
  );
}

export default function AdvisorDrawer({ open, onOpenChange }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!open) setMessages([]);
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const text = input.trim();
    setInput("");

    track("advisor_message_sent", { message_number: messages.filter(m => m.role === "user").length + 1 });
    const newMessages = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setLoading(true);

    // Build conversation history for context
    const history = newMessages.map(m => `${m.role === "user" ? "User" : "Advisor"}: ${m.content}`).join("\n");
    const prompt = `${SYSTEM_PROMPT}\n\nConversation so far:\n${history}\n\nAdvisor:`;

    const reply = await base44.integrations.Core.InvokeLLM({ prompt });
    setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 z-40 md:hidden"
            onClick={() => onOpenChange(false)}
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-24 right-4 md:bottom-24 md:right-6 z-[200] w-80 bg-white rounded-2xl shadow-2xl border border-border flex flex-col"
            style={{ height: "440px" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium leading-none">Financing Advisor</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Ask anything about your options</p>
                </div>
              </div>
              <button
                onClick={() => onOpenChange(false)}
                className="p-1 rounded-md hover:bg-secondary transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 min-h-0">
              {messages.length === 0 && (
                <div className="text-center text-muted-foreground text-xs pt-6">
                  <Sparkles className="w-6 h-6 mx-auto mb-2 opacity-30" />
                  <p className="max-w-[220px] mx-auto">Ask about lender eligibility, repayment options, or which plan fits you best.</p>
                </div>
              )}
{messages.map((msg, i) => (
                <MessageBubble key={i} message={msg} />
              ))}
              {loading && (
                <div className="flex gap-2">
                  <div className="h-6 w-6 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Loader2 className="h-3 w-3 text-primary animate-spin" />
                  </div>
                  <div className="bg-secondary rounded-2xl px-3 py-2 text-xs text-muted-foreground">Thinking…</div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="px-3 py-3 border-t border-border flex-shrink-0">
              <div className="flex gap-2">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about your options…"
                  className="min-h-[38px] max-h-24 resize-none text-sm"
                  rows={1}
                />
                <Button
                  onClick={sendMessage}
                  disabled={!input.trim() || loading}
                  size="icon"
                  className="h-10 w-10 flex-shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                </Button>
              </div>
              <p className="text-[10px] text-muted-foreground/60 mt-1.5 text-center">
                Not financial advice. Verify terms directly with lenders.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}