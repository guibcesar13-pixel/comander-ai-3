const form = document.querySelector("#composer");
const input = document.querySelector("#message");
const chat = document.querySelector("#chat");
const welcome = document.querySelector("#welcome");
const send = document.querySelector("#send");
const history = [];

function addBubble(role, text, extra = "") {
  const el = document.createElement("div");
  el.className = `bubble ${role} ${extra}`;
  el.textContent = text;
  chat.appendChild(el);
  el.scrollIntoView({ behavior: "smooth", block: "end" });
  return el;
}
async function sendMessage(text) {
  const clean = text.trim();
  if (!clean || send.disabled) return;
  welcome.hidden = true;
  input.value = "";
  input.style.height = "auto";
  addBubble("user", clean);
  history.push({ role: "user", content: clean });
  send.disabled = true;
  const waiting = addBubble("assistant", "Pensando…");
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Falha na conexão.");
    waiting.textContent = data.reply;
    history.push({ role: "assistant", content: data.reply });
  } catch (err) {
    waiting.textContent = `Não consegui responder: ${err.message}`;
    waiting.classList.add("error");
  } finally {
    send.disabled = false;
    input.focus();
  }
}
form.addEventListener("submit", e => { e.preventDefault(); sendMessage(input.value); });
input.addEventListener("input", () => { input.style.height = "auto"; input.style.height = `${Math.min(input.scrollHeight,130)}px`; });
document.querySelectorAll(".suggestion").forEach(btn => btn.addEventListener("click", () => sendMessage(btn.dataset.prompt)));
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
