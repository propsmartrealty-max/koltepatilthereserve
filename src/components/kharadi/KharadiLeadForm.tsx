"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";

export default function KharadiLeadForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    configuration: "3 BHK Luxury — Kharadi New Launch",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          interest: formData.configuration,
          source: "Kolte-Patil Kharadi New Launch Standalone Page",
        }),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="p-6 rounded-2xl bg-[#0B2B1B] border border-[#D4AF37]/40 text-center space-y-3">
        <CheckCircle2 className="w-8 h-8 text-[#D4AF37] mx-auto" />
        <h3 className="font-serif text-xl text-white">Priority Registration Confirmed</h3>
        <p className="text-xs text-white/75 leading-relaxed">
          Thank you, {formData.name}. Our East Pune Kharadi sales desk will share the pre-launch floor plans, MahaRERA dossier, and indicative cost sheet shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="kharadi-name" className="sr-only">Full Name</label>
          <input
            id="kharadi-name"
            type="text"
            required
            placeholder="Full Name *"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-white/60 text-sm focus:outline-none focus:border-[#D4AF37]"
          />
        </div>
        <div>
          <label htmlFor="kharadi-phone" className="sr-only">Phone or WhatsApp Number</label>
          <input
            id="kharadi-phone"
            type="tel"
            required
            placeholder="Phone / WhatsApp *"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-white/60 text-sm focus:outline-none focus:border-[#D4AF37]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="kharadi-email" className="sr-only">Email Address</label>
          <input
            id="kharadi-email"
            type="email"
            required
            placeholder="Email Address *"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-white/60 text-sm focus:outline-none focus:border-[#D4AF37]"
          />
        </div>
        <div>
          <label htmlFor="kharadi-config" className="sr-only">Preferred Residence Configuration</label>
          <select
            id="kharadi-config"
            value={formData.configuration}
            onChange={(e) => setFormData({ ...formData, configuration: e.target.value })}
            className="w-full px-4 py-3.5 rounded-xl bg-[#081E13] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
          >
            <option value="2 BHK Premium — Kharadi New Launch">2 BHK Premium — Kharadi New Launch</option>
            <option value="3 BHK Luxury — Kharadi New Launch">3 BHK Luxury — Kharadi New Launch</option>
            <option value="4 BHK / Penthouse — Kharadi New Launch">4 BHK / Penthouse — Kharadi New Launch</option>
            <option value="Pre-Launch Brochure & Floor Plans">Pre-Launch Brochure &amp; Floor Plans</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B38F24] text-[#06160E] text-xs font-bold uppercase tracking-widest hover:from-white hover:to-white transition-all inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          <Send className="w-3.5 h-3.5" />
          <span>{status === "submitting" ? "Submitting..." : "Get Kharadi Launch Dossier"}</span>
        </button>
        <a
          href="https://wa.me/917744009295?text=Hello%20Kolte%20Patil%20East%20Pune%20Desk%2C%20please%20share%20the%20official%20Kharadi%20New%20Launch%20brochure%2C%20floor%20plans%20and%20price%20sheet."
          target="_blank"
          rel="noopener noreferrer"
          className="py-3.5 px-6 rounded-xl bg-white/5 border border-white/20 text-white text-xs font-bold uppercase tracking-widest hover:bg-[#25D366] hover:text-[#06160E] transition-colors inline-flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          <span>WhatsApp Desk</span>
        </a>
      </div>

      {status === "error" && (
        <p className="text-xs text-red-400">
          Could not submit right now. Please try again or use WhatsApp Desk.
        </p>
      )}
    </form>
  );
}
