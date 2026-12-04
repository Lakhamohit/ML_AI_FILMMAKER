/**
 * ML AI FILMMAKER — Modular Portfolio AI Assistant Widget (chatbot.js)
 * Completely standalone file: injects its own styles, UI, and interactive knowledge base
 * while automatically syncing with your active portfolio theme variables (--bg-color, --text-color, --surface-bg, --border-color).
 *
 * How to connect to your main HTML file:
 * Add just ONE line before </body>:
 *   <script src="chatbot.js" defer></script>
 */
(function () {
  if (window.__ML_AI_CHATBOT_LOADED__) return;
  window.__ML_AI_CHATBOT_LOADED__ = true;

  // --- 1. PORTFOLIO KNOWLEDGE BASE & DIRECTORIAL ASSISTANT ENGINE ---
  const BOT_CONFIG = {
    name: "ML AI STUDIO BOT",
    subtitle: "Directorial & Pipeline Assistant",
    email: "lakhwinderdasslakha10@gmail.com",
    youtube: "https://www.youtube.com/@mohitaiuniverse",
    linkedin: "https://in.linkedin.com/in/er-mohit-lakha",
    portfolioUrl: "https://lakhamohit.github.io/ML_AI_Filmmaker/",
    quickPrompts: [
      "What AI tools do you use?",
      "Episode turnaround & workflow?",
      "Show me featured projects",
      "How to hire / book inquiry?"
    ]
  };

  const KNOWLEDGE_BASE = [
    {
      keywords: ["hi", "hello", "hey", "namaste", "yo", "hola", "start"],
      reply:
        "Welcome to ML AI FILMMAKER! I am your Studio Pipeline Assistant. Ask me about Mohit's generative filmmaking stack (Veo 3.1, Kling 3.0 Omni, Higgsfield AI), 2-3 day episodic turnaround, 100-shot cinematic vault, or project bookings."
    },
    {
      keywords: ["tool", "tools", "stack", "pipeline", "software", "veo", "kling", "higgsfield", "highsfield", "sora", "runway", "midjourney", "elevenlabs", "suno", "flow"],
      reply:
        "Generative Toolchain & Stack:\n• Video & Physics: Kling 3.0 Omni, Google Veo 3.1, Higgsfield AI, Runway Gen-3 Alpha, OpenAI Sora\n• Character & Concept Lock: SDXL LoRA, FaceID ControlNet, Midjourney v6\n• Audio & Scoring: ElevenLabs (Voice Lock & Dubbing), Suno AI, Google Flow Music\n• Post & Automation: Premiere Pro, After Effects, DaVinci Resolve, Photoshop ExtendScript (.jsx)"
    },
    {
      keywords: ["turnaround", "time", "fast", "days", "delivery", "episode", "speed", "schedule", "process", "workflow"],
      reply:
        "Production Metrics & Workflow:\n• Turnaround: 2-3 Days per episode (Script-to-Screen)\n• Character Lock: 100% multi-angle facial & wardrobe consistency\n• Modular Pipeline: Empty environment plates + full-body character turnaround sheets + isolated prop sheets + camera motion control & stem mixing."
    },
    {
      keywords: ["project", "projects", "work", "works", "showreel", "reel", "film", "films", "video", "videos", "waris", "neon", "monk", "chronos", "aura", "maya"],
      reply:
        "Featured Productions on this Portfolio:\n1. NEON DRIFT 2099 (16:9 Sci-Fi Episodic Series)\n2. THE LAST MONK (16:9 35mm Historical Short Film)\n3. CHRONOS: MICRO-DRAMA (9:16 Vertical Thriller)\n4. AURA HYPERCAR (1:1 Automotive Action Spec Ad)\n5. AGENT MAYA: TURNAROUNDS (9:16 Character Lock)\n6. CALL TO WARIS SHAH (16:9 Cinematic Music Video Tribute)\n\nTip: Click 'Explore Works' or any project card to view before/after color grades and linked videos."
    },
    {
      keywords: ["shot", "shots", "vault", "camera", "lens", "lenses", "35mm", "85mm", "angle", "angles", "principle", "principles", "animation"],
      reply:
        "Cinematic Knowledge Vault:\n• 12 Principles of Animation adapted for AI keyframe & motion control\n• 100 Complete Camera Shot Types across 10 categories (Environment, Full Character, Medium, Close-Up, Eye/Micro, Prop/Macro, POV, Dynamic Motion, Composition, Special Optics)\n• Lens Focal Length Guide (8mm Fisheye to 300mm Telephoto)\n• Camera Angles & Motions (Dolly Zoom, 360 Orbit, Dutch Tilt, Whip Pan)"
    },
    {
      keywords: ["hire", "book", "booking", "contact", "email", "price", "pricing", "cost", "quote", "inquiry", "collab", "collaborate"],
      reply:
        "Available for directorial hiring, episodic AI series production, spec commercials, and studio pipeline consulting.\n• Direct Email: lakhwinderdasslakha10@gmail.com\n• YouTube: @mohitaiuniverse\n• LinkedIn: er-mohit-lakha\n\nYou can also scroll to the 'Book Inquiry' section or click 'Copy Email' below."
    },
    {
      keywords: ["who", "mohit", "about", "filmmaker", "director", "bio"],
      reply:
        "Mohit Lakha (ML AI FILMMAKER) is an AI Filmmaker & Generative Director specializing in script-to-screen episodic micro-dramas, 35mm/70mm photorealistic visual pipelines, multi-angle character lock, and high-fidelity sound stem mixing."
    }
  ];

  function generateBotResponse(rawInput) {
    const query = rawInput.toLowerCase().trim();
    if (!query) return "Type a question about tools, projects, shots, or booking!";

    // Check live DOM projects or vault shots if user asks about a specific term
    let bestMatch = null;
    let bestScore = 0;

    for (const entry of KNOWLEDGE_BASE) {
      let score = 0;
      for (const kw of entry.keywords) {
        if (query.includes(kw)) {
          score += kw.length > 4 ? 2 : 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = entry.reply;
      }
    }

    if (bestMatch) return bestMatch;

    // Fallback: search page cards/vault items dynamically
    const cardMatches = [];
    document.querySelectorAll(".project-card h3, .vault-card h3").forEach((el) => {
      const title = el.textContent.trim();
      if (title && query.split(/\s+/).some((w) => w.length > 2 && title.toLowerCase().includes(w))) {
        if (!cardMatches.includes(title)) cardMatches.push(title);
      }
    });

    if (cardMatches.length > 0) {
      return `I found matching items in the portfolio:\n• ${cardMatches.slice(0, 5).join("\n• ")}\n\nUse the top Search Bar or click on the Showcase / Knowledge Vault tabs to inspect them.`;
    }

    return (
      "I can help with Mohit's AI Filmmaking Pipeline (Veo 3.1, Kling 3.0 Omni, Higgsfield AI), 2-3 day episode turnaround, 100-shot cinematic vault, featured films, or booking inquiries. Try clicking one of the quick prompts below or email lakhwinderdasslakha10@gmail.com!"
    );
  }

  // --- 2. INJECT SCOPED CSS (ADAPTS TO PORTFOLIO THEME VARIABLES) ---
  const style = document.createElement("style");
  style.id = "ml-ai-chatbot-styles";
  style.textContent = `
    #ml-bot-launcher {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9990;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 18px;
      border-radius: 999px;
      background: var(--bg-color, #08090c);
      color: var(--text-color, #f3f4f6);
      border: 1.5px solid #00f2fe;
      box-shadow: 0 10px 30px rgba(0, 242, 254, 0.25);
      font-family: 'Courier New', Courier, monospace;
      font-size: 13px;
      font-weight: bold;
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    #ml-bot-launcher:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 34px rgba(0, 242, 254, 0.4);
    }
    #ml-bot-launcher .ml-bot-pulse {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #00f2fe;
      box-shadow: 0 0 8px #00f2fe;
    }

    #ml-bot-window {
      position: fixed;
      bottom: 84px;
      right: 24px;
      width: 370px;
      max-width: calc(100vw - 32px);
      height: 510px;
      max-height: calc(100vh - 115px);
      z-index: 9991;
      display: flex;
      flex-direction: column;
      border-radius: 18px;
      background: var(--bg-color, #08090c);
      color: var(--text-color, #f3f4f6);
      border: 1px solid var(--border-color, rgba(255, 255, 255, 0.18));
      box-shadow: 0 22px 55px rgba(0, 0, 0, 0.55);
      font-family: 'Courier New', Courier, monospace;
      overflow: hidden;
      opacity: 0;
      visibility: hidden;
      transform: translateY(14px) scale(0.97);
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    }
    #ml-bot-window.open {
      opacity: 1;
      visibility: visible;
      transform: translateY(0) scale(1);
    }

    .ml-bot-header {
      padding: 14px 16px;
      background: var(--surface-bg, rgba(255, 255, 255, 0.06));
      border-bottom: 1px solid var(--border-color, rgba(255, 255, 255, 0.16));
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .ml-bot-header-info {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .ml-bot-avatar {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: linear-gradient(135deg, #00f2fe, #2563eb);
      color: #08090c;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 15px;
      flex-shrink: 0;
    }
    .ml-bot-title {
      font-size: 13px;
      font-weight: bold;
      letter-spacing: 0.04em;
      line-height: 1.2;
    }
    .ml-bot-sub {
      font-size: 10px;
      color: #00f2fe;
      margin-top: 2px;
    }
    .ml-bot-actions {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .ml-bot-icon-btn {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      border: 1px solid var(--border-color, rgba(255, 255, 255, 0.16));
      background: transparent;
      color: var(--text-color, #f3f4f6);
      font-size: 12px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: border-color 0.2s ease, color 0.2s ease;
    }
    .ml-bot-icon-btn:hover {
      border-color: #00f2fe;
      color: #00f2fe;
    }

    .ml-bot-messages {
      flex: 1;
      padding: 14px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-size: 12px;
      line-height: 1.5;
    }
    .ml-msg {
      max-width: 86%;
      padding: 10px 12px;
      border-radius: 12px;
      white-space: pre-line;
      word-break: break-word;
    }
    .ml-msg.bot {
      align-self: flex-start;
      background: var(--surface-bg, rgba(255, 255, 255, 0.07));
      border: 1px solid var(--border-color, rgba(255, 255, 255, 0.14));
      color: var(--text-color, #f3f4f6);
      border-bottom-left-radius: 4px;
    }
    .ml-msg.user {
      align-self: flex-end;
      background: #00f2fe;
      color: #08090c;
      font-weight: bold;
      border-bottom-right-radius: 4px;
    }

    .ml-bot-chips {
      padding: 8px 12px;
      display: flex;
      gap: 6px;
      overflow-x: auto;
      border-top: 1px solid var(--border-color, rgba(255, 255, 255, 0.12));
      scrollbar-width: none;
    }
    .ml-bot-chips::-webkit-scrollbar {
      display: none;
    }
    .ml-chip {
      flex-shrink: 0;
      padding: 5px 10px;
      border-radius: 999px;
      font-family: inherit;
      font-size: 10px;
      background: var(--surface-bg, rgba(255, 255, 255, 0.06));
      color: var(--text-color, #f3f4f6);
      border: 1px solid var(--border-color, rgba(255, 255, 255, 0.18));
      cursor: pointer;
      transition: border-color 0.2s ease, color 0.2s ease;
    }
    .ml-chip:hover {
      border-color: #00f2fe;
      color: #00f2fe;
    }

    .ml-bot-input-row {
      padding: 10px 12px;
      border-top: 1px solid var(--border-color, rgba(255, 255, 255, 0.16));
      background: var(--surface-bg, rgba(255, 255, 255, 0.04));
      display: flex;
      gap: 8px;
      align-items: center;
    }
    #ml-bot-input {
      flex: 1;
      background: transparent;
      border: 1px solid var(--border-color, rgba(255, 255, 255, 0.2));
      border-radius: 10px;
      padding: 8px 11px;
      font-family: inherit;
      font-size: 12px;
      color: var(--text-color, #f3f4f6);
      outline: none;
    }
    #ml-bot-input:focus {
      border-color: #00f2fe;
    }
    #ml-bot-send {
      padding: 8px 14px;
      border-radius: 10px;
      border: none;
      background: #00f2fe;
      color: #08090c;
      font-family: inherit;
      font-size: 12px;
      font-weight: bold;
      cursor: pointer;
      transition: opacity 0.2s ease;
    }
    #ml-bot-send:hover {
      opacity: 0.88;
    }
  `;
  document.head.appendChild(style);

  // --- 3. BUILD WIDGET DOM ---
  function mountChatbot() {
    const launcher = document.createElement("button");
    launcher.id = "ml-bot-launcher";
    launcher.type = "button";
    launcher.setAttribute("aria-label", "Open AI Studio Assistant");
    launcher.innerHTML = `<span class="ml-bot-pulse"></span><span>AI Assistant</span>`;

    const win = document.createElement("div");
    win.id = "ml-bot-window";
    win.setAttribute("role", "dialog");
    win.setAttribute("aria-label", BOT_CONFIG.name);
    win.innerHTML = `
      <div class="ml-bot-header">
        <div class="ml-bot-header-info">
          <div class="ml-bot-avatar">AI</div>
          <div>
            <div class="ml-bot-title">${BOT_CONFIG.name}</div>
            <div class="ml-bot-sub">● ${BOT_CONFIG.subtitle}</div>
          </div>
        </div>
        <div class="ml-bot-actions">
          <button type="button" class="ml-bot-icon-btn" id="ml-bot-clear" title="Clear chat">↺</button>
          <button type="button" class="ml-bot-icon-btn" id="ml-bot-close" title="Close chat">✕</button>
        </div>
      </div>
      <div class="ml-bot-messages" id="ml-bot-messages"></div>
      <div class="ml-bot-chips" id="ml-bot-chips"></div>
      <form class="ml-bot-input-row" id="ml-bot-form">
        <input type="text" id="ml-bot-input" placeholder="Ask about tools, films, shots..." autocomplete="off" />
        <button type="submit" id="ml-bot-send">Send</button>
      </form>
    `;

    document.body.appendChild(launcher);
    document.body.appendChild(win);

    const messagesEl = document.getElementById("ml-bot-messages");
    const chipsEl = document.getElementById("ml-bot-chips");
    const formEl = document.getElementById("ml-bot-form");
    const inputEl = document.getElementById("ml-bot-input");
    const closeBtn = document.getElementById("ml-bot-close");
    const clearBtn = document.getElementById("ml-bot-clear");

    function appendMessage(text, sender) {
      const bubble = document.createElement("div");
      bubble.className = `ml-msg ${sender}`;
      bubble.textContent = text;
      messagesEl.appendChild(bubble);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function resetChat() {
      messagesEl.innerHTML = "";
      appendMessage(
        "Hello! I am Mohit's standalone AI Filmmaker Assistant. Ask me about the generative stack, episode turnaround, 100-shot vault, or project bookings.",
        "bot"
      );
    }

    function handleUserQuery(text) {
      const clean = text.trim();
      if (!clean) return;
      appendMessage(clean, "user");
      inputEl.value = "";
      setTimeout(() => {
        const reply = generateBotResponse(clean);
        appendMessage(reply, "bot");
      }, 220);
    }

    BOT_CONFIG.quickPrompts.forEach((promptText) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "ml-chip";
      chip.textContent = promptText;
      chip.addEventListener("click", () => handleUserQuery(promptText));
      chipsEl.appendChild(chip);
    });

    launcher.addEventListener("click", () => {
      win.classList.toggle("open");
      if (win.classList.contains("open")) {
        setTimeout(() => inputEl.focus(), 100);
      }
    });

    closeBtn.addEventListener("click", () => win.classList.remove("open"));
    clearBtn.addEventListener("click", resetChat);

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      handleUserQuery(inputEl.value);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && win.classList.contains("open")) {
        win.classList.remove("open");
      }
    });

    resetChat();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountChatbot);
  } else {
    mountChatbot();
  }
})();
