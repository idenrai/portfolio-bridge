// Vercel Edge Runtime 공용 HTTP / CORS / 에러 응답 헬퍼 (Web Standard API 전용)

export const TIMEOUT_MS = 10_000;

export function buildCorsHeaders(methods: string): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": methods,
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export function handlePreflight(
  request: Request,
  methods: string,
): Response | null {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: buildCorsHeaders(methods),
    });
  }
  return null;
}

export function methodNotAllowed(methods: string): Response {
  return jsonResponse(
    { ok: false, error: "Method Not Allowed" },
    405,
    methods,
    { Allow: methods },
  );
}

export function jsonResponse(
  data: unknown,
  status: number,
  methods: string,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...buildCorsHeaders(methods),
      "Content-Type": "application/json",
      ...extraHeaders,
    },
  });
}

export function jsonError(
  status: number,
  error: string,
  methods: string,
  extraHeaders: Record<string, string> = {},
): Response {
  return jsonResponse({ ok: false, error }, status, methods, extraHeaders);
}

export function handleUpstreamError(
  context: string,
  err: unknown,
  serviceName: string,
  methods: string,
): Response {
  const isTimeout = err instanceof Error && err.name === "TimeoutError";
  console.error(`[${context}]`, err);
  return jsonError(
    isTimeout ? 504 : 502,
    isTimeout
      ? `${serviceName} request timed out`
      : `${serviceName} proxy failed`,
    methods,
  );
}
