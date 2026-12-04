const s = require("./_s");
module.exports = (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  const user = s.read(req);
  if (!user) return res.status(401).json({ error: { code: "UNAUTHORIZED", message: "Who are you? No session cookie came with this request." } });
  res.status(200).json({ name: user, room: "Members room: you got in because of your cookie" });
};
