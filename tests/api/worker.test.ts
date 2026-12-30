import worker from "../../worker/index";
import { resetRateLimitStore } from "../../worker/rateLimiter";

export async function testWorkerAPI() {
  resetRateLimitStore();
  const ALLOWED_ORIGIN = "https://bhavadharani.me";
  const env = {
    ALLOWED_ORIGINS: `${ALLOWED_ORIGIN},http://localhost:3000`,
    RATE_LIMIT_PER_MINUTE: "3",
    CHAT_ENABLED: "true",
    BUILD_SHA: "test_sha_123",
  };

  // 1. GET /api/health
  const healthReq = new Request("http://localhost/api/health", { method: "GET" });
  const healthRes = await worker.fetch(healthReq, env);
  if (healthRes.status !== 200) throw new Error("Expected health endpoint 200");

  const healthBody = (await healthRes.json()) as any;
  if (healthBody.status !== "ok" || healthBody.engineer !== "Bhavadharani") {
    throw new Error("Invalid health response body");
  }

  // 2. POST with no Origin header -> 403
  const noOriginReq = new Request("http://localhost/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "Hello" }),
  });
  const noOriginRes = await worker.fetch(noOriginReq, env);
  if (noOriginRes.status !== 403) {
    throw new Error(`Expected POST without Origin to return 403, got ${noOriginRes.status}`);
  }

  // 3. POST with disallowed Origin -> 403
  const badOriginReq = new Request("http://localhost/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: "https://evil.example.com",
    },
    body: JSON.stringify({ message: "Hello" }),
  });
  const badOriginRes = await worker.fetch(badOriginReq, env);
  if (badOriginRes.status !== 403) {
    throw new Error(`Expected POST with disallowed Origin to return 403, got ${badOriginRes.status}`);
  }

  // 4. POST with oversized body (> 4096 bytes) -> 400
  const oversizedReq = new Request("http://localhost/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: ALLOWED_ORIGIN,
    },
    body: JSON.stringify({ message: "a".repeat(5000) }),
  });
  const oversizedRes = await worker.fetch(oversizedReq, env);
  if (oversizedRes.status !== 400) {
    throw new Error(`Expected oversized POST body to return 400, got ${oversizedRes.status}`);
  }

  // 5. POST /api/chat IP-based rate limit & verifying no citations returned
  const makeChat = (ip = "203.0.113.10") =>
    new Request("http://localhost/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: ALLOWED_ORIGIN,
        "CF-Connecting-IP": ip,
      },
      body: JSON.stringify({ message: "Dev Explain AI details" }),
    });

  const c1 = await worker.fetch(makeChat(), env);
  if (c1.status !== 200) throw new Error("Chat 1 should pass");
  const c1Body = (await c1.json()) as any;
  if ("sources" in c1Body) {
    throw new Error("Expected chat response not to include sources citations");
  }

  await worker.fetch(makeChat(), env);
  await worker.fetch(makeChat(), env);

  const c4 = await worker.fetch(makeChat(), env);
  if (c4.status !== 429) throw new Error("Chat 4 from same IP should be 429 rate limited");

  // 6. CHAT_ENABLED="false" kill switch -> 429
  const disabledRes = await worker.fetch(makeChat("198.51.100.88"), {
    ...env,
    CHAT_ENABLED: "false",
  });
  if (disabledRes.status !== 429) {
    throw new Error(`Expected CHAT_ENABLED=false to return 429, got ${disabledRes.status}`);
  }
}
