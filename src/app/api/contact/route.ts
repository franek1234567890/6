import { connection } from "next/server";
import { contactCopy } from "../../../lib/content/hero";
import { services } from "../../../lib/content/services";

const responseHeaders = { "Cache-Control": "no-store" };
const maxBytes = 32_768;
const allowedServices = new Set([
  ...services.map((service) => service.title),
  contactCopy.servicesOther,
]);

function webhookUrl() {
  const value = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

export async function GET() {
  await connection();
  return Response.json({ enabled: webhookUrl() !== null }, { headers: responseHeaders });
}

async function readPayload(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(text + decoder.decode()) as unknown;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

function normalise(payload: unknown) {
  if (!payload || typeof payload !== "object") return null;
  const { name, email, service, message } = payload as Record<string, unknown>;
  if (typeof name !== "string" || typeof email !== "string" ||
      typeof service !== "string" || typeof message !== "string") return null;

  const clean = { name: name.trim(), email: email.trim(), service, message: message.trim() };
  if (clean.name.length < 2 || clean.name.length > 100 ||
      clean.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean.email) ||
      !allowedServices.has(clean.service) ||
      clean.message.length < 10 || clean.message.length > 4000) return null;

  return clean;
}

export async function POST(request: Request) {
  const status = (code: number) => new Response(null, { status: code, headers: responseHeaders });
  if (request.headers.get("sec-fetch-site") === "cross-site") return status(403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return status(415);
  }
  const body = normalise(await readPayload(request));
  if (!body) return status(400);

  const url = webhookUrl();
  if (!url) return status(503);

  const headers = new Headers({ "Content-Type": "application/json", Accept: "application/json" });
  const token = process.env.CONTACT_WEBHOOK_TOKEN?.trim();
  if (token) headers.set("Authorization", "Bearer " + token);

  try {
    const result = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    return status(result.ok ? 204 : 502);
  } catch {
    return status(502);
  }
}
