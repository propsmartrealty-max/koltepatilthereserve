interface Env {
  LEAD_RECIPIENT_EMAIL?: string;
}

interface LeadPayload {
  _subject?: string;
  _gotcha?: string;
  Name?: string;
  Phone?: string;
  Email?: string;
  Interest?: string;
}

export const onRequestPost = async (context: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  const recipient = context.env.LEAD_RECIPIENT_EMAIL;
  if (!recipient) {
    return new Response(
      JSON.stringify({ success: false, message: "Lead service not configured." }),
      { status: 500, headers: { "Content-Type": "application/json", "X-Robots-Tag": "noindex" } }
    );
  }

  let body: LeadPayload;
  try {
    body = (await context.request.json()) as LeadPayload;
  } catch {
    return new Response(
      JSON.stringify({ success: false, message: "Invalid JSON payload." }),
      { status: 400, headers: { "Content-Type": "application/json", "X-Robots-Tag": "noindex" } }
    );
  }

  // Honeypot anti-spam check
  if (body._gotcha && body._gotcha.trim().length > 0) {
    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { "Content-Type": "application/json", "X-Robots-Tag": "noindex" } }
    );
  }

  const name = (body.Name || "").trim().slice(0, 100);
  const phone = (body.Phone || "").trim().slice(0, 30);
  const email = (body.Email || "").trim().slice(0, 120);
  const interest = (body.Interest || "General Enquiry").trim().slice(0, 120);

  if (name.length < 2 || (!phone && !email)) {
    return new Response(
      JSON.stringify({ success: false, message: "Valid name and phone or email are required." }),
      { status: 400, headers: { "Content-Type": "application/json", "X-Robots-Tag": "noindex" } }
    );
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new Response(
      JSON.stringify({ success: false, message: "Invalid email format." }),
      { status: 400, headers: { "Content-Type": "application/json", "X-Robots-Tag": "noindex" } }
    );
  }

  try {
    const upstream = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: "https://koltepatil.digital",
        Referer: "https://koltepatil.digital/",
      },
      body: JSON.stringify({
        _subject: body._subject || "VIP Lead: The Reserve by Kolte Patil",
        _template: "table",
        _captcha: "false",
        Name: name,
        Phone: phone,
        Email: email,
        Interest: interest,
        Source: "https://koltepatil.digital",
        Timestamp_IST: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      }),
    });

    console.log(JSON.stringify({ event: "lead_submit", ok: upstream.ok, status: upstream.status, interest }));

    return new Response(
      JSON.stringify({ success: upstream.ok }),
      {
        status: upstream.ok ? 200 : 502,
        headers: { "Content-Type": "application/json", "X-Robots-Tag": "noindex" },
      }
    );
  } catch {
    console.log(JSON.stringify({ event: "lead_submit", ok: false, error: "upstream_exception", interest }));
    return new Response(
      JSON.stringify({ success: false, message: "Upstream delivery failed." }),
      { status: 502, headers: { "Content-Type": "application/json", "X-Robots-Tag": "noindex" } }
    );
  }
};
