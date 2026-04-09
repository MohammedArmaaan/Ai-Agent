import express from "express";
import dotenv from 'dotenv';
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // parse JSON bodies
  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Lumina Chat Server is running" });
  });

  // Gemini API (non-streaming)
  app.post('/api/gemini', async (req, res) => {
    const messages = req.body?.messages;
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Invalid messages' });
    }

    if (!process.env.GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY is not set in the server environment');
      return res.status(500).json({ error: 'GEMINI_API_KEY not configured on server' });
    }

    try {
      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

      const history = messages.slice(0, -1).map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));
      const lastMessage = messages[messages.length - 1].content;

      const chat = ai.chats.create({ model: 'gemini-3-flash-preview', history: history as any });
      const result = await chat.sendMessage({ message: lastMessage });
      res.json({ text: result.text });
    } catch (err) {
      console.error('Gemini API error:', err);
      res.status(500).json({ error: 'Gemini API error' });
    }
  });

  // Gemini streaming endpoint (SSE style)
  app.post('/api/gemini/stream', async (req, res) => {
    const messages = req.body?.messages;
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Invalid messages' });
    }

    if (!process.env.GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY is not set in the server environment');
      res.status(500).json({ error: 'GEMINI_API_KEY not configured on server' });
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders && res.flushHeaders();

    try {
      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

      const history = messages.slice(0, -1).map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));
      const lastMessage = messages[messages.length - 1].content;

      const chat = ai.chats.create({ model: 'gemini-3-flash-preview', history: history as any });
      const stream = await chat.sendMessageStream({ message: lastMessage });

      for await (const chunk of stream) {
        const payload = chunk?.text ?? '';
        // SSE: send as data lines; JSON-stringify to avoid newline issues
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }

      // end
      res.write('event: done\n\n');
      res.end();
    } catch (err) {
      console.error('Gemini streaming error:', err);
      res.write(`event: error\ndata: ${JSON.stringify(String(err))}\n\n`);
      res.end();
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
