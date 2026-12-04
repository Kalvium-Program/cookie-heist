const crypto = require("crypto");
const SECRET = process.env.HEIST_SECRET || "practice-only-secret";
const NAME = "heist_session";
const sign = (v) => crypto.createHmac("sha256", SECRET).update(v).digest("hex").slice(0, 24);
exports.NAME = NAME;
exports.make = (user) => { const b = Buffer.from(user).toString("base64url"); return b + "." + sign(b); };
exports.read = (req) => {
  const raw = (req.headers.cookie || "").split(";").map((s) => s.trim()).find((s) => s.startsWith(NAME + "="));
  if (!raw) return null;
  const [b, sig] = decodeURIComponent(raw.slice(NAME.length + 1)).split(".");
  if (!b || !sig || sign(b) !== sig) return null;
  return Buffer.from(b, "base64url").toString();
};
exports.cookie = (value, maxAge) => `${NAME}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
exports.body = async (req) => {
  if (req.body && typeof req.body === "object") return req.body;
  let s = ""; for await (const c of req) s += c; try { return JSON.parse(s || "{}"); } catch { return {}; }
};
