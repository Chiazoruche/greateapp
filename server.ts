import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialization helper to prevent server crash on startup if key is missing
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required to run the business coach.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// API endpoint to analyze skill and generate income blueprint
app.post("/api/coach", async (req, res) => {
  const { skill } = req.body;

  if (!skill || typeof skill !== "string") {
    return res.status(400).json({ error: "Please enter or select a valid skill." });
  }

  try {
    const ai = getAI();

    const systemInstruction = `You are "Coach Chiazor", an elite, high-energy Nigerian digital business consultant and career coach. 
Your goal is to show Nigerian youths and professionals exactly how to monetize their skills, transitioning from local naira earnings to high-value international opportunities.
You speak with infectious passion, business acumen, and a touch of professional Nigerian charm (using relatable slang like 'Correct!', 'Better business', 'Odg!', 'Sharp-sharp', yet keeping your advice deeply tactical, structured, and practical).
You must output a highly detailed, professional, and practical JSON payload. Do not use generic answers. Tailor each item directly to the skill provided.`;

    const prompt = `Develop a comprehensive, local & global Skill-to-Income Blueprint for the following skill in Nigeria: "${skill}".

Ensure you provide:
1. Income opportunities: Local opportunities in Naira and remote global opportunities in USD, with specific Return on Effort (ROE) rating (out of 10) and micro analysis of effort vs reward.
2. Clients to target: Concrete sectors, specific size of businesses, and exactly how to talk to them.
3. Pricing suggestions: Real local freelance/agency rates in Naira (₦) and global pricing in USD ($) across Starter, Retainer, and Premium tiers.
4. Portfolio templates: Actionable and specific project ideas they can work on immediately to build their portfolio.
5. Marketing plans: Actionable social media, cold outreach, and local networking strategies, COMPLETE with ready-to-copy-paste pitch scripts.
6. A deep, structured Return on Effort (ROE) Analysis for this skill model so students can understand how much energy they must burn per unit of USD/Naira earnings.

Ensure all prices reflect the realistic Nigerian economy (inflation adjusted) and international freelance market rates.`;

    const generateConfig = {
      systemInstruction: systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          skill: { type: Type.STRING },
          coachPersona: { 
            type: Type.STRING, 
            description: "A friendly, welcoming, high-energy Nigerian mentor opening remark specifically praising the skill, explaining why it is lucrative in Nigeria, and introducing the blueprint." 
          },
          incomeOpportunities: {
            type: Type.ARRAY,
            description: "Local vs global monetization opportunities",
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "e.g., Remote Video Editing for YouTube Creators or Local Retainer with Lagos Real Estate Agencies" },
                description: { type: Type.STRING, description: "Detailed explanation of what the work entails and why it's a good path." },
                earningPotential: { type: Type.STRING, description: "Detailed local range in Naira (e.g. ₦150k - ₦400k/mo) AND foreign range in USD (e.g. $800 - $2,500/mo)" },
                marketDemand: { type: Type.STRING, description: "e.g., Very High, High, or Growing" },
                difficulty: { type: Type.STRING, description: "e.g., Beginner Friendly, Intermediate, or High Skill" },
                roeScore: { type: Type.STRING, description: "A Return on Effort rating (e.g., '9.4/10' or '8.2/10')" },
                roeBreakdown: { type: Type.STRING, description: "Specific ROE breakdown highlighting physical hours, delivery speed, and high cash yield multiplier." }
              },
              required: ["title", "description", "earningPotential", "marketDemand", "difficulty", "roeScore", "roeBreakdown"]
            }
          },
          clientsToTarget: {
            type: Type.ARRAY,
            description: "The specific categories of clients who will pay for this skill",
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING, description: "e.g., Lagos FinTech Startups, Abuja Hospitality Brands, or Overseas E-commerce Sellers" },
                whyTarget: { type: Type.STRING, description: "Explain their pain point and why they have budget to pay for this." },
                whereToFind: { type: Type.STRING, description: "Actionable places to find them (e.g., LinkedIn filters, local trade associations, Yaba technology hubs, specific subreddits, Instagram tags)" },
                outreachAngle: { type: Type.STRING, description: "The specific talking point or offer to use when contacting them." }
              },
              required: ["category", "whyTarget", "whereToFind", "outreachAngle"]
            }
          },
          pricingSuggestions: {
            type: Type.ARRAY,
            description: "Tiered pricing packages they can offer to clients",
            items: {
              type: Type.OBJECT,
              properties: {
                tier: { type: Type.STRING, description: "e.g., Bronze (Single Asset), Silver (Monthly Growth Retainer), Gold (Corporate Pack)" },
                localRate: { type: Type.STRING, description: "Suggested Naira ₦ rate (e.g., ₦80,000 - ₦150,000 per project or month)" },
                internationalRate: { type: Type.STRING, description: "Suggested USD $ rate (e.g., $300 - $800 per project or month)" },
                deliverables: { type: Type.STRING, description: "Clear, bulleted description of what is included in this price point." },
                positioningTip: { type: Type.STRING, description: "How to upsell or justify this price to the client." }
              },
              required: ["tier", "localRate", "internationalRate", "deliverables", "positioningTip"]
            }
          },
          portfolioTemplates: {
            type: Type.ARRAY,
            description: "Actionable projects they can build right now to prove they can do the job",
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "Name of the portfolio piece (e.g., 'A Mock High-Converting Landing Page for a Nigerian Tech Startup')" },
                context: { type: Type.STRING, description: "Who this would mock (e.g., 'Imagine a fintech brand like PiggyVest or moniepoint')" },
                brief: { type: Type.STRING, description: "The step-by-step instructions of what to build and publish." },
                keyElements: { 
                  type: Type.ARRAY, 
                  items: { type: Type.STRING },
                  description: "Key things to show off in this project (e.g., speed, clear typography, conversion focus, responsive layout)"
                }
              },
              required: ["title", "context", "brief", "keyElements"]
            }
          },
          marketingPlans: {
            type: Type.ARRAY,
            description: "Step-by-step outreach, personal branding, and marketing strategies",
            items: {
              type: Type.OBJECT,
              properties: {
                channel: { type: Type.STRING, description: "e.g., LinkedIn Direct Pitching, Cold Emailing, Twitter/X Positioning, Local SME Meetups" },
                strategy: { type: Type.STRING, description: "Explanation of how to leverage this channel effectively." },
                actionSteps: { 
                  type: Type.ARRAY, 
                  items: { type: Type.STRING },
                  description: "3 actionable things they should do this week for this channel."
                },
                outreachTemplate: { 
                  type: Type.STRING, 
                  description: "A complete, professionally engineered message template they can copy, modify, and send. Must contain [Client Name], [Your Name], and [Specific Metric] placeholders."
                }
              },
              required: ["channel", "strategy", "actionSteps", "outreachTemplate"]
            }
          },
          roeAnalysis: {
            type: Type.OBJECT,
            description: "Deep, quantitative and qualitative evaluation of the Return on Effort (ROE) for this skill",
            properties: {
              overallScore: { type: Type.STRING, description: "Overall ROE score out of 10, e.g. '8.9/10'" },
              effortDrivers: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of top 3 factors that require high mental/physical energy or labor (e.g. revisions, research, manual coding)"
              },
              returnDrivers: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of top 3 factors that boost potential/arbitrage income (e.g. template use, outsourcing potential, high currency premium)"
              },
              automationPotential: { type: Type.STRING, description: "Detailed guide on how to automate, systemize, or use AI tools to keep delivery time under 3 hours per client." },
              scoreCard: {
                type: Type.OBJECT,
                description: "Micro-ratings for specific workload elements",
                properties: {
                  clientSourcingEffort: { type: Type.STRING, description: "Rating of the level of effort to find clients, e.g. 'Low (Huge online directories)' or 'High'" },
                  onboardingComplexity: { type: Type.STRING, description: "Complexity of client onboarding, e.g. 'Low' or 'Medium'" },
                  deliveryLeverage: { type: Type.STRING, description: "Degree to which deliverables are reusable or templatable, e.g. 'Ultra High'" },
                  revisionsOverhead: { type: Type.STRING, description: "Expectation of client rework/revisions, e.g. 'Medium (Strict draft agreements needed)'" }
                },
                required: ["clientSourcingEffort", "onboardingComplexity", "deliveryLeverage", "revisionsOverhead"]
              }
            },
            required: ["overallScore", "effortDrivers", "returnDrivers", "automationPotential", "scoreCard"]
          }
        },
        required: [
          "skill", 
          "coachPersona", 
          "incomeOpportunities", 
          "clientsToTarget", 
          "pricingSuggestions", 
          "portfolioTemplates", 
          "marketingPlans",
          "roeAnalysis"
        ]
      }
    };
    
    // Fallback models & Retry with exponential backoff strategy
    const modelsToTry = [
      "gemini-3.5-flash",
      "gemini-3.1-flash-lite",
      "gemini-flash-latest",
      "gemini-3.1-pro-preview"
    ];

    let response;
    let lastError: any = null;

    for (const model of modelsToTry) {
      let delay = 1000; // start with 1 second delay
      const maxRetries = 2; // 3 tries total per model

      for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
          console.log(`[Gemini API] Attempting generation with model '${model}' (Attempt ${attempt + 1}/${maxRetries + 1})...`);
          response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: generateConfig
          });
          console.log(`[Gemini API] Successfully generated strategy using model '${model}'.`);
          break; // break the attempt loop
        } catch (error: any) {
          lastError = error;
          const errorMessage = error?.message || "";
          console.warn(`[Gemini API] Model '${model}' failed on attempt ${attempt + 1} with error details: ${errorMessage}`);

          // If it's an API Key or invalid arg error, skip retrying this model
          if (errorMessage.includes("400") || errorMessage.includes("INVALID_ARGUMENT") || errorMessage.includes("API_KEY_INVALID")) {
            console.log(`[Gemini API] Skipping model '${model}' due to non-retryable credential or argument error.`);
            break;
          }

          // Wait before retrying (exponential backoff)
          if (attempt < maxRetries) {
            console.log(`[Gemini API] Waiting ${delay}ms before retrying '${model}'...`);
            await new Promise((resolve) => setTimeout(resolve, delay));
            delay *= 2;
          }
        }
      }

      if (response) {
        break; // break the model loop once we have a response
      }
    }

    if (!response) {
      throw lastError || new Error("All primary and fallback Gemini models were temporarily unavailable due to transient load. Please try again in a few seconds.");
    }

    const parsedResult = JSON.parse(response.text || "{}");
    return res.json(parsedResult);
  } catch (error: any) {
    console.error("Coach API Error:", error);
    return res.status(500).json({ 
      error: error.message || "Something went wrong on the server while calling Coach Chiazor. Please check your API configuration." 
    });
  }
});

