import { NextRequest } from "next/server";

type Context = { params: Promise<{ id?: string[] }> };

async function handle(request: NextRequest, context: Context) {
  const { id = [] } = await context.params;
  const { method, nextUrl } = request;
  if (id.length > 1 || (id.length && !/^[\w-]+$/.test(id[0]))) {
    return new Response(null, { status: 404 });
  }
  if ((method === "POST" && id.length) || (method === "DELETE" && !id.length)) {
    return new Response(null, { status: 405 });
  }
  if (
    method !== "GET" &&
    request.headers.get("sec-fetch-site") === "cross-site"
  ) {
    return new Response(null, { status: 403 });
  }
  const token = process.env.NOTEHUB_TOKEN;
  if (!token) return new Response(null, { status: 503 });
  const url = new URL("https://notehub-public.goit.study/api/notes");
  if (id.length) url.pathname += "/" + id[0];
  if (!id.length && method === "GET") url.search = nextUrl.search;
  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: method === "POST" ? await request.text() : undefined,
    cache: "no-store",
    redirect: "error",
  });
  return new Response(response.ok ? response.body : null, {
    status: response.status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

export { handle as GET, handle as POST, handle as DELETE };
