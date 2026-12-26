const seoGuardianWorker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ status: "ok", worker: "koltepatil-seo-guardian" });
    }
    const report = await runCalibration(env);
    return Response.json(report, {
      headers: { "X-Robots-Tag": "noindex, nofollow" },
    });
  },

  async scheduled(_event, env) {
    await runCalibration(env);
  },
};

export default seoGuardianWorker;

async function runCalibration(env) {
  const checks = [
    "https://koltepatilthereserve.pages.dev/",
    "https://koltepatilthereserve.pages.dev/sitemap.xml",
    "https://koltepatilthereserve.pages.dev/robots.txt",
    "https://koltepatilthereserve.pages.dev/rss.xml",
    "https://koltepatilthereserve.pages.dev/llms.txt",
    "https://koltepatilthereserve.pages.dev/.well-known/api-catalog",
  ];

  const results = await Promise.all(
    checks.map(async (target) => {
      try {
        const res = await fetch(target, { method: "GET" });
        return { url: target, status: res.status };
      } catch (err) {
        return { url: target, error: String(err) };
      }
    })
  );

  let indexNowStatus = null;
  try {
    const inRes = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: "koltepatil.digital",
        key: "koltepatilthereserve2026",
        keyLocation: "https://koltepatil.digital/koltepatilthereserve2026.txt",
        urlList: [
          "https://koltepatil.digital/",
          "https://koltepatil.digital/vyana",
          "https://koltepatil.digital/kolte-patil-the-reserve-price",
          "https://koltepatil.digital/kolte-patil-the-reserve-floor-plans",
          "https://koltepatil.digital/kolte-patil-the-reserve-rera",
          "https://koltepatil.digital/blog",
        ],
      }),
    });
    indexNowStatus = inRes.status;
  } catch (err) {
    indexNowStatus = String(err);
  }

  let geminiSummary = null;
  if (env.GEMINI_API_KEY) {
    try {
      const gRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `Summarize health for koltepatil.digital SEO endpoints (${JSON.stringify(results)}) and IndexNow (${indexNowStatus}) in 1 concise sentence.`,
                  },
                ],
              },
            ],
            generationConfig: { temperature: 0.1, maxOutputTokens: 120 },
          }),
        }
      );
      if (gRes.ok) {
        const data = await gRes.json();
        geminiSummary = data.candidates?.[0]?.content?.parts?.[0]?.text || null;
      }
    } catch {
      geminiSummary = null;
    }
  }

  const report = {
    timestamp: new Date().toISOString(),
    checks: results,
    indexNowStatus,
    geminiSummary,
  };
  console.log(JSON.stringify({ event: "seo_guardian_calibration", ...report }));
  return report;
}