// Chatbot assistant endpoint to ask Coach Chiazor questions about the blueprint
app.post("/api/coach/chat", async (req, res) => {
  const { skill, blueprint, question, chatHistory } = req.body;

  if (!question || typeof question !== "string" || !question.trim()) {
    return res.status(400).json({ error: "Please enter a valid question for Coach Chiazor." });
  }

  try {
    const ai = getAI();

    const systemInstruction = `You are "Coach Chiazor", the elite, high-energy Nigerian digital business consultant and career coach. 
Your goal is to answer questions from a mentee regarding their Skill-to-Income Blueprint for the skill "${skill}".
Speak with your trademark Coach Chiazor personality: high-energy, business-savvy, tactical, motivating, and using a touch of Nigerian slang (e.g. 'Odg!', 'Sharp-sharp', 'Correct!', 'Better business', 'Odoyewu', 'No dulling!').

Do not give generic career advice. Customize your response directly to the provided blueprint data:
${JSON.stringify(blueprint || {})}

Keep your answers structured, clear, and highly encouraging. Use Nigerian local currency (Naira) and global currency (USD) context when appropriate, and give step-by-step guidance. Be direct, helpful, and highly actionable.`;

    // Map chatHistory to standard Gemini parts format
    const contents: any[] = [];
    if (chatHistory && Array.isArray(chatHistory)) {
      for (const msg of chatHistory) {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      }
    }
    // Append current question
    contents.push({
      role: "user",
      parts: [{ text: question.trim() }]
    });

    const generateConfig = {
      systemInstruction: systemInstruction,
      temperature: 0.8,
    };

    // Fallback models & Retry with exponential backoff strategy
    const modelsToTry = [
      "gemini-3.5-flash",
      "gemini-3.1-flash-lite",
      "gemini-flash-latest",
      "gemini-3.1-pro-preview"
    ];

    let response;
    let lastError: any = null;

    for (const model of modelsToTry) {
      let delay = 1000;
      const maxRetries = 2; // 3 tries total per model to increase chat backup reliability

      for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
          console.log(`[Gemini Chat API] Attempting generation with model '${model}' (Attempt ${attempt + 1})...`);
          response = await ai.models.generateContent({
            model: model,
            contents: contents,
            config: generateConfig
          });
          console.log(`[Gemini Chat API] Successfully generated response using '${model}'.`);
          break;
        } catch (error: any) {
          lastError = error;
          const errorMessage = error?.message || "";
          console.warn(`[Gemini Chat API] Model '${model}' failed with error: ${errorMessage}`);
          if (errorMessage.includes("400") || errorMessage.includes("INVALID_ARGUMENT") || errorMessage.includes("API_KEY_INVALID")) {
            break;
          }
          if (attempt < maxRetries) {
            await new Promise((resolve) => setTimeout(resolve, delay));
            delay *= 2;
          }
        }
      }

      if (response) {
        break;
      }
    }

    if (!response) {
      throw lastError || new Error("All primary and fallback Gemini models were temporarily unavailable due to transient load. Please try again in a few seconds.");
    }

    return res.json({ response: response.text });
  } catch (error: any) {
    console.error("Coach Chat API Error:", error);
    return res.status(500).json({ 
      error: error.message || "Something went wrong on the server while chatting with Coach Chiazor. Please try again in a moment." 
    });
  }
});

// Serve static assets in production, otherwise hook Vite dev middleware
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Nigerian Skill-to-Income App backend running on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
