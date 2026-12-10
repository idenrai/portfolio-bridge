// @vitest-environment node
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import healthHandler from "../../../api/health";
import fredHandler from "../../../api/fred";
import proxyHandler, { setProxyRateLimitDelayMs } from "../../../api/proxy";
import {
  resetCrumbCache,
  setCrumbRetryBaseDelayMs,
} from "../../../api/_lib/yahooCrumb";

describe("Vercel Edge API Handlers", () => {
  beforeEach(() => {
    resetCrumbCache();
    setCrumbRetryBaseDelayMs(0);
    setProxyRateLimitDelayMs(0);
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("/api/health", () => {
    it("returns 200 with no-store headers on GET", async () => {
      const res = healthHandler(new Request("http://localhost/api/health"));
      expect(res.status).toBe(200);
      expect(res.headers.get("Cache-Control")).toContain("no-store");
      const body = (await res.json()) as { ok: boolean; status: string; runtime: string };
      expect(body.ok).toBe(true);
      expect(body.status).toBe("healthy");
      expect(body.runtime).toBe("edge");
    });

    it("returns 204 on OPTIONS and 405 with Allow header on POST", () => {
      const optRes = healthHandler(
        new Request("http://localhost/api/health", { method: "OPTIONS" }),
      );
      expect(optRes.status).toBe(204);

      const postRes = healthHandler(
        new Request("http://localhost/api/health", { method: "POST" }),
      );
      expect(postRes.status).toBe(405);
      expect(postRes.headers.get("Allow")).toBe("GET, OPTIONS");
    });
  });

  describe("/api/fred", () => {
    it("rejects disallowed series IDs with 400 (Zero-Trust whitelist)", async () => {
      const res = await fredHandler(
        new Request("http://localhost/api/fred?id=EVIL_SERIES"),
      );
      expect(res.status).toBe(400);
    });

    it("rejects POST with 405", async () => {
      const res = await fredHandler(
        new Request("http://localhost/api/fred?id=GDP", { method: "POST" }),
      );
      expect(res.status).toBe(405);
    });

    it("fetches whitelisted series and sets 1-day edge cache header", async () => {
      vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue(
          new Response("DATE,GDP\n2026-01-01,28000", { status: 200 }),
        ),
      );

      const res = await fredHandler(
        new Request("http://localhost/api/fred?id=GDP"),
      );
      expect(res.status).toBe(200);
      expect(res.headers.get("Cache-Control")).toContain("s-maxage=86400");
      expect(await res.text()).toContain("28000");
    });

    it("returns 504 on upstream TimeoutError", async () => {
      const timeoutErr = new Error("timed out");
      timeoutErr.name = "TimeoutError";
      vi.stubGlobal("fetch", vi.fn().mockRejectedValue(timeoutErr));

      const res = await fredHandler(
        new Request("http://localhost/api/fred?id=GDP"),
      );
      expect(res.status).toBe(504);
    });
  });

  describe("/api/proxy", () => {
    it("rejects missing __path, path traversal, and non-finance prefixes with 400", async () => {
      const r1 = await proxyHandler(new Request("http://localhost/api/proxy"));
      expect(r1.status).toBe(400);

      const r2 = await proxyHandler(
        new Request("http://localhost/api/proxy?__path=v8/finance/../secret"),
      );
      expect(r2.status).toBe(400);

      const r3 = await proxyHandler(
        new Request("http://localhost/api/proxy?__path=v1/admin/users"),
      );
      expect(r3.status).toBe(400);
    });

    it("preserves comma-separated query params (e.g. modules=summaryDetail,financialData) and sets smart cache headers", async () => {
      const fetchMock = vi.fn(async (input: string | URL) => {
        const u = String(input);
        if (u.includes("fc.yahoo.com")) {
          return new Response(null, {
            status: 302,
            headers: { "set-cookie": "A3=abc; Path=/" },
          });
        }
        if (u.includes("getcrumb")) {
          return new Response("TEST_CRUMB", { status: 200 });
        }
        return new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      });
      vi.stubGlobal("fetch", fetchMock);

      const res = await proxyHandler(
        new Request(
          "http://localhost/api/proxy?__path=v10/finance/quoteSummary/AAPL&modules=summaryDetail,financialData",
        ),
      );
      expect(res.status).toBe(200);
      expect(res.headers.get("Cache-Control")).toContain("s-maxage=60");

      const yahooCall = fetchMock.mock.calls.find(([u]) =>
        String(u).includes("quoteSummary/AAPL"),
      );
      expect(String(yahooCall?.[0])).toContain(
        "?modules=summaryDetail,financialData&crumb=TEST_CRUMB",
      );
    });

    it("applies 5-minute edge cache for /chart/ and 15-second cache for realtime quotes", async () => {
      vi.stubGlobal(
        "fetch",
        vi.fn(async (input: string | URL) => {
          const u = String(input);
          if (u.includes("fc.yahoo.com")) {
            return new Response(null, {
              status: 302,
              headers: { "set-cookie": "A3=abc; Path=/" },
            });
          }
          if (u.includes("getcrumb")) {
            return new Response("CRUMB_1", { status: 200 });
          }
          return new Response("{}", { status: 200 });
        }),
      );

      const chartRes = await proxyHandler(
        new Request("http://localhost/api/proxy?__path=v8/finance/chart/AAPL"),
      );
      expect(chartRes.headers.get("Cache-Control")).toContain("s-maxage=300");

      const quoteRes = await proxyHandler(
        new Request("http://localhost/api/proxy?__path=v7/finance/quote&symbols=AAPL"),
      );
      expect(quoteRes.headers.get("Cache-Control")).toContain("s-maxage=15");
    });

    it("retries with refreshed crumb on 401/403", async () => {
      let crumbSeq = 0;
      const fetchMock = vi.fn(async (input: string | URL) => {
        const u = String(input);
        if (u.includes("fc.yahoo.com")) {
          return new Response(null, {
            status: 302,
            headers: { "set-cookie": "A3=abc; Path=/" },
          });
        }
        if (u.includes("getcrumb")) {
          crumbSeq++;
          return new Response(`CRUMB_${crumbSeq}`, { status: 200 });
        }
        if (u.includes("crumb=CRUMB_1")) {
          return new Response("Unauthorized", { status: 401 });
        }
        return new Response(JSON.stringify({ refreshed: true }), { status: 200 });
      });
      vi.stubGlobal("fetch", fetchMock);

      const res = await proxyHandler(
        new Request("http://localhost/api/proxy?__path=v8/finance/chart/AAPL"),
      );
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ refreshed: true });
      expect(crumbSeq).toBe(2);
    });

    it("allows FX (=) and index (^ / %5E) symbols while blocking encoded traversal (%2e%2e, %2f%2f, invalid %ZZ)", async () => {
      const fetchMock = vi.fn(async (input: string | URL) => {
        const u = String(input);
        if (u.includes("fc.yahoo.com")) {
          return new Response(null, {
            status: 302,
            headers: { "set-cookie": "A3=abc; Path=/" },
          });
        }
        if (u.includes("getcrumb")) {
          return new Response("REAL_CRUMB", { status: 200 });
        }
        return new Response(JSON.stringify({ ok: true }), { status: 200 });
      });
      vi.stubGlobal("fetch", fetchMock);

      const fxRes = await proxyHandler(
        new Request(
          "http://localhost/api/proxy?__path=v8/finance/chart/USDKRW%3DX&crumb=SPOOF",
        ),
      );
      expect(fxRes.status).toBe(200);

      const rawFxRes = await proxyHandler(
        new Request("http://localhost/api/proxy?__path=v8/finance/chart/USDKRW=X"),
      );
      expect(rawFxRes.status).toBe(200);

      const idxRes = await proxyHandler(
        new Request(
          "http://localhost/api/proxy?__path=v8/finance/chart/%5EW5000",
        ),
      );
      expect(idxRes.status).toBe(200);

      const rawIdxRes = await proxyHandler(
        new Request("http://localhost/api/proxy?__path=v8/finance/chart/^W5000"),
      );
      expect(rawIdxRes.status).toBe(200);
      const rawIdxCall = fetchMock.mock.calls.find(([u]) =>
        String(u).includes("%5EW5000"),
      );
      expect(rawIdxCall).toBeDefined();

      // 클라이언트에서 보낸 crumb=SPOOF 는 제거되고 REAL_CRUMB 로 대체되어야 함
      const spoofedCall = fetchMock.mock.calls.find(([u]) =>
        String(u).includes("USDKRW=X"),
      );
      expect(spoofedCall).toBeDefined();
      expect(String(spoofedCall?.[0])).not.toContain("SPOOF");
      expect(String(spoofedCall?.[0])).toContain("crumb=REAL_CRUMB");

      // 인코딩 우회 및 잘못된 퍼센트 인코딩 차단
      const encTrav = await proxyHandler(
        new Request(
          "http://localhost/api/proxy?__path=v8/finance/%2e%2e/secret",
        ),
      );
      expect(encTrav.status).toBe(400);

      const encSlash = await proxyHandler(
        new Request(
          "http://localhost/api/proxy?__path=v8/finance%2f%2fchart/AAPL",
        ),
      );
      expect(encSlash.status).toBe(400);

      const badPct = await proxyHandler(
        new Request(
          "http://localhost/api/proxy?__path=v8/finance/chart/%ZZ",
        ),
      );
      expect(badPct.status).toBe(400);
    });

    it("coalesces concurrent cold-start crumb fetches via singleflight", async () => {
      let crumbCalls = 0;
      const fetchMock = vi.fn(async (input: string | URL) => {
        const u = String(input);
        if (u.includes("fc.yahoo.com")) {
          return new Response(null, {
            status: 302,
            headers: { "set-cookie": "A3=abc; Path=/" },
          });
        }
        if (u.includes("getcrumb")) {
          crumbCalls++;
          await new Promise((r) => setTimeout(r, 10));
          return new Response("SHARED_CRUMB", { status: 200 });
        }
        return new Response("{}", { status: 200 });
      });
      vi.stubGlobal("fetch", fetchMock);

      const [r1, r2, r3] = await Promise.all([
        proxyHandler(new Request("http://localhost/api/proxy?__path=v8/finance/chart/USDKRW=X")),
        proxyHandler(new Request("http://localhost/api/proxy?__path=v8/finance/chart/JPYKRW=X")),
        proxyHandler(new Request("http://localhost/api/proxy?__path=v8/finance/chart/EURKRW=X")),
      ]);

      expect(r1.status).toBe(200);
      expect(r2.status).toBe(200);
      expect(r3.status).toBe(200);
      expect(crumbCalls).toBe(1);
    });

    it("returns 429 with Retry-After and short-circuits during cooldown when crumb endpoints rate-limit", async () => {
      let crumbCalls = 0;
      const fetchMock = vi.fn(async (input: string | URL) => {
        const u = String(input);
        if (u.includes("fc.yahoo.com")) {
          return new Response(null, {
            status: 302,
            headers: { "set-cookie": "A3=abc; Path=/" },
          });
        }
        if (u.includes("getcrumb")) {
          crumbCalls++;
          return new Response("Too Many Requests", { status: 429 });
        }
        return new Response("{}", { status: 200 });
      });
      vi.stubGlobal("fetch", fetchMock);

      const firstRes = await proxyHandler(
        new Request("http://localhost/api/proxy?__path=v8/finance/chart/USDKRW=X"),
      );
      expect(firstRes.status).toBe(429);
      expect(firstRes.headers.get("Retry-After")).toBe("30");
      expect(firstRes.headers.get("Cache-Control")).toBe("no-store");

      const callsAfterFirst = crumbCalls;
      // 쿨다운 중 후속 요청은 업스트림 getcrumb 재호출 없이 즉시 429 차단
      const secondRes = await proxyHandler(
        new Request("http://localhost/api/proxy?__path=v8/finance/chart/JPYKRW=X"),
      );
      expect(secondRes.status).toBe(429);
      expect(secondRes.headers.get("Cache-Control")).toBe("no-store");
      expect(crumbCalls).toBe(callsAfterFirst);
    });

    it("activates cooldown and returns 429 with Cache-Control: no-store when target endpoint repeatedly returns 429", async () => {
      let targetCalls = 0;
      const fetchMock = vi.fn(async (input: string | URL) => {
        const u = String(input);
        if (u.includes("fc.yahoo.com")) {
          return new Response(null, {
            status: 302,
            headers: { "set-cookie": "A3=abc; Path=/" },
          });
        }
        if (u.includes("getcrumb")) {
          return new Response("VALID_CRUMB", { status: 200 });
        }
        targetCalls++;
        return new Response("Too Many Requests", { status: 429 });
      });
      vi.stubGlobal("fetch", fetchMock);

      const firstRes = await proxyHandler(
        new Request("http://localhost/api/proxy?__path=v8/finance/chart/AAPL"),
      );
      expect(firstRes.status).toBe(429);
      expect(firstRes.headers.get("Cache-Control")).toBe("no-store");
      expect(Number(firstRes.headers.get("Retry-After"))).toBeGreaterThanOrEqual(1);
      const callsAfterFirst = targetCalls;

      // 후속 요청은 쿨다운으로 업스트림 재호출 없이 즉시 429
      const secondRes = await proxyHandler(
        new Request("http://localhost/api/proxy?__path=v8/finance/chart/MSFT"),
      );
      expect(secondRes.status).toBe(429);
      expect(secondRes.headers.get("Cache-Control")).toBe("no-store");
      expect(targetCalls).toBe(callsAfterFirst);
    });

    it("short-circuits immediately with 429 when COOKIE_URLS return 429 without Set-Cookie", async () => {
      let crumbCalls = 0;
      const fetchMock = vi.fn(async (input: string | URL) => {
        const u = String(input);
        if (u.includes("fc.yahoo.com") || u.includes("finance.yahoo.com")) {
          return new Response("Too Many Requests", { status: 429 });
        }
        if (u.includes("getcrumb")) {
          crumbCalls++;
          return new Response("SHOULD_NOT_CALL", { status: 200 });
        }
        return new Response("{}", { status: 200 });
      });
      vi.stubGlobal("fetch", fetchMock);

      const res = await proxyHandler(
        new Request("http://localhost/api/proxy?__path=v8/finance/chart/USDKRW=X"),
      );
      expect(res.status).toBe(429);
      expect(res.headers.get("Cache-Control")).toBe("no-store");
      expect(crumbCalls).toBe(0);
    });

    it("coalesces concurrent force=true refreshes after simultaneous 401 responses", async () => {
      let crumbSeq = 0;
      const fetchMock = vi.fn(async (input: string | URL) => {
        const u = String(input);
        if (u.includes("fc.yahoo.com")) {
          return new Response(null, {
            status: 302,
            headers: { "set-cookie": "A3=abc; Path=/" },
          });
        }
        if (u.includes("getcrumb")) {
          crumbSeq++;
          await new Promise((r) => setTimeout(r, 10));
          return new Response(`CRUMB_${crumbSeq}`, { status: 200 });
        }
        if (u.includes("crumb=CRUMB_1")) {
          return new Response("Unauthorized", { status: 401 });
        }
        return new Response(JSON.stringify({ ok: true }), { status: 200 });
      });
      vi.stubGlobal("fetch", fetchMock);

      // 콜드 스타트 시드 후 CRUMB_1로 동시 요청 2건이 모두 401을 받아도 force=true 재발급은 1회로 병합
      const seedRes = await proxyHandler(
        new Request("http://localhost/api/proxy?__path=v8/finance/chart/SEED"),
      );
      expect(seedRes.status).toBe(200);
      expect(crumbSeq).toBe(2); // SEED도 401 받아 1회 이미 갱신됨 -> 초기화 후 직접 시뮬레이션

      resetCrumbCache();
      let initCalls = 0;
      const fetchMock2 = vi.fn(async (input: string | URL) => {
        const u = String(input);
        if (u.includes("fc.yahoo.com")) {
          return new Response(null, {
            status: 302,
            headers: { "set-cookie": "A3=abc; Path=/" },
          });
        }
        if (u.includes("getcrumb")) {
          initCalls++;
          await new Promise((r) => setTimeout(r, 15));
          return new Response(`TOKEN_${initCalls}`, { status: 200 });
        }
        if (u.includes("crumb=TOKEN_1")) {
          return new Response("Unauthorized", { status: 401 });
        }
        return new Response(JSON.stringify({ ok: true }), { status: 200 });
      });
      vi.stubGlobal("fetch", fetchMock2);

      // TOKEN_1로 워밍업 (이 요청은 OK 응답을 돌려 TOKEN_1을 캐시에 남기도록 경로 분기)
      let warmed = false;
      const fetchMock3 = vi.fn(async (input: string | URL) => {
        const u = String(input);
        if (u.includes("fc.yahoo.com")) {
          return new Response(null, {
            status: 302,
            headers: { "set-cookie": "A3=abc; Path=/" },
          });
        }
        if (u.includes("getcrumb")) {
          initCalls++;
          await new Promise((r) => setTimeout(r, 15));
          return new Response(`TOKEN_${initCalls}`, { status: 200 });
        }
        if (!warmed) {
          warmed = true;
          return new Response(JSON.stringify({ warmed: true }), { status: 200 });
        }
        if (u.includes("crumb=TOKEN_1")) {
          return new Response("Unauthorized", { status: 401 });
        }
        return new Response(JSON.stringify({ ok: true }), { status: 200 });
      });
      vi.stubGlobal("fetch", fetchMock3);

      await proxyHandler(new Request("http://localhost/api/proxy?__path=v8/finance/chart/WARM"));
      expect(initCalls).toBe(1);

      const [resA, resB] = await Promise.all([
        proxyHandler(new Request("http://localhost/api/proxy?__path=v8/finance/chart/AAPL")),
        proxyHandler(new Request("http://localhost/api/proxy?__path=v8/finance/chart/MSFT")),
      ]);
      expect(resA.status).toBe(200);
      expect(resB.status).toBe(200);
      expect(initCalls).toBe(2);
    });
  });
});
