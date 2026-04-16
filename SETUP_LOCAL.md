# PromptBot Generator – Local Setup Guide

## Prerequisites
- Node.js v18+ installed → https://nodejs.org
- npm (comes with Node.js)

---

## Steps to Run Locally in VS Code

### 1. Extract & Open Project
Unzip the project folder and open it in VS Code:
```
File → Open Folder → select promptbotgenerator-clean
```

### 2. Install Dependencies
Open the VS Code terminal (`Ctrl + `` ` ``) and run:
```bash
npm install
```

### 3. Start the Dev Server
```bash
npm run dev
```

The app will be available at: **http://localhost:8080**

---

## Environment Variables (Already Configured)
The `.env` file already has Supabase credentials. No changes needed for the UI demo.

If you want the chatbot feature to work (Demo page), you'll need to add your **OpenAI API key** to your Supabase project's Edge Function secrets:
- Go to https://supabase.com → your project → Edge Functions → Secrets
- Add: `OPENAI_API_KEY = sk-...your-key...`

---

## Project Structure
```
src/
  pages/
    Index.tsx        ← Home page
    Generator.tsx    ← Prompt Generator
    Demo.tsx         ← Live chatbot demo
    Documentation.tsx← Docs page
  components/
    ChatInterface.tsx← Chat UI
    GeneratorForm.tsx← Prompt form
    Navbar.tsx       ← Navigation
  lib/
    chatbot.ts       ← API call logic
```

---

## Changes Made (Watermark Removal)
- Removed `lovable-tagger` plugin from `vite.config.ts`
- Removed `lovable-tagger` from `package.json` devDependencies
- Updated edge function to use OpenAI API instead of Lovable gateway
- Updated Documentation page to remove Lovable branding
