export const onRequestGet = async (): Promise<Response> => {
  return new Response(
    JSON.stringify({ status: "ok", service: "koltepatil.digital", timestamp: new Date().toISOString() }),
    { status: 200, headers: { "Content-Type": "application/json; charset=utf-8", "X-Robots-Tag": "noindex" } }
  );
};

export const onRequestHead = onRequestGet;
