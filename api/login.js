const s = require("./_s");
module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "POST") return res.status(405).json({ error: { code: "METHOD_NOT_ALLOWED", message: "Use POST" } });
  const { name } = await s.body(req);
  const n = String(name || "").trim().slice(0, 20);
  if (n.length < 2) return res.status(400).json({ error: { code: "VALIDATION", message: "Type a name with at least 2 letters" } });
  res.setHeader("Set-Cookie", s.cookie(s.make(n), 3600));
  res.status(200).json({ ok: true, name: n });
};
