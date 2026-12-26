interface Env {
  GEMINI_API_KEY?: string;
}

interface ConciergeQuery {
  question?: string;
}

const SYSTEM_CONTEXT = `You are the official AI Property Advisor for The Reserve by Kolte-Patil (Vyana Phase 1) at Vadgaon Khurd, Sinhgad Road, Pune - 411041.
Verified facts only:
- Developer: Kolte-Patil Developers Ltd (NSE: KOLTEPATIL, BSE: 532924).
- MahaRERA: PM1261012600748 (Vyana Phase-I — Towers T5, T6, T7; G+21 floors, 487 units).
- Master Layout: 21.03 acres along the Mutha River with NDA Hill views and 70%+ open green spaces.
- Configurations: 2 BHK (791 sq.ft. RERA carpet, from ₹85 Lacs*), 2.5 BHK, and 3 BHK (1,016 sq.ft. RERA carpet, from ₹1.25 Cr*).
- Amenities: 19,750 sq.ft. clubhouse, 84x27 ft. adult pool, 14x18 ft. kids pool, pickleball court, 30% EV-enabled parking.
- Connectivity: 3 mins Nanded Fata, 7 mins Warje/NH-48, 12 mins Swargate Metro via Sinhgad Road Elevated Flyover, 5 mins Pune Ring Road.
- Taxes (PMC): 7% standard stamp duty (6% with 1% Maharashtra female owner/co-owner concession) + ₹30,000 registration cap.
Keep answers concise, helpful, factual, and direct buyers to schedule a site visit or request the official cost sheet.`;

export const onRequestPost = async (context: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  const apiKey = context.env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({ success: false, message: "AI advisor is not configured." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  let body: ConciergeQuery;
  try {
    body = (await context.request.json()) as ConciergeQuery;
  } catch {
    return new Response(
      JSON.stringify({ success: false, message: "Invalid JSON payload." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const question = (body.question || "").trim().slice(0, 500);
  if (!question) {
    return new Response(
      JSON.stringify({ success: false, message: "Question is required." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_CONTEXT }] },
          contents: [{ role: "user", parts: [{ text: question }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 350 },
        }),
      }
    );

    if (!resp.ok) {
      return new Response(
        JSON.stringify({ success: false, message: "Unable to generate response right now." }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    const data = (await resp.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const answer = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    console.log(JSON.stringify({ event: "concierge_query", model: "gemini-3.5-flash-lite", ok: true }));

    return new Response(
      JSON.stringify({ success: true, answer }),
      { status: 200, headers: { "Content-Type": "application/json", "X-Robots-Tag": "noindex" } }
    );
  } catch {
    return new Response(
      JSON.stringify({ success: false, message: "Upstream request failed." }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }
};
