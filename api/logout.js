const s = require("./_s");
module.exports = (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Set-Cookie", s.cookie("", 0));
  res.status(200).json({ ok: true });
};
