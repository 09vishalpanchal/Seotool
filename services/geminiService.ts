import { GoogleGenAI, Type } from "@google/genai";
import { KeywordData, SeoAuditResult, DetectionResult, ContentIdeasData } from "../types";

// Helper to get client instance
const getClient = () => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please set process.env.API_KEY.");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// 1. AI Content Detector
export const detectAIContent = async (text: string): Promise<DetectionResult> => {
  const ai = getClient();
  const prompt = `Analyze the following text and determine the probability it was written by an AI vs a Human.
  
  Text: "${text.substring(0, 3000)}"`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          aiScore: { type: Type.NUMBER, description: "Probability percentage (0-100) that text is AI generated" },
          humanScore: { type: Type.NUMBER, description: "Probability percentage (0-100) that text is Human written" },
          verdict: { type: Type.STRING, description: "Short verdict: 'Likely AI', 'Likely Human', or 'Mixed'" },
          analysis: { type: Type.STRING, description: "Brief explanation of why (2 sentences)" }
        },
        required: ["aiScore", "humanScore", "verdict", "analysis"]
      }
    }
  });

  const jsonStr = response.text || "{}";
  try {
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Failed to parse JSON", e);
    throw new Error("Failed to analyze content.");
  }
};

// 2. AI Humanizer
export const humanizeContent = async (text: string): Promise<string> => {
  const ai = getClient();
  const prompt = `Rewrite the following text to make it sound more natural, human-like, and engaging.
  Vary sentence structure, use idiomatic expressions where appropriate, and remove robotic phrasing.
  Maintain the original meaning.
  
  Text: "${text.substring(0, 3000)}"`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      // Plain text response
    }
  });

  return response.text || "Could not regenerate text.";
};

// 3. Keyword Research
export const generateKeywords = async (topic: string): Promise<KeywordData[]> => {
  const ai = getClient();
  const prompt = `Generate a list of 30 related SEO keywords for the topic: "${topic}".
  For each keyword, estimate the monthly search volume, SEO difficulty (0-100), CPC (in USD), and search intent.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            keyword: { type: Type.STRING },
            volume: { type: Type.NUMBER },
            difficulty: { type: Type.NUMBER },
            cpc: { type: Type.NUMBER },
            intent: { type: Type.STRING, enum: ["Informational", "Transactional", "Commercial", "Navigational"] }
          },
          required: ["keyword", "volume", "difficulty", "cpc", "intent"]
        }
      }
    }
  });

  const jsonStr = response.text || "[]";
  try {
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Failed to parse keyword data", e);
    return [];
  }
};

// 4. On-Page SEO Audit
export const auditContent = async (content: string): Promise<SeoAuditResult> => {
  const ai = getClient();
  const prompt = `Perform an On-Page SEO audit on the following content (which may be raw text or HTML).
  Analyze title (if present), headings, keyword usage, and readability.
  
  Content: "${content.substring(0, 5000)}"`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER, description: "Overall SEO Score 0-100" },
          titleCheck: { type: Type.STRING, description: "Analysis of the title tag or lack thereof" },
          metaDescCheck: { type: Type.STRING, description: "Analysis of meta description" },
          headingStructure: { type: Type.STRING, description: "Analysis of H1, H2, H3 hierarchy" },
          keywordDensity: { type: Type.STRING, description: "Comments on keyword usage" },
          improvements: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of actionable fixes" },
          goodPoints: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of things done well" }
        },
        required: ["score", "titleCheck", "metaDescCheck", "headingStructure", "keywordDensity", "improvements", "goodPoints"]
      }
    }
  });

  const jsonStr = response.text || "{}";
  try {
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Failed to parse audit results", e);
    throw new Error("Audit failed.");
  }
};

// 5. Content Ideas Generator
export const generateContentIdeas = async (topic: string): Promise<ContentIdeasData> => {
  const ai = getClient();
  const prompt = `Generate creative content ideas for the topic: "${topic}".
  Return a JSON object with 3 lists (5-7 items each):
  1. 'blogTitles': Catchy, SEO-optimized headlines.
  2. 'userQuestions': Questions people commonly ask about this topic (People Also Ask).
  3. 'contentAngles': Unique perspectives, sub-niches, or angles to differentiate content.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          blogTitles: { type: Type.ARRAY, items: { type: Type.STRING } },
          userQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          contentAngles: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["blogTitles", "userQuestions", "contentAngles"]
      }
    }
  });

  const jsonStr = response.text || "{}";
  try {
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Failed to parse content ideas", e);
    throw new Error("Failed to generate ideas.");
  }
};