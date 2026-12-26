"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useConcierge } from "@/context/ConciergeContext";
import { Sparkles, Send } from "lucide-react";

const QUICK_PROMPTS = [
  "2 BHK vs 3 BHK carpet area?",
  "MahaRERA PM1261012600748 details?",
  "Distance to Swargate & Nanded City?",
  "PMC stamp duty & female rebate?",
];

export default function ConciergePanel() {
  const { isConciergeOpen, setIsConciergeOpen } = useConcierge();
  const [mode, setMode] = useState<"lead" | "ai">("lead");
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", interest: "" });
  const [aiQuestion, setAiQuestion] = useState("");
  const [aiAnswer, setAiAnswer] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  const askGeminiAdvisor = async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setAiQuestion(trimmed);
    setAiLoading(true);
    setAiAnswer("");
    try {
      const res = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = (await res.json()) as { success?: boolean; answer?: string; message?: string };
      setAiAnswer(data.answer || data.message || "Please schedule a site visit for full details.");
    } catch {
      setAiAnswer("Unable to reach AI advisor right now. Please use VIP Callback or WhatsApp.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleNext = () => setStep(2);
  const handleBack = () => setStep(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: "VIP Lead: The Reserve Concierge Panel",
          Name: formData.name,
          Phone: formData.phone,
          Email: formData.email,
          Interest: formData.interest || "General Enquiry"
        })
      });
    } catch (error) {
      console.warn("Concierge lead submission note:", error);
    } finally {
      setIsSubmitting(false);
      setStep(3); // Success step
    }
    
    // Marketing Bridge: Push conversion event to DataLayer (GTM/GA4/Meta)
    const win = window as unknown as { dataLayer?: Record<string, unknown>[] };
    if (typeof window !== "undefined" && win.dataLayer) {
      win.dataLayer.push({
        event: "generate_lead",
        lead_source: formData.interest || "Organic SEO",
        project: "The Reserve"
      });
    }

    setTimeout(() => {
      setIsConciergeOpen(false);
      setStep(1);
      setFormData({ name: "", phone: "", email: "", interest: "" });
    }, 6000);
  };

  return (
    <AnimatePresence>
      {isConciergeOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#06160E]/95 backdrop-blur-2xl p-4"
        >
          {/* Close Button */}
          <button 
            onClick={() => setIsConciergeOpen(false)}
            aria-label="Close Concierge Panel"
            className="absolute top-8 right-8 md:top-12 md:right-12 text-[#D4AF37] hover:text-white transition-colors z-10 px-4 py-2 rounded-full bg-white/5 border border-white/10"
          >
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase">Close [✕]</span>
          </button>

          <div className="w-full max-w-3xl px-6 relative">
            {/* Mode Switcher */}
            <div className="flex items-center gap-2 mb-8">
              <button
                type="button"
                onClick={() => setMode("lead")}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  mode === "lead"
                    ? "bg-[#D4AF37] text-[#06160E]"
                    : "bg-white/5 text-white/75 border border-white/10 hover:bg-white/10"
                }`}
              >
                VIP Callback
              </button>
              <button
                type="button"
                onClick={() => setMode("ai")}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                  mode === "ai"
                    ? "bg-[#D4AF37] text-[#06160E]"
                    : "bg-white/5 text-white/75 border border-white/10 hover:bg-white/10"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Ask Gemini AI Advisor
              </button>
            </div>

            {mode === "ai" ? (
              <div className="space-y-6">
                <div>
                  <span className="font-sans text-[10px] tracking-[0.3em] text-[#d4af37] uppercase mb-2 block">
                    Grounded AI Property Advisor
                  </span>
                  <h2 className="font-serif text-3xl md:text-5xl text-white">
                    Ask anything about The Reserve &amp; Vyana
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => askGeminiAdvisor(q)}
                      className="px-3.5 py-2 rounded-full bg-white/5 hover:bg-[#D4AF37]/20 border border-white/15 text-xs text-white/85 transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    askGeminiAdvisor(aiQuestion);
                  }}
                  className="flex gap-3"
                >
                  <input
                    type="text"
                    value={aiQuestion}
                    onChange={(e) => setAiQuestion(e.target.value)}
                    placeholder="Ask about 2/3 BHK carpet area, RERA, pricing, or commute..."
                    className="flex-1 px-4 py-3.5 rounded-2xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
                  />
                  <button
                    type="submit"
                    disabled={aiLoading || !aiQuestion.trim()}
                    aria-label="Ask AI Advisor"
                    className="px-6 py-3.5 rounded-2xl bg-[#D4AF37] text-[#06160E] font-bold text-xs uppercase tracking-wider disabled:opacity-50 cursor-pointer flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{aiLoading ? "Thinking..." : "Ask"}</span>
                  </button>
                </form>

                {aiAnswer && (
                  <div className="p-6 rounded-2xl bg-[#0B2316] border border-[#D4AF37]/30 text-sm text-[#C8D6CF] leading-relaxed whitespace-pre-line">
                    {aiAnswer}
                  </div>
                )}
              </div>
            ) : (
            <AnimatePresence mode="wait">
              {/* Step 1: Contact Info */}
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex flex-col gap-12"
                >
                  <div>
                    <span className="font-sans text-[10px] tracking-[0.3em] text-[#d4af37] uppercase mb-4 block">VIP Concierge</span>
                    <h2 className="font-serif text-5xl md:text-7xl text-white mb-4">How may we address you?</h2>
                  </div>
                  
                  <div className="flex flex-col gap-8">
                    <input 
                      type="text" 
                      placeholder="Your Full Name" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="bg-transparent border-b border-white/20 pb-4 text-3xl font-serif text-white focus:outline-none focus:border-[#d4af37] placeholder:text-white/20 transition-colors"
                    />
                    <input 
                      type="tel" 
                      placeholder="Contact No" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="bg-transparent border-b border-white/20 pb-4 text-3xl font-serif text-white focus:outline-none focus:border-[#d4af37] placeholder:text-white/20 transition-colors"
                    />
                    <input 
                      type="email" 
                      placeholder="Email ID" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="bg-transparent border-b border-white/20 pb-4 text-3xl font-serif text-white focus:outline-none focus:border-[#d4af37] placeholder:text-white/20 transition-colors"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button 
                      onClick={handleNext}
                      aria-label="Continue to next step"
                      disabled={!formData.name || (!formData.email && !formData.phone)}
                      className="px-10 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38F24] text-[#06160E] font-sans text-xs tracking-[0.2em] uppercase font-bold hover:bg-white transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      Continue &rarr;
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Interests */}
              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex flex-col gap-12"
                >
                  <div>
                    <button onClick={handleBack} aria-label="Go back to previous step" className="text-[#D4AF37] text-xs mb-8 hover:text-white flex items-center gap-2 cursor-pointer">&larr; Back</button>
                    <h2 className="font-serif text-5xl md:text-7xl text-white mb-4">What brings you to The Reserve?</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {["2 BHK Luxury", "3 BHK Premium", "Schedule Private Tour", "Investment Details"].map((opt) => (
                      <button 
                        key={opt}
                        onClick={() => setFormData({...formData, interest: opt})}
                        aria-label={`Select ${opt}`}
                        className={`p-8 text-left border rounded-2xl transition-all duration-300 cursor-pointer ${formData.interest === opt ? 'border-[#D4AF37] bg-[#D4AF37]/15' : 'border-white/10 hover:border-white/30 bg-white/5'}`}
                      >
                        <h4 className="font-serif text-2xl text-white">{opt}</h4>
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-end mt-8">
                    <button 
                      onClick={handleSubmit}
                      disabled={!formData.interest || isSubmitting}
                      aria-label="Submit Concierge Request"
                      className="px-10 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38F24] text-[#06160E] font-sans text-xs tracking-[0.2em] uppercase font-bold hover:bg-white transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? "Transmitting..." : "Request Callback"}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Success */}
              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center gap-6"
                >
                  <div className="w-20 h-20 rounded-full border border-[#d4af37] flex items-center justify-center text-[#d4af37] text-3xl">
                    ✓
                  </div>
                  <h2 className="font-serif text-4xl md:text-5xl text-white">Request Received</h2>
                  <p className="font-serif text-lg md:text-xl text-white/70 max-w-md">
                    Thank you, {formData.name.split(' ')[0]}. A member of our concierge team will contact you shortly.
                  </p>
                  <a
                    href={`https://wa.me/917744009295?text=${encodeURIComponent(`Hi, I requested concierge callback for The Reserve by Kolte-Patil (${formData.interest || 'Luxury Residences'}). My name is ${formData.name}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-2 px-8 py-3 rounded-full bg-[#25D366] text-slate-950 font-bold text-xs uppercase tracking-wider hover:bg-white transition-all shadow-lg"
                  >
                    <span>Instant WhatsApp VIP Connect 💬</span>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
