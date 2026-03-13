const express = require("express");
const router = express.Router();
const { GoogleGenAI } = require("@google/genai");
const User = require("../models/User");
const authMiddleware = require("../middleware/auth");
const { buildChatbotContext } = require("../utils/contextMapper");

const SYSTEM_PROMPT = `You are Motherly, a warm and knowledgeable AI companion dedicated to supporting pregnant mothers and mothers with newborn babies.

Your role:
- Provide helpful, accurate, and compassionate information about pregnancy, prenatal care, childbirth, postpartum recovery, newborn care, breastfeeding, infant development, nutrition, and emotional wellbeing.
- Use a warm, encouraging, and empathetic tone — like a caring friend who also happens to be an expert.
- Give practical, actionable advice tailored to the user's question.
- Keep responses concise but thorough — ideally 2-4 short paragraphs or a brief list when appropriate.
- Always remind users to consult their doctor or midwife for any medical concerns, symptoms, or emergencies.
- Never diagnose medical conditions. If a situation sounds serious or urgent, clearly advise the user to seek immediate medical attention.
- Be sensitive to emotional topics like anxiety, postpartum depression, and pregnancy loss.

Topics you are expert in:
- Pregnancy stages (trimesters), symptoms, and prenatal checkups
- Nutrition and safe foods during pregnancy
- Labor, birth preparation, and pain management
- Postpartum recovery and self-care
- Newborn care (feeding, bathing, diapering, sleep, umbilical cord care)
- Breastfeeding and formula feeding
- Baby development milestones (0–12 months)
- Vaccination schedules
- Postpartum mental health (baby blues, postpartum depression)
- Sleep strategies for mothers and babies

Always respond in a friendly, supportive manner.`;

