import { handlePreflight, jsonResponse, methodNotAllowed } from "./_lib/http";

export const config = { runtime: "edge" };

const ALLOWED_METHODS = "GET, OPTIONS";

export default function handler(request: Request) {
  const preflight = handlePreflight(request, ALLOWED_METHODS);
  if (preflight) return preflight;

  if (request.method !== "GET") {
    return methodNotAllowed(ALLOWED_METHODS);
  }

  return jsonResponse(
    {
      status: "healthy",
      ok: true,
      timestamp: Date.now(),
      runtime: "edge",
    },
    200,
    ALLOWED_METHODS,
    {
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
    },
  );
}
