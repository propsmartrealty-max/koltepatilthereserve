interface Env {
  LEAD_RECIPIENT_EMAIL?: string;
}

interface LeadPayload {
  _subject?: string;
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
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  let body: LeadPayload;
  try {
    body = (await context.request.json()) as LeadPayload;
  } catch {
    return new Response(
      JSON.stringify({ success: false, message: "Invalid JSON payload." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const name = (body.Name || "").trim();
  const phone = (body.Phone || "").trim();
  const email = (body.Email || "").trim();
  if (!name || (!phone && !email)) {
    return new Response(
      JSON.stringify({ success: false, message: "Name and either phone or email are required." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const upstream = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: body._subject || "VIP Lead: The Reserve by Kolte Patil",
        Name: name,
        Phone: phone,
        Email: email,
        Interest: body.Interest || "General Enquiry",
      }),
    });

    console.log(JSON.stringify({ event: "lead_submit", ok: upstream.ok, interest: body.Interest || "General Enquiry" }));

    return new Response(
      JSON.stringify({ success: upstream.ok }),
      {
        status: upstream.ok ? 200 : 502,
        headers: { "Content-Type": "application/json", "X-Robots-Tag": "noindex" },
      }
    );
  } catch {
    return new Response(
      JSON.stringify({ success: false, message: "Upstream delivery failed." }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }
};
