<img src="https://github.com/Tech-Psycho95/PromptDoc/blob/master/assets/prompt-doctor%20-%20image.png" width="1000"/>

# Prompt Doctor

Prompt Doctor is a clean, responsive Next.js app that transforms a rough idea into a structured, high-quality AI prompt. It returns an optimized prompt, a concise explanation of what improved, and three follow-up questions that help refine the result even more.

## Features

- OpenAI Responses API route with JSON Schema output validation
- Modern, responsive Tailwind interface with light and dark modes
- Framer Motion entrance and result animations
- Copy-to-clipboard action with toast feedback
- Character counter, example prompts, and `Ctrl + Enter` / `Cmd + Enter` submission
- Clear API and UI error handling

<img src="https://github.com/Tech-Psycho95/PromptDoc/blob/master/assets/JrHwDFb0Gu9gaRCxDyj5fXFVRrEhd08LLjUMwKqPiBYHcwTPpUiQdb81d6ItmsX1EQPyBJHlmss2WvvoNIZ2mgj9nq3A0X8yy3vU-7QyE_zo19eklIjVn_iwTRiibooC3feOK79MY4pRUEaFTxbZGdNY4jUJKmTyFd22C43PIxeQV5D8FTUxJGnQzjA8bhCB.jpg" width="1000"/>

## Tech stack

- Next.js 15 (App Router) and TypeScript
- Tailwind CSS
- OpenAI Responses API (direct server-side request)
- Framer Motion and Lucide icons
- Codex

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your environment file:

   ```bash
   cp .env.example .env.local
   ```

   On PowerShell, use:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Add a valid `OPENAI_API_KEY` to `.env.local`. You may optionally change `OPENAI_MODEL`; it defaults to `gpt-4.1-mini`.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Project structure

```text
app/
  api/improve/route.ts  # Server-only OpenAI Responses API endpoint
  globals.css           # Tailwind base styles and reusable utilities
  layout.tsx            # Metadata and root layout
  page.tsx              # Homepage orchestration
components/
  logo.tsx
  prompt-form.tsx       # Prompt input, examples, loading and keyboard shortcut
  results.tsx           # Optimized prompt and insight cards
  theme-toggle.tsx
  toast.tsx
lib/
  types.ts
```

## Deployment

This project is ready to deploy on Vercel. Import the repository, then add `OPENAI_API_KEY` (and optionally `OPENAI_MODEL`) to the project's Environment Variables before deploying. The API key is used only by the server route and is never exposed to the browser.

## Validation

Run a production build before deployment:

```bash
npm run build
```
