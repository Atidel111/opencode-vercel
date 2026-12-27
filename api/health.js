export default function handler(req, res) {
  res.json({ ok: true, app: "opencode-vercel", githubToken: Boolean(process.env.GITHUB_TOKEN), time: new Date().toISOString() });
}
