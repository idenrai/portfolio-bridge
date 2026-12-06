import { Buffer } from "node:buffer";
import type { IncomingMessage, ServerResponse } from "node:http";
import type { Plugin } from "vite";
import healthHandler from "../api/health";
import fredHandler from "../api/fred";
import proxyHandler from "../api/proxy";

type EdgeHandler = (request: Request) => Response | Promise<Response>;

async function readNodeBody(req: IncomingMessage): Promise<Uint8Array | undefined> {
  if (req.method === "GET" || req.method === "HEAD") return undefined;
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return chunks.length > 0 ? Buffer.concat(chunks) : undefined;
}

async function runEdgeHandler(
  req: IncomingMessage,
  res: ServerResponse,
  targetUrl: string,
  handler: EdgeHandler,
): Promise<void> {
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (Array.isArray(value)) {
      for (const v of value) headers.append(key, v);
    } else if (value !== undefined) {
      headers.set(key, value);
    }
  }

  const body = await readNodeBody(req);
  const webRequest = new Request(targetUrl, {
    method: req.method ?? "GET",
    headers,
    body: body as RequestInit["body"],
  });

  const response = await handler(webRequest);
  res.statusCode = response.status;
  response.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });

  const buf = Buffer.from(await response.arrayBuffer());
  res.end(buf);
}

/**
 * 로컬 Vite dev 서버용 API 프록시 플러그인
 * Vercel Edge Runtime 핸들러(api/*.ts)를 직접 실행하여 개발/프로덕션 동작을 100% 일치시킵니다.
 */
export function devApiProxy(): Plugin {
  return {
    name: "dev-api-proxy",
    configureServer(server) {
      server.middlewares.use("/api/health", (req, res, next) => {
        const suffix = req.url && req.url !== "/" ? req.url : "";
        void runEdgeHandler(
          req,
          res,
          `http://localhost/api/health${suffix}`,
          healthHandler,
        ).catch(next);
      });

      server.middlewares.use("/api/fred", (req, res, next) => {
        const suffix = req.url && req.url !== "/" ? req.url : "";
        void runEdgeHandler(
          req,
          res,
          `http://localhost/api/fred${suffix}`,
          fredHandler,
        ).catch(next);
      });

      server.middlewares.use("/api/yahoo", (req, res, next) => {
        const rawUrl = req.url ?? "/";
        const qIdx = rawUrl.indexOf("?");
        const rawPath = qIdx >= 0 ? rawUrl.slice(0, qIdx) : rawUrl;
        const query = qIdx >= 0 ? rawUrl.slice(qIdx + 1) : "";
        const yahooPath = rawPath.replace(/^\/+/, "");
        // vercel.json의 rewrite 규칙(/api/yahoo/:path* → /api/proxy?__path=:path*)과 동일하게 변환
        // ⚠️ 원본 쿼리(modules=a,b 등)의 쉼표 인코딩을 피하기 위해 문자열로 직접 결합합니다.
        const targetUrl = `http://localhost/api/proxy?__path=${encodeURIComponent(yahooPath)}${query ? `&${query}` : ""}`;
        void runEdgeHandler(req, res, targetUrl, proxyHandler).catch(next);
      });
    },
  };
}
