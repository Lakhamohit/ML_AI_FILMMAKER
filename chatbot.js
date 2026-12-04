/**
 * ML AI FILMMAKER — Modular Portfolio AI Assistant Widget (chatbot-v2.js)
 * Completely standalone file with expanded HR / Recruiter & Client Hiring Brain.
 * Syncs automatically with your active portfolio theme variables (--bg-color, --text-color, --surface-bg, --border-color).
 *
 * How to connect to your main HTML file:
 * Add just ONE line before </body>:
 *   <script src="chatbot-v2.js" defer></script>
 */
(function () {
  if (window.__ML_AI_CHATBOT_LOADED__) return;
  window.__ML_AI_CHATBOT_LOADED__ = true;

  // --- 1. PORTFOLIO & HR RECRUITER KNOWLEDGE BASE ---
  const BOT_CONFIG = {
    name: "ML AI STUDIO BOT",
    subtitle: "HR, Hiring & Pipeline Assistant",
    email: "lakhwinderdasslakha10@gmail.com",
    youtube: "https://www.youtube.com/@mohitaiuniverse",
    linkedin: "https://in.linkedin.com/in/er-mohit-lakha",
    portfolioUrl: "https://lakhamohit.github.io/ML_AI_Filmmaker/",
    quickPrompts: [
      "Why hire Mohit? (Strengths)",
      "Studio & Team Experience",
      "Availability, Notice & Location",
      "Tools, Workflow & Turnaround",
      "Salary / Freelance Rates",
      "Contact & Resume / Inquiry"
    ]
  };

  const KNOWLEDGE_BASE = [
    // Greetings
    {
      keywords: ["hi", "hello", "hey", "namaste", "yo", "hola", "start", "good morning", "good evening"],
      reply:
        "Hello! Welcome to ML AI FILMMAKER. I am Mohit Lakha's Studio & HR Assistant. Whether you are a recruiter, producer, or client, ask me about his studio experience, AI filmmaking toolchain, 2-3 day episode turnaround, availability, relocation/remote readiness, or portfolio projects!"
    },

    // HR: Why hire Mohit / Unique Value Proposition / Strengths
    {
      keywords: ["why hire", "strength", "strengths", "unique", "stand out", "value", "best", "skill", "skills", "fit", "qualify", "qualification", "capabilit"],
      reply:
        "Why Hire Mohit Lakha (Key Strengths):\n• Proven Production Speed: Delivers complete script-to-screen AI episodes (visuals, character sheets, angles, sound stems) in 2-3 days.\n• Engineering + Cinema Mindset: Combines technical precision (spatial locks, eye-line continuity, custom Photoshop .jsx automation, Python/PyTorch pipelines) with classic 35mm/70mm film grammar.\n• 100% Character & Environment Lock: Eliminates AI drift using modular turnaround sheets, empty environment plates, and isolated prop sheets.\n• Fast Troubleshooting: Diagnoses generative artifacts and rewrites prompts with physical/optical workarounds under tight studio deadlines."
    },

    // HR: Experience & Studio Background
    {
      keywords: ["experience", "background", "studio", "team", "work history", "past work", "role", "roles", "job", "previous", "company", "hkk", "collaborat"],
      reply:
        "Studio & Production Experience:\n• Role: AI Visual & Video Artist in a 7-member commercial AI filmmaking production team.\n• Core Responsibilities: Translating producer and director scripts into complete scenes, multi-angle character turnaround sheets, 30 AD & modern environment plates, dynamic camera framing, and episodic cuts.\n• Track Record: Delivered multi-episode vertical micro-dramas, historical series, sci-fi prototypes, and music videos on strict 2-3 day episode sprints, alongside studio media cataloging and multilingual dubbing benchmarks."
    },

    // HR: Availability, Notice Period, Relocation & Remote Work
    {
      keywords: ["availab", "notice", "join", "joining", "immediate", "remote", "hybrid", "onsite", "on-site", "relocat", "location", "noida", "india", "timezone", "time zone", "shift", "full time", "full-time", "freelance", "contract"],
      reply:
        "Availability & Work Preferences:\n• Employment Types: Open to Full-Time roles, Studio Retainers, Contract/Episodic sprints, and Freelance Directing/AI Artist commissions.\n• Location & Setup: Based in Noida / NCR, India — fully equipped for Remote global collaboration (flexible across US/UK/EU/IST production overlap) as well as On-site/Hybrid roles.\n• Onboarding: Ready for immediate discussion and fast project kickoff. Email lakhwinderdasslakha10@gmail.com to confirm exact start dates."
    },

    // HR: Compensation, Salary, Budget & Rates
    {
      keywords: ["salary", "ctc", "package", "rate", "rates", "price", "pricing", "cost", "quote", "budget", "pay", "compensation", "per episode", "hourly"],
      reply:
        "Compensation & Project Pricing:\n• Full-Time / Retainer: Flexible and competitive based on role scope, studio scale, and responsibilities.\n• Episodic / Commercial Projects: Quoted per episode, per minute of finished video, or per asset pack (character sheets + environment plates + final cut).\n• Next Step: Share your script length, target aspect ratio (9:16 or 16:9), and deadline via lakhwinderdasslakha10@gmail.com for a tailored quote within 24 hours."
    },

    // HR: Education & Technical Background
    {
      keywords: ["education", "degree", "college", "study", "engineer", "engineering", "technical", "coding", "python", "script", "automation"],
      reply:
        "Education & Technical Edge:\n• Engineering graduate (Er. Mohit Lakha) blending technical problem-solving with visual storytelling.\n• Beyond prompt engineering, Mohit builds custom Adobe Photoshop ExtendScript (.jsx) batch automation, local Python/PyTorch diffusion workflows, and automated media/dubbing pipelines on macOS."
    },

    // HR: Teamwork, Communication & Handling Revisions/Feedback
    {
      keywords: ["teamwork", "communication", "feedback", "revision", "revisions", "pressure", "deadline", "deadlines", "collaborate", "leadership", "conflict"],
      reply:
        "Collaboration & Revision Workflow:\n• Experienced working directly with producers, directors, and team leads to break scripts into shot-by-shot visual boards.\n• Fast Iteration: Because environments, characters, and props are locked in separate modular passes before animation, client or director revisions are isolated and resolved rapidly without regenerating an entire scene from scratch."
    },

    // HR: AI Copyright, Ethics & Commercial Safety
    {
      keywords: ["copyright", "legal", "safe", "safety", "commercial", "rights", "ethics", "disclosure", "original", "watermark"],
      reply:
        "Commercial Readiness & AI Transparency:\n• Workflows are built around commercial-grade studio platforms (Google Veo 3.1, Kling 3.0 Ultra/Omni, Higgsfield AI, ElevenLabs, Adobe Creative Cloud) with clean, artifact-free 35mm/70mm film aesthetics.\n• Follows transparent AI content disclosure standards and protects client scripts, custom LoRAs, and unreleased episode assets under strict confidentiality."
    },

    // HR: Resume / CV / Portfolio Links
    {
      keywords: ["resume", "cv", "linkedin", "youtube", "channel", "link", "links", "profile", "social"],
      reply:
        "Official Profiles & Resume Request:\n• LinkedIn: https://in.linkedin.com/in/er-mohit-lakha\n• YouTube Showcase: https://www.youtube.com/@mohitaiuniverse\n• Live Portfolio: https://lakhamohit.github.io/ML_AI_Filmmaker/\n• Request PDF Resume / CV: Email lakhwinderdasslakha10@gmail.com and Mohit will send his latest CV and private episodic screener links."
    },

    // Tools & Generative Stack
    {
      keywords: ["tool", "tools", "stack", "pipeline", "software", "veo", "kling", "higgsfield", "highsfield", "sora", "runway", "midjourney", "elevenlabs", "suno", "flow", "davinci", "premiere", "photoshop"],
      reply:
        "Generative Toolchain & Stack:\n• Video & Physics: Kling 3.0 Omni, Google Veo 3.1, Higgsfield AI, Runway Gen-3 Alpha, OpenAI Sora\n• Character & Concept Lock: SDXL LoRA, FaceID ControlNet, Midjourney v6\n• Audio & Scoring: ElevenLabs (Voice Lock & Multilingual Dubbing), Suno AI, Google Flow Music\n• Post & Automation: DaVinci Resolve, Premiere Pro, After Effects, Photoshop ExtendScript (.jsx)"
    },

    // Turnaround & Production Workflow
    {
      keywords: ["turnaround", "time", "fast", "days", "delivery", "episode", "speed", "schedule", "process", "workflow", "how do you work"],
      reply:
        "Production Metrics & 4-Stage Pipeline:\n• Turnaround: 2-3 Days per episode (Script-to-Screen)\n• Character Lock: 100% multi-angle facial & costume consistency\n1. Pre-Production Lock: Full-body character turnaround sheets + opposite-angle empty environment plates + prop sheets.\n2. Motion Synthesis: Physics-accurate video generation in Kling 3.0 / Veo 3.1 / Higgsfield.\n3. Audio & Voice: ElevenLabs voice acting/dubbing + custom stem scoring.\n4. Finishing: DaVinci Resolve / Premiere color grading (35mm Kodak stock look) & sound mix."
    },

    // Featured Projects & Showreel
    {
      keywords: ["project", "projects", "work", "works", "showreel", "reel", "film", "films", "video", "videos", "waris", "neon", "monk", "chronos", "aura", "maya"],
      reply:
        "Featured Productions on this Portfolio:\n1. NEON DRIFT 2099 (16:9 Sci-Fi Episodic Series)\n2. THE LAST MONK (16:9 35mm Historical Short Film)\n3. CHRONOS: MICRO-DRAMA (9:16 Vertical Thriller)\n4. AURA HYPERCAR (1:1 Automotive Action Spec Ad)\n5. AGENT MAYA: TURNAROUNDS (9:16 Character Lock)\n6. CALL TO WARIS SHAH (16:9 Cinematic Music Video Tribute)\n\nTip: Click 'Watch 60s Reel' in the hero section or click any project card to inspect before/after color grades and videos."
    },

    // Knowledge Vault & 100 Shots
    {
      keywords: ["shot", "shots", "vault", "camera", "lens", "lenses", "35mm", "85mm", "angle", "angles", "principle", "principles", "animation"],
      reply:
        "Cinematic Knowledge Vault:\n• 12 Principles of Animation adapted for AI keyframe & motion control\n• 100 Complete Camera Shot Types across 10 categories (Environment, Full Character, Medium, Close-Up, Eye/Micro, Prop/Macro, POV, Dynamic Motion, Composition, Special Optics)\n• Lens Focal Length Guide (8mm Fisheye to 300mm Telephoto)\n• Camera Angles & Motions (Dolly Zoom, 360 Orbit, Dutch Tilt, Whip Pan)"
    },

    // Booking / Contact
    {
      keywords: ["hire", "book", "booking", "contact", "email", "inquiry", "interview", "call", "meeting", "schedule"],
      reply:
        "Schedule an Interview or Book a Project:\n• Direct Email: lakhwinderdasslakha10@gmail.com\n• LinkedIn: https://in.linkedin.com/in/er-mohit-lakha\n• YouTube: https://www.youtube.com/@mohitaiuniverse\n\nClick 'Book Inquiry' in the top navigation bar or email directly to set up an interview or discovery call."
    },

    // About / Bio
    {
      keywords: ["who", "mohit", "about", "filmmaker", "director", "bio", "introduce", "yourself"],
      reply:
        "Mohit Lakha (ML AI FILMMAKER) is an AI Filmmaker & Generative Director specializing in script-to-screen episodic micro-dramas, 35mm/70mm photorealistic visual pipelines, multi-angle character lock, and high-fidelity sound stem mixing."
    }
  ];

  function generateBotResponse(rawInput) {
    const query = rawInput.toLowerCase().trim();
    if (!query) return "Ask an HR, hiring, or pipeline question—or tap one of the quick prompts below!";

    let bestMatch = null;
    let bestScore = 0;

    for (const entry of KNOWLEDGE_BASE) {
      let score = 0;
      for (const kw of entry.keywords) {
        if (query.includes(kw)) {
          score += kw.length > 5 ? 3 : kw.length > 3 ? 2 : 1;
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
      "Great question! For specific HR inquiries, custom quotes, or private episode screeners, reach out directly at lakhwinderdasslakha10@gmail.com or connect on LinkedIn (er-mohit-lakha). You can also ask me about Mohit's strengths, studio experience, availability, or AI tools!"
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
      width: 380px;
      max-width: calc(100vw - 32px);
      height: 525px;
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
      max-width: 88%;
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
      flex-wrap: wrap;
      gap: 6px;
      max-height: 82px;
      overflow-y: auto;
      border-top: 1px solid var(--border-color, rgba(255, 255, 255, 0.12));
      scrollbar-width: thin;
      scrollbar-color: #00f2fe transparent;
    }
    .ml-bot-chips::-webkit-scrollbar {
      width: 4px;
    }
    .ml-bot-chips::-webkit-scrollbar-thumb {
      background: #00f2fe;
      border-radius: 4px;
    }
    .ml-chip {
      padding: 5px 10px;
      border-radius: 999px;
      font-family: inherit;
      font-size: 10px;
      background: var(--surface-bg, rgba(255, 255, 255, 0.06));
      color: var(--text-color, #f3f4f6);
      border: 1px solid var(--border-color, rgba(255, 255, 255, 0.18));
      cursor: pointer;
      transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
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
    launcher.setAttribute("aria-label", "Open HR & AI Studio Assistant");
    launcher.innerHTML = `<span class="ml-bot-pulse"></span><span>AI & HR Assistant</span>`;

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
        <input type="text" id="ml-bot-input" placeholder="Ask HR, hiring, tools, or project Qs..." autocomplete="off" />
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
        "Hello! I am Mohit's HR & Studio Pipeline Assistant. Ask me why studios hire Mohit, his team experience, availability, rates, or his 2-3 day AI filmmaking workflow.",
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
