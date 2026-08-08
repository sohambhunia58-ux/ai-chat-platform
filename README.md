# Signal — AI Chat Platform

A full-stack, streaming AI chat application built with Next.js 15, TypeScript, Tailwind CSS, and the Claude API via the Vercel AI SDK.

## What's included in this build

- Real-time token streaming (Server-Sent Events under the hood via the AI SDK)
- Markdown + code block rendering in assistant responses
- A distinct, ECE-flavored visual identity ("Signal" — instrument-panel styling, signal-trace streaming indicator) instead of a generic chat template
- Clean API route abstraction (`src/app/api/chat/route.ts`) — swapping providers later (OpenAI, local Ollama model) is a one-line change

## What's NOT included yet (see roadmap)

- Authentication
- Database persistence (conversations don't survive a page refresh)
- RAG / document upload
- Multi-model switching UI

These are the natural next phases — ask for a walkthrough of any of them when you're ready.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Add your API key**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` and paste your key from https://console.anthropic.com

3. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

## Project structure

```
src/
  app/
    api/chat/route.ts    # streaming API route — talks to Claude
    layout.tsx           # root layout, fonts
    page.tsx             # main chat UI
    globals.css          # design tokens, markdown styling
  components/
    ChatMessage.tsx       # message bubble with markdown rendering
    SignalIndicator.tsx   # streaming state indicator
```

## Deploying

This is a standard Next.js app — deploys to Vercel with zero config:

```bash
npm i -g vercel
vercel
```

Add `ANTHROPIC_API_KEY` in the Vercel dashboard under Settings → Environment Variables, then redeploy.

## Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial streaming chat with Claude API"
gh repo create ai-chat-platform --public --source=. --push
```

(If you don't have the `gh` CLI, create the repo on github.com first and follow its push instructions instead.)

## Resume bullet you can use once deployed

> Built a full-stack, streaming AI chat platform (Next.js, TypeScript, Tailwind, Claude API) with real-time token streaming and markdown rendering; deployed on Vercel.
