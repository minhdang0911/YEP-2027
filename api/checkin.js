import fs from "node:fs";
import path from "node:path";
import { findGuestById } from "../src/data/guests.js";

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

let cachedHtml = null;

async function loadIndexHtml(origin) {
  if (cachedHtml) return cachedHtml;
  const distPath = path.join(process.cwd(), "dist", "index.html");
  if (fs.existsSync(distPath)) {
    cachedHtml = fs.readFileSync(distPath, "utf8");
    return cachedHtml;
  }
  const resp = await fetch(`${origin}/index.html`);
  if (!resp.ok) throw new Error(`Failed to fetch index.html: ${resp.status}`);
  cachedHtml = await resp.text();
  return cachedHtml;
}

export default async function handler(req, res) {
  try {
    const proto = req.headers["x-forwarded-proto"] || "https";
    const host = req.headers["x-forwarded-host"] || req.headers.host || "yep2027-iky.vercel.app";
    const origin = `${proto}://${host}`;

    const parsedUrl = new URL(req.url || "/checkin", origin);
    const rawTable = (parsedUrl.searchParams.get("table") || "KM").toUpperCase();
    const table = rawTable === "KA" ? "KA" : "KM";

    const guestId = parsedUrl.searchParams.get("guest") || "";
    const matchedGuest = findGuestById(guestId);
    const titleParam = (parsedUrl.searchParams.get("title") || "").trim();
    const nameParam = (parsedUrl.searchParams.get("name") || "").trim();

    const guestGreeting = matchedGuest
      ? matchedGuest.greeting
      : [titleParam, nameParam].filter(Boolean).join(" ") || "";

    const hasGuest = Boolean(guestGreeting);
    const pageTitle = hasGuest
      ? `Kính gửi ${guestGreeting} · Bàn ${table} - Tất Niên 2026 iKY`
      : `Thiệp Mời Tiệc Tất Niên 2026 · Bàn ${table} - iKY`;

    const description = hasGuest
      ? `Công ty iKY trân trọng kính mời ${guestGreeting} tham dự Tiệc Tất Niên 2026 · 17:00, Ngày 20/01/2027 tại Nhà hàng Tấm Palace (Vị trí: Bàn ${table}).`
      : `Trân trọng kính mời Quý Khách / Đối tác tham dự Tiệc Tất Niên 2026 · 17:00, Ngày 20/01/2027 tại Nhà hàng Tấm Palace (191 Đường Vành Đai Trong, P. An Lạc, TP.HCM).`;

    const ogImage = matchedGuest
      ? `${origin}/og/${matchedGuest.id}.jpg`
      : `${origin}/og-cover.jpg`;
    const ogUrl = `${origin}${parsedUrl.pathname}${parsedUrl.search}`;

    let html = await loadIndexHtml(origin);

    // Strip static title/OG tags so personalized tags take full precedence
    html = html
      .replace(/<title>[\s\S]*?<\/title>/i, "")
      .replace(/<meta[^>]+name=["']description["'][^>]*>/gi, "")
      .replace(/<meta[^>]+property=["']og:[^"']+["'][^>]*>/gi, "")
      .replace(/<meta[^>]+name=["']twitter:[^"']+["'][^>]*>/gi, "")
      .replace(/<link[^>]+rel=["']image_src["'][^>]*>/gi, "");

    const metaTags = `
    <title>${escapeAttr(pageTitle)}</title>
    <meta name="description" content="${escapeAttr(description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="vi_VN" />
    <meta property="og:site_name" content="iKY - Tiệc Tất Niên 2026" />
    <meta property="og:url" content="${escapeAttr(ogUrl)}" />
    <meta property="og:title" content="${escapeAttr(pageTitle)}" />
    <meta property="og:description" content="${escapeAttr(description)}" />
    <meta property="og:image" content="${escapeAttr(ogImage)}" />
    <meta property="og:image:secure_url" content="${escapeAttr(ogImage)}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <link rel="image_src" href="${escapeAttr(ogImage)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(pageTitle)}" />
    <meta name="twitter:description" content="${escapeAttr(description)}" />
    <meta name="twitter:image" content="${escapeAttr(ogImage)}" />`;

    html = html.replace(/<head>/i, `<head>${metaTags}`);

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).send(html);
  } catch (err) {
    console.error("OG checkin handler error:", err);
    return res.redirect(302, "/");
  }
}
