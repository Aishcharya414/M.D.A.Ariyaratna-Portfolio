# Aishcharya Ariyaratna — Portfolio

A blueprint-themed portfolio with a knowledge-restricted AI assistant, "Ask Aishcharya," that answers
recruiter questions using only the content in `src/knowledge.js`.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Import the repo in Vercel.
3. In the Vercel project settings → Environment Variables, add:
   - `ANTHROPIC_API_KEY` = your Anthropic API key
4. Deploy. Vercel will automatically detect the Vite build and the `/api/chat` serverless function.

## Editing your content

- **Site copy** (bio, projects, experience): edit `src/App.jsx`.
- **Ask Aishcharya's knowledge**: edit `src/knowledge.js`. The assistant is instructed to answer ONLY
  from this file and to say "I don't have enough information about that yet." for anything outside it.
- **Colors/fonts (design tokens)**: edit `tailwind.config.js`.

## Project structure

```
api/chat.js         → serverless function, calls Claude API server-side (keeps your key private)
src/App.jsx          → main page layout (hero, about, experience, projects, education, contact)
src/AskAishcharya.jsx→ floating chat widget
src/knowledge.js     → the assistant's restricted knowledge base + system prompt
src/index.css        → global styles
tailwind.config.js   → color palette, fonts, design tokens
```

## Notes

- The chat widget calls `/api/chat`, a Vercel serverless function — your Anthropic API key never
  reaches the browser.
- If `ANTHROPIC_API_KEY` isn't set in Vercel, the chat will show an error — set it before sharing the
  live link with recruiters.
