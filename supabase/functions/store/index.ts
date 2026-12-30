import { createClient } from "npm:@supabase/supabase-js@2";
import { createHash, timingSafeEqual } from "node:crypto";

const env = (key: string) => Deno.env.get(key) || "";
const origin = env("SHOP_ORIGIN") || "https://scantop-it.pages.dev";
const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), {
  auth: { persistSession: false, autoRefreshToken: false },
});
const currencies = ["USD", "ZiG"];
const merchant = (c: string) => ({
  id: env("PAYNOW_" + c.toUpperCase() + "_ID"),
  secret: env("PAYNOW_" + c.toUpperCase() + "_KEY"),
});
const online = currencies.filter((c) => merchant(c).id && merchant(c).secret);
const digest = (s: string) =>
  createHash("sha512").update(s).digest("hex").toUpperCase();
const safeUrl = (u: string) => {
  const url = new URL(u);
  if (url.origin !== "https://www.paynow.co.zw" || url.username || url.password)
    throw Error("Invalid payment destination");
  return url.href;
};
async function gateway(
  url: string,
  secret: string,
  fields?: Record<string, string>,
) {
  const body = fields
    ? new URLSearchParams({
        ...fields,
        hash: digest(Object.values(fields).join("") + secret),
      })
    : undefined;
  const resp = await fetch(safeUrl(url), {
    method: "POST",
    body,
    redirect: "error",
    signal: AbortSignal.timeout(9000),
  });
  if (!resp.ok) throw Error("Payment provider unavailable");
  const message = new URLSearchParams(await resp.text());
  const entries = Array.from(message.entries()).map(([k, v]) => [
    k.toLowerCase(),
    v,
  ]);
  const values = Object.fromEntries(entries);
  verify(entries, secret);
  return values;
}
function verify(entries: string[][], secret: string) {
  const parts = new Map(entries.map(([k, v]) => [k, v]));
  const h = parts.get("hash") || "";
  const expected = digest(
    entries
      .filter(([k]) => k !== "hash")
      .map(([, v]) => v)
      .join("") + secret,
  );
  if (
    !secret ||
    parts.size !== entries.length ||
    !/^[A-Fa-f0-9]{128}$/.test(h) ||
    !timingSafeEqual(
      new TextEncoder().encode(h.toUpperCase()),
      new TextEncoder().encode(expected),
    )
  )
    throw Error("Invalid payment notification");
}
async function run(op: string, d: unknown) {
  const { data, error } = await db.rpc("scantop_intake", { op, d });
  if (error) throw Error(error.message);
  return data;
}
async function confirmPayment(req: Request) {
  const entries = Array.from(
    new URLSearchParams(await req.text()).entries(),
  ).map(([k, v]) => [k.toLowerCase(), v]);
  const m = Object.fromEntries(entries);
  const c = new URL(req.url).searchParams.get("currency") || "";
  if (!online.includes(c)) return new Response(null, { status: 403 });
  const { secret } = merchant(c);
  verify(entries, secret);
  const order = await run("lookup", { id: m.reference });
  if (!order.poll_url || order.currency !== c || m.pollurl !== order.poll_url)
    throw Error("Payment mismatch");
  const poll = await gateway(order.poll_url, secret);
  if (
    poll.reference !== order.id ||
    !poll.paynowreference ||
    poll.paynowreference !== m.paynowreference ||
    !/^\d+(\.\d{1,2})?$/.test(poll.amount) ||
    Math.round(Number(poll.amount) * 100) !== order.total
  )
    throw Error("Payment mismatch");
  if (
    ["paid", "awaiting delivery", "delivered"].includes(
      poll.status.toLowerCase(),
    )
  ) {
    await run("confirmed", {
      id: order.id,
      currency: c,
      total: order.total,
      receipt: poll.paynowreference,
      poll: order.poll_url,
    });
  }
  return new Response("OK");
}
Deno.serve(async (req) => {
  const from = req.headers.get("origin") || "";
  const local = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(from);
  const headers = {
    "Access-Control-Allow-Origin": local ? from : origin,
    "Access-Control-Allow-Headers":
      "authorization, apikey, x-client-info, content-type",
    "Access-Control-Allow-Methods": "POST,OPTIONS",
    "Cache-Control": "no-store",
    Vary: "Origin",
  };
  if (req.method === "OPTIONS") return new Response(null, { headers });
  const reply = (data: unknown, status = 200) =>
    Response.json(data, { status, headers });
  const callback = new URL(req.url).searchParams.has("currency");
  if (
    req.method !== "POST" ||
    Number(req.headers.get("content-length")) > 48000
  )
    return reply({ error: "Invalid request" }, 400);
  try {
    if (callback) return await confirmPayment(req);
    if (from && from !== origin && !local)
      return reply({ error: "Unknown storefront" }, 403);
    const { op, key, payload } = await req.json();
    if (op === "methods") return reply({ online });
    if (
      !["checkout", "request"].includes(op) ||
      typeof key !== "string" ||
      !payload ||
      typeof payload.name !== "string" ||
      !Array.isArray(payload.items) ||
      payload.items.length > 100 ||
      !/^[a-f0-9-]{36}$/i.test(key) ||
      Object.entries(payload).some(
        ([field, value]) =>
          field !== "items" && field !== "version" && typeof value !== "string",
      ) ||
      (payload.email && !/^[^ @]+@[^ @]+[.][^ @]+$/.test(payload.email)) ||
      (op === "checkout" &&
        (!payload.email ||
          !payload.phone ||
          payload.phone.replace(/\D/g, "").length < 7 ||
          payload.items.some(
            (x: any) =>
              !x ||
              typeof x.id !== "string" ||
              !Number.isSafeInteger(x.n) ||
              !Number.isSafeInteger(x.price),
          )))
    )
      return reply({ error: "Check your details." }, 400);
    if (
      op === "checkout" &&
      payload.method === "online" &&
      !online.includes(payload.currency)
    )
      return reply({ error: "Choose payment on collection." }, 400);
    if (
      op === "request" &&
      payload.items.some(
        (x: any) =>
          !x ||
          typeof x.name !== "string" ||
          Object.values(x).some(
            (v) => typeof v !== "string" && typeof v !== "number",
          ) ||
          !Number.isInteger(x.quantity) ||
          x.quantity < 1 ||
          x.quantity > 999,
      )
    )
      return reply({ error: "Check quote items." }, 400);
    const ip =
      req.headers.get("cf-connecting-ip") ||
      req.headers.get("x-forwarded-for")?.split(",")[0] ||
      "unknown";
    const order = await run(op, {
      key,
      payload,
      bucket: digest(ip + env("SUPABASE_SERVICE_ROLE_KEY")),
    });
    if (op === "request") return reply(order);
    const reference = order.id;
    if (order.method === "offline" || order.state !== "pending")
      return reply({
        reference,
        state: order.state,
        expires: order.expires_at,
      });
    if (order.payment_url)
      return reply({ reference, url: safeUrl(order.payment_url) });
    if (!order.repeat) {
      const { id, secret } = merchant(order.currency);
      try {
        const result = await gateway(
          "https://www.paynow.co.zw/interface/initiatetransaction",
          secret,
          {
            id,
            reference,
            amount: (order.total / 100).toFixed(2),
            additionalinfo: "Scantop IT Solutions",
            returnurl: origin + "/products?order=" + reference,
            resulturl:
              env("SUPABASE_URL") +
              "/functions/v1/store?currency=" +
              order.currency,
            authemail: payload.email,
            status: "Message",
          },
        );
        if (result.status.toLowerCase() !== "ok")
          throw Error("Payment not initiated");
        const url = safeUrl(result.browserurl);
        await run("payment_url", {
          id: reference,
          url,
          poll: safeUrl(result.pollurl),
        });
        return reply({ reference, url });
      } catch {
        console.error("Payment initiation failed", reference);
      }
    }
    return reply({
      reference,
      state: "unconfirmed",
      expires: order.expires_at,
    });
  } catch (e) {
    console.error(
      callback ? "Payment verification failed" : "Store request failed",
      e instanceof Error ? e.name : "error",
    );
    const msg = e instanceof Error ? e.message : "";
    return reply(
      {
        error:
          /^(Stock changed|Price changed|Please retry later|Check contact|Check enquiry)/.test(
            msg,
          )
            ? msg
            : "Request not confirmed. Check your details and try again.",
      },
      callback ? 503 : 400,
    );
  }
});