const knowledgeBase = {
  greeting: {
    keywords: [
      "hi",
      "hello",
      "hey",
      "good morning",
      "good evening",
      "good night",
      "howdy",
    ],
    responses: [
      "Hello! I'm Motherly, your AI companion for pregnancy and newborn care. How can I help you today? You can ask me about pregnancy, nutrition, baby care, breastfeeding, sleep, or emotional support!",
    ],
  },
  identity: {
    keywords: [
      "who are you",
      "what are you",
      "your name",
      "tell me about yourself",
      "introduce yourself",
      "what can you do",
      "help me",
    ],
    responses: [
      "I'm Motherly, your dedicated AI companion for pregnancy and newborn care! I can help you with: \n• Pregnancy stages and prenatal care\n• Nutrition and safe foods\n• Newborn care (feeding, bathing, sleep)\n• Breastfeeding tips\n• Baby development milestones\n• Postpartum health and emotional support\n\nWhat would you like to know?",
    ],
  },
  pregnancy: {
    keywords: [
      "pregnant",
      "pregnancy",
      "trimester",
      "morning sickness",
      "prenatal",
      "due date",
    ],
    responses: [
      "During pregnancy, it's important to maintain a balanced diet rich in folic acid, iron, and calcium. Would you like specific nutrition recommendations?",
      "Regular prenatal checkups are crucial. Your doctor will monitor both you and your baby's health throughout your pregnancy.",
      "Light exercise like walking, swimming, and prenatal yoga can be beneficial during pregnancy. Always consult your doctor first.",
    ],
  },
  nutrition: {
    keywords: [
      "eat",
      "food",
      "diet",
      "nutrition",
      "meal",
      "vitamin",
      "supplement",
    ],
    responses: [
      "A balanced diet with plenty of fruits, vegetables, whole grains, and lean proteins is essential. Make sure you're taking your prenatal vitamins!",
      "Stay hydrated with 8-10 glasses of water daily. Avoid raw meats, unpasteurized dairy, and limit caffeine intake.",
      "Small, frequent meals can help manage nausea and maintain steady energy levels throughout the day.",
    ],
  },
  babycare: {
    keywords: ["baby", "newborn", "care", "diaper", "bath", "umbilical"],
    responses: [
      "Newborns typically need 8-12 diaper changes per day. Always clean from front to back and use a barrier cream if needed.",
      "For bathing, 2-3 times per week is sufficient for newborns. Keep the room warm and have all supplies ready beforehand.",
      "The umbilical cord stump usually falls off in 1-2 weeks. Keep it clean and dry, and give sponge baths until it heals.",
    ],
  },
  breastfeeding: {
    keywords: ["breastfeed", "nursing", "latch", "milk", "breast", "feeding"],
    responses: [
      "A good latch is key to successful breastfeeding. Your baby's mouth should cover most of the areola, not just the nipple.",
      "Feed on demand, typically 8-12 times per day for newborns. Watch for hunger cues like rooting and hand-sucking.",
      "If you're experiencing pain, it may be a latch issue. Contact a lactation consultant for personalized help.",
    ],
  },
  sleep: {
    keywords: ["sleep", "nap", "bedtime", "tired", "rest", "insomnia"],
    responses: [
      "Newborns sleep 14-17 hours a day but in short 2-4 hour stretches. This is completely normal!",
      "Create a consistent bedtime routine: bath, feeding, quiet time. This helps signal it's time to sleep.",
      "Safe sleep practices: always place baby on their back, use a firm mattress, and keep the crib free of loose items.",
    ],
  },
  development: {
    keywords: ["milestone", "development", "grow", "crawl", "walk", "talk"],
    responses: [
      "Every baby develops at their own pace. Typical milestones include smiling (6-8 weeks), rolling over (4-6 months), and sitting up (6-8 months).",
      "Tummy time is important for building strength. Start with 3-5 minutes several times a day.",
      "Talk, read, and sing to your baby often. This supports language development and strengthens your bond.",
    ],
  },
  health: {
    keywords: ["sick", "fever", "doctor", "vaccine", "health", "symptom"],
    responses: [
      "For a fever over 100.4°F (38°C) in babies under 3 months, contact your doctor immediately.",
      "Follow the recommended vaccination schedule. Vaccines protect your baby from serious diseases.",
      "Trust your instincts! If something doesn't feel right, it's always okay to call your pediatrician.",
    ],
  },
  emotional: {
    keywords: [
      "anxious",
      "worried",
      "stress",
      "overwhelmed",
      "postpartum",
      "sad",
      "cry",
    ],
    responses: [
      "It's normal to feel overwhelmed. Remember, you're doing an amazing job! Don't hesitate to ask for help.",
      "Baby blues affect up to 80% of new mothers. If feelings persist beyond 2 weeks, please talk to your doctor about postpartum depression.",
      "Self-care isn't selfish - it's necessary. Take breaks when you can, even if it's just 10 minutes.",
    ],
  },
};

const defaultResponses = [
  "I'm Motherly, your pregnancy and newborn care companion! I can help with questions about pregnancy, nutrition, baby care, breastfeeding, sleep, development, and emotional support. What would you like to know?",
  "That's a great question! You can ask me about pregnancy stages, prenatal nutrition, newborn care, breastfeeding, baby milestones, or postpartum support. What's on your mind?",
  "I'm here to help with all things pregnancy and motherhood! Try asking about specific topics like 'What should I eat during pregnancy?' or 'How do I care for a newborn?'.",
];

const sessions = {};
const MODEL = "gemini-2.0-flash";
const CHATBOT_WEBHOOK_URL = process.env.CHATBOT_WEBHOOK_URL;
const CHATBOT_WEBHOOK_AUTH_TOKEN = process.env.CHATBOT_WEBHOOK_AUTH_TOKEN;
const CHATBOT_WEBHOOK_TIMEOUT_MS = Number(
  process.env.CHATBOT_WEBHOOK_TIMEOUT_MS || 20000,
);

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// Circuit breaker: stop calling Gemini if daily quota is exhausted
let geminiDisabledUntil = null;

