// GitHub proxy: uses GITHUB_TOKEN env if set (private repos), else public API.
export default async function handler(req, res) {
  const { path = "user/repos?per_page=50&sort=updated" } = req.query;
  if (!/^[a-zA-Z0-9/_?&=.\-]+$/.test(path)) return res.status(400).json({ error: "bad path" });
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "opencode-vercel" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const r = await fetch(`https://api.github.com/${path}`, { headers });
    const data = await r.json();
    res.status(r.status).json(data);
  } catch (e) { res.status(502).json({ error: String(e) }); }
}
