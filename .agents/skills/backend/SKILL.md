---
name: backend
description: Develops Vercel Edge Runtime Serverless Functions, shared api/_lib helpers, Zero-Trust input validation, smart edge caching, and unified Vite dev proxy integration.
---

# Backend Engineering (Vercel Edge API 프록시 엔지니어링)

**트리거:** `/backend` (Vercel Edge Functions, API 프록시, 야후 파이낸스/FRED 연동, 헬스체크 개발 시)

이 스킬은 무상태(Stateless) 고성능 엣지 프록시 계층과 로컬 개발 어댑터 단일화를 구현하기 위한 런북입니다.

---

## 1. Vercel Edge Runtime 원칙 (`api/`)
- 모든 엔드포인트(`api/proxy.ts`, `api/fred.ts`, `api/health.ts`)는 `export const config = { runtime: "edge" };` 선언 필수.
- Node.js 내장 모듈(`node:*`) 대신 100% Web Standard API (`Request`, `Response`, `fetch`, `Headers`, `AbortSignal.timeout`)만 사용합니다.
- **공용 헬퍼 규약 (`api/_lib/`)**: Vercel은 `_` 접두사 디렉터리/파일을 엔드포인트로 배포하지 않고 무시합니다. 공통 CORS/에러 처리(`api/_lib/http.ts`)와 쿠키/크럼 인증(`api/_lib/yahooCrumb.ts`)은 반드시 `api/_lib/`에 배치합니다.
- **로컬 개발 단일화 (`vite/devApiProxy.ts`)**: 로컬 Vite 개발 서버는 중복 프록시 로직을 별도 구현하지 않고, Node `req`/`res`를 Web `Request`/`Response`로 어댑팅해 `api/*.ts` 핸들러를 직접 실행합니다.
- **타임아웃 방어**: 업스트림 외부 요청에 `AbortSignal.timeout(10_000)` (`TIMEOUT_MS`) 강제 적용 (`TimeoutError` 시 `504` 반환).

---

## 2. Zero-Trust 입력 검증 & 무상태 아키텍처
1. **화이트리스트 검증**: URL 경로(`__path`) 및 쿼리 파라미터(`id`)는 화이트리스트 정규식으로 엄격히 필터링하며 `..`와 `//`를 차단합니다.
2. **HTTP 메서드 검증**: 허용되지 않은 메서드는 `methodNotAllowed()`를 통해 `405 Method Not Allowed` (`Allow` 헤더 동반)로 즉시 거부합니다.
3. **사용자 데이터 비전송**: 사용자의 금융 자산/포트폴리오는 서버로 전송받지 않으며 오직 브라우저 `localStorage`에만 존재합니다.
4. **쿼리 쉼표 보존**: Yahoo `quoteSummary`의 `modules=a,b` 파라미터가 `%2C`로 재인코딩되지 않도록 원본 쿼리의 쉼표를 보존합니다.

---

## 3. 스마트 엣지 캐싱 & 검증
- 상세 캐시 정책 및 예제 코드는 [엣지 캐싱 및 보안 참조서](./references/edge-caching.md)를 확인합니다.
- 백엔드 변경 후 반드시 다음 검증을 실행합니다:
  - `npm run typecheck:api` (`api/tsconfig.json`)
  - `npx tsc -b --noEmit` (`tsconfig.node.json`으로 `vite/devApiProxy.ts` 포함 검사)
  - `npx vitest run src/tests/unit/apiProxy.test.ts`
