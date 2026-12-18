import { isAxiosError } from "axios";
import { fetchNotes, fetchNoteById, createNote, deleteNote } from "@/lib/api";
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
  try {
    const headers = { "Cache-Control": "no-store" };
    if (method === "POST") {
      const body = await request.json();
      return Response.json(await createNote(body), { status: 201, headers });
    }
    if (method === "DELETE")
      return Response.json(await deleteNote(id[0]), { headers });
    if (id.length)
      return Response.json(await fetchNoteById(id[0]), { headers });
    const params = nextUrl.searchParams;
    const page = Number(params.get("page") ?? 1);
    const perPage = Number(params.get("perPage") ?? 12);
    if (
      !Number.isSafeInteger(page) ||
      page < 1 ||
      !Number.isSafeInteger(perPage) ||
      perPage < 1
    )
      return new Response(null, { status: 400 });
    return Response.json(
      await fetchNotes(params.get("search") ?? "", page, perPage),
      { headers }
    );
  } catch (error) {
    const status = isAxiosError(error)
      ? error.response?.status
      : error instanceof SyntaxError
        ? 400
        : undefined;
    return new Response(null, {
      status: status && status >= 400 ? status : 502,
    });
  }
}
export { handle as GET, handle as POST, handle as DELETE };
