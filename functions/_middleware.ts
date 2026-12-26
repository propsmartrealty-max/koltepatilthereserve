interface CfHtmlElement {
  getAttribute(name: string): string | null;
  setAttribute(name: string, value: string): void;
}

declare class HTMLRewriter {
  on(selector: string, handlers: { element(el: CfHtmlElement): void }): HTMLRewriter;
  transform(response: Response): Response;
}

function htmlToMarkdown(html: string, url: string): string {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim() : "The Reserve by Kolte-Patil";
  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
  const desc = descMatch ? descMatch[1].trim() : "";

  const body = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, "")
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .replace(/<nav[\s\S]*?<\/nav>/gi, "")
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, "\n# $1\n")
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, "\n## $1\n")
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, "\n### $1\n")
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, "\n- $1")
    .replace(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)")
    .replace(/<(?:p|div|section|article|br|tr)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return `---\ntitle: "${title.replace(/"/g, '\\"')}"\nurl: "${url}"\ndescription: "${desc.replace(/"/g, '\\"')}"\n---\n\n${body}\n`;
}

export const onRequest = async (context: {
  request: Request;
  next: () => Promise<Response>;
}): Promise<Response> => {
  const response = await context.next();
  const url = new URL(context.request.url);
  const contentType = response.headers.get("content-type") || "";

  if (url.pathname.startsWith("/api/") || url.pathname === "/mcp") {
    const apiHeaders = new Headers(response.headers);
    apiHeaders.set("X-Robots-Tag", "noindex, nofollow");
    apiHeaders.set("X-Content-Type-Options", "nosniff");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: apiHeaders,
    });
  }

  if (!contentType.includes("text/html")) {
    return response;
  }

  const accept = context.request.headers.get("accept") || "";
  if (accept.includes("text/markdown")) {
    const html = await response.text();
    const md = htmlToMarkdown(html, context.request.url);
    const mdHeaders = new Headers(response.headers);
    mdHeaders.set("Content-Type", "text/markdown; charset=utf-8");
    mdHeaders.set("Vary", "Accept");
    mdHeaders.set("X-Edge-Engine", "Cloudflare-Markdown-For-Agents");
    mdHeaders.delete("Content-Length");
    return new Response(md, { status: response.status, headers: mdHeaders });
  }

  const transformed = new HTMLRewriter()
    .on("html", {
      element(el) {
        if (!el.getAttribute("lang")) {
          el.setAttribute("lang", "en-IN");
        }
        el.setAttribute("data-cf-edge", "html5-seo");
      },
    })
    .on("img", {
      element(el) {
        if (!el.getAttribute("loading") && el.getAttribute("fetchpriority") !== "high") {
          el.setAttribute("loading", "lazy");
        }
        if (!el.getAttribute("decoding")) {
          el.setAttribute("decoding", "async");
        }
      },
    })
    .on('a[target="_blank"]', {
      element(el) {
        const rel = el.getAttribute("rel") || "";
        if (!rel.includes("noopener")) {
          el.setAttribute("rel", rel ? `${rel} noopener noreferrer` : "noopener noreferrer");
        }
      },
    })
    .transform(response);

  const headers = new Headers(transformed.headers);
  headers.set("X-Edge-Engine", "Cloudflare-HTMLRewriter");
  headers.set("Content-Language", "en-IN");
  headers.set(
    "X-Robots-Tag",
    url.pathname.startsWith("/thank-you")
      ? "noindex, nofollow"
      : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
  );
  headers.set("Vary", "Accept");
  headers.append(
    "Link",
    '</.well-known/api-catalog>; rel="api-catalog", </.well-known/openapi.json>; rel="service-desc", </llms.txt>; rel="service-doc", </.well-known/agent-card.json>; rel="describedby"'
  );
  return new Response(transformed.body, {
    status: transformed.status,
    statusText: transformed.statusText,
    headers,
  });
};
