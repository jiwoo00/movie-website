import type { Config } from "@netlify/functions";

export const config: Config = { path: "/api/tmdb/*" };

export default async function handler(request: Request) {
  if (request.method !== "GET") {
    return Response.json({ error: "Method not allowed" }, {
      status: 405,
      headers: { Allow: "GET" },
    });
  }

  const { pathname, searchParams } = new URL(request.url);
  const prefix = "/api/tmdb";
  const route = pathname.slice(prefix.length);
  if (!pathname.startsWith(`${prefix}/`) || !/^\/(?:movie\/(?:popular|top_rated|upcoming|[1-9]\d*(?:\/(?:reviews|videos))?)|genre\/movie\/list|search\/movie)$/.test(route)) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) {
    return Response.json({ error: "Movie service unavailable" }, { status: 503 });
  }

  const upstreamUrl = new URL(`https://api.themoviedb.org/3${route}`);
  if (route === "/search/movie") {
    const query = searchParams.get("query");
    if (query !== null) upstreamUrl.searchParams.set("query", query);
  }
  if (route === "/search/movie" || route === "/movie/upcoming") {
    const page = searchParams.get("page");
    if (page !== null) upstreamUrl.searchParams.set("page", page);
  }

  try {
    const upstream = await fetch(upstreamUrl, {
      headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });

    if (upstream.ok) return Response.json(await upstream.json());

    const status = [400, 404, 429].includes(upstream.status) ? upstream.status : 502;
    return Response.json({ error: "Movie request failed" }, { status });
  } catch {
    return Response.json({ error: "Movie service unavailable" }, { status: 502 });
  }
}
