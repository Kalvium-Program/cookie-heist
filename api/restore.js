const s = require("./_s");
module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "POST") return res.status(405).json({ error: { code: "METHOD_NOT_ALLOWED", message: "Use POST" } });
  const { value } = await s.body(req);
  const v = String(value || "").trim();
  const [b, sig] = v.split(".");
  const fake = { headers: { cookie: s.NAME + "=" + encodeURIComponent(v) } };
  if (!b || !sig || !s.read(fake)) return res.status(400).json({ error: { code: "BAD_COOKIE", message: "That is not a cookie value this site gave out. Copy the whole Value again." } });
  res.setHeader("Set-Cookie", s.cookie(v, 3600));
  res.status(200).json({ ok: true });
};
