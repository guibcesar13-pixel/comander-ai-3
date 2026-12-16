export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido." });
  }

  try {
    const { messages } = req.body ?? {};
    const key = process.env.OPENAI_API_KEY;

    if (!key) {
      return res.status(503).json({
        error: "A conexão com a IA ainda não foi configurada."
      });
    }

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: "Você é a Comander AI 3.0. Responda em português brasileiro."
            },
            ...messages.slice(-20)
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Erro na conexão."
      });
    }

    return res.status(200).json({
      reply: data.choices[0].message.content
    });
  } catch {
    return res.status(500).json({ error: "Erro no servidor." });
  }
}
