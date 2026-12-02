// Password gate for the signature lab on Vercel (Routing Middleware).
//
// - The app (HTML, JS, CSS) needs a session cookie.
// - Images stay public: they are loaded by recipients' mail clients from every
//   signature that has been pasted, so they must never sit behind a login.
// - The password lives in the SIGNATURE_LAB_PASSWORD environment variable.
//   Changing it signs everyone out.
import { next } from "@vercel/functions";

const APP_PATH = "/lab-7k4q2";
const COOKIE_NAME = "necom_sl";
const SESSION_DAYS = 180;

export const config = {
  // Everything except image files.
  matcher: ["/((?!.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico)$).*)"],
};

const BASE_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "same-origin",
  "X-Content-Type-Options": "nosniff",
};

export default async function middleware(request) {
  const password = process.env.SIGNATURE_LAB_PASSWORD;
  if (!password) {
    return new Response("Signature lab is not configured.", { status: 503, headers: BASE_HEADERS });
  }

  const expected = await sessionToken(password);

  if (request.method === "POST") {
    const form = await request.formData().catch(() => null);
    const submitted = String(form?.get("password") ?? "");

    if (safeEqual(await sessionToken(submitted), expected)) {
      return new Response(null, {
        status: 303,
        headers: {
          ...BASE_HEADERS,
          Location: `${APP_PATH}/`,
          "Set-Cookie": `${COOKIE_NAME}=${expected}; Path=${APP_PATH}; Max-Age=${SESSION_DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`,
        },
      });
    }

    await new Promise((resolve) => setTimeout(resolve, 600));
    return loginPage(true);
  }

  if (safeEqual(readCookie(request, COOKIE_NAME), expected)) {
    return next({ headers: { "X-Robots-Tag": BASE_HEADERS["X-Robots-Tag"] } });
  }

  return loginPage(false);
}

async function sessionToken(secret) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret || "\u0000"),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode("necom-signature-lab/v1"));
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function readCookie(request, name) {
  const header = request.headers.get("cookie") || "";
  const match = header.split(/;\s*/).find((part) => part.startsWith(`${name}=`));
  return match ? match.slice(name.length + 1) : "";
}

function loginPage(failed) {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow, noarchive" />
<title>NECom</title>
<link rel="icon" href="${APP_PATH}/favicon-necom.png" type="image/png" />
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 16px;
    background: radial-gradient(circle at 90% 0%, rgba(181,154,113,.14), transparent 28rem), #0a0a0a;
    color: #d8dada; font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
  form { width: min(360px, 100%); display: grid; gap: 14px; padding: 28px; border-radius: 16px;
    background: #ffffff; color: #111111; box-shadow: 0 26px 80px rgba(0,0,0,.32); color-scheme: light; }
  img { width: 120px; height: auto; filter: invert(1); }
  h1 { margin: 0; font: italic 400 1.4rem Georgia, "Times New Roman", serif; }
  label { display: grid; gap: 6px; font-size: .82rem; font-weight: 700; }
  input { font: inherit; padding: 12px 14px; border: 1px solid #e6e4dd; border-radius: 12px; }
  input:focus { outline: none; box-shadow: 0 0 0 3px rgba(181,154,113,.28); border-color: #b59a71; }
  button { font: inherit; font-weight: 800; min-height: 48px; border: 0; border-radius: 14px;
    background: #111111; color: #ffffff; cursor: pointer; }
  .error { margin: 0; color: #b3261e; font-size: .82rem; }
</style>
</head>
<body>
<form method="post" action="${APP_PATH}/">
  <img src="${APP_PATH}/necom-1.png" alt="NECom" />
  <h1>Email Signature Lab</h1>
  <label>Password / Parole
    <input type="password" name="password" autocomplete="current-password" required autofocus />
  </label>
  ${failed ? '<p class="error" role="alert">Wrong password. / Nepareiza parole.</p>' : ""}
  <button type="submit">Enter / Ieiet</button>
</form>
</body>
</html>`;

  return new Response(html, {
    status: failed ? 401 : 200,
    headers: { ...BASE_HEADERS, "Content-Type": "text/html; charset=utf-8" },
  });
}
