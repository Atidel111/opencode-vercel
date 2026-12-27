# OpenCode × Vercel × GitHub (Free)

Arabic RTL control center: GitHub repo explorer, file/tree reader, code/issue/PR search,
free OpenCode config generator (Zen/OpenRouter :free/GitHub Models/Ollama), developer tools
(JSON, Base64, SHA-256, UUID, JWT, slug), and an agent-prompt builder.

Deploy free on Vercel Hobby: import this repo, no build command, output `public`.
Optional env `GITHUB_TOKEN` (fine-grained, read-only) enables private repos via `/api/github`.

Honest limit: Vercel Hobby cannot host a persistent OpenCode server; run the agent locally
(`opencode serve --port 4096`) or in a temporary sandbox. This app is the control panel.
