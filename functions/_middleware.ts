interface CfHtmlElement {
  getAttribute(name: string): string | null;
  setAttribute(name: string, value: string): void;
}

declare class HTMLRewriter {
  on(selector: string, handlers: { element(el: CfHtmlElement): void }): HTMLRewriter;
  transform(response: Response): Response;
}

export const onRequest = async (context: {
  request: Request;
  next: () => Promise<Response>;
}): Promise<Response> => {
  const response = await context.next();
  const contentType = response.headers.get("content-type") || "";

  if (!contentType.includes("text/html")) {
    return response;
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
        if (!el.getAttribute("loading")) {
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
  return new Response(transformed.body, {
    status: transformed.status,
    statusText: transformed.statusText,
    headers,
  });
};