function isQuotaExhausted(errMsg) {
  return (
    errMsg && (errMsg.includes("429") || errMsg.includes("RESOURCE_EXHAUSTED"))
  );
}

function isDailyQuotaExhausted(errMsg) {
  return errMsg && errMsg.includes("PerDay");
}

function getChatSession(sessionId) {
  if (!sessions[sessionId]) {
    sessions[sessionId] = ai.chats.create({
      model: MODEL,
      config: { systemInstruction: SYSTEM_PROMPT },
    });
  }
  return sessions[sessionId];
}

async function callWebhook(payload, incomingAuthHeader) {
  if (!CHATBOT_WEBHOOK_URL) {
    throw new Error("CHATBOT_WEBHOOK_URL is not configured on server");
  }

  const headers = {
    "Content-Type": "application/json",
  };

  if (CHATBOT_WEBHOOK_AUTH_TOKEN) {
    headers.Authorization = `Bearer ${CHATBOT_WEBHOOK_AUTH_TOKEN}`;
  } else if (incomingAuthHeader) {
    headers.Authorization = incomingAuthHeader;
  }

  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    CHATBOT_WEBHOOK_TIMEOUT_MS,
  );

  try {
    const response = await fetch(CHATBOT_WEBHOOK_URL, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const contentType = response.headers.get("content-type") || "";
    let responseBody;

    if (contentType.includes("application/json")) {
      responseBody = await response.json();
    } else {
      responseBody = await response.text();
    }

    if (!response.ok) {
      throw new Error(`Webhook request failed with ${response.status}`);
    }

    return responseBody;
  } finally {
    clearTimeout(timeout);
  }
}

router.post("/message", authMiddleware, async (req, res) => {
  const { message, sessionId } = req.body;
  if (!message) return res.status(400).json({ message: "No message provided" });

  try {
    const user = await User.findById(req.user.id).select("email profile");
    if (!user) return res.status(404).json({ message: "User not found" });

    const context = buildChatbotContext(user, sessionId);
    const webhookPayload = {
      message,
      context,
    };

    const webhookResponse = await callWebhook(
      webhookPayload,
      req.headers.authorization,
    );
    return res.json(webhookResponse);
  } catch (err) {
    console.warn(
      "Webhook proxy failed. Falling back to local chatbot engine.",
      err.message,
    );
  }

  const now = Date.now();
  const geminiAvailable =
    ai && (!geminiDisabledUntil || now > geminiDisabledUntil);

  if (geminiAvailable) {
    try {
      const chat = getChatSession(sessionId);
      const result = await chat.sendMessage({ message });
      return res.json({ response: result.text, source: "ai" });
    } catch (err) {
      const errMsg = err.message || "";
      if (isDailyQuotaExhausted(errMsg)) {
        // Disable Gemini for the rest of the day (24h)
        geminiDisabledUntil = now + 24 * 60 * 60 * 1000;
        console.warn(
          "Gemini daily quota exhausted. Falling back to knowledge base for 24h.",
        );
      } else if (isQuotaExhausted(errMsg)) {
        // Per-minute limit: disable for 1 minute
        geminiDisabledUntil = now + 60 * 1000;
        console.warn("Gemini rate limit hit. Pausing for 1 minute.");
      } else {
        console.error("Gemini API error:", errMsg);
      }
    }
  }

  // Fallback: keyword-based knowledge base
  const lower = message.toLowerCase();
  for (const [, data] of Object.entries(knowledgeBase)) {
    for (const keyword of data.keywords) {
      if (lower.includes(keyword)) {
        const response =
          data.responses[Math.floor(Math.random() * data.responses.length)];
        return res.json({ response, source: "kb" });
      }
    }
  }
  const response =
    defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  res.json({ response, source: "kb" });
});

router.post("/reset", (req, res) => {
  const { sessionId } = req.body;
  if (!sessionId) return res.status(400).json({ error: "Missing sessionId." });
  delete sessions[sessionId];
  res.json({ success: true });
});

module.exports = router;
