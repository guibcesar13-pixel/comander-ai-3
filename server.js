import express from "express";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body ?? {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Envie uma mensagem para começar." });
    }
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: "A conexão com a IA ainda não foi configurada. Adicione a chave de API no arquivo .env."
      });
    }

    const safeMessages = messages.slice(-20).map((m) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content ?? "").slice(0, 6000)
    }));

    const base = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
    const response = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: [
          { role: "system", content: "Você é a Comander AI 3.0. Responda em português brasileiro de forma clara, simpática e segura." },
          ...safeMessages
        ]
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || "Não foi possível obter uma resposta da IA."
      });
    }
    res.json({ reply: data?.choices?.[0]?.message?.content || "Não recebi uma resposta." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro no servidor. Tente novamente." });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Comander AI 3.0 rodando na porta ${port}`));
