
import { GoogleGenAI, Type } from "@google/genai";

// Polyfill for process.env in browser environments if not provided by the platform
if (typeof (window as any).process === 'undefined') {
  (window as any).process = { env: {} };
} else if (typeof (window as any).process.env === 'undefined') {
  (window as any).process.env = {};
}

let cachedApiKey: string | null = null;

export const getApiKey = async () => {
  if (cachedApiKey) return cachedApiKey;

  const win = window as any;
  // Use window.process.env to avoid Vite build-time replacement
  const envKey = win.process?.env?.GEMINI_API_KEY || 
                 win.process?.env?.API_KEY ||
                 win.process?.env?.GOOGLE_API_KEY ||
                 import.meta.env.VITE_GEMINI_API_KEY;

  if (envKey && envKey !== 'undefined' && envKey !== 'null') {
    console.log("Gemini API Key found in environment variables");
    cachedApiKey = envKey;
    return envKey;
  }

  // Check if platform key is already selected
  if (win.aistudio?.hasSelectedApiKey) {
    const selected = await win.aistudio.hasSelectedApiKey();
    if (selected) {
      console.log("Gemini API Key selected via platform dialog");
      // The platform will inject the key into process.env.API_KEY automatically
      // But we might need to wait for a refresh or just return a placeholder 
      // if we know it's there. Actually, the platform injects it into the 
      // server environment, so we should fetch from server again.
    }
  }

  // Try to fetch from server-side config endpoint
  try {
    const cacheBuster = `?cb=${Date.now()}`;
    console.log(`Attempting to fetch Gemini API config from server at /api/config${cacheBuster}...`);
    const response = await fetch(`/api/config${cacheBuster}`);
    if (response.ok) {
      const data = await response.json();
      console.log("Server config response:", data.status);
      if (data.apiKey) {
        console.log("Gemini API Key successfully retrieved from server config");
        cachedApiKey = data.apiKey;
        return data.apiKey;
      } else {
        console.warn("Server config returned successfully but apiKey is null/empty");
      }
    } else {
      console.warn(`Server config endpoint returned error status: ${response.status} ${response.statusText}`);
    }
  } catch (e) {
    console.error("CRITICAL: Failed to fetch runtime config from server:", e);
    // If we get a TypeError: Failed to fetch, it might be a network issue or service worker
    if (e instanceof TypeError && e.message.includes('fetch')) {
      console.error("This looks like a network error or service worker interference. Check your browser console for 'Failed to load resource' or 'Service Worker' errors. If you see a service worker error, try clearing your browser cache or opening in a private window.");
    }
  }

  console.error("Gemini API Key not found after checking env and server. If this is a PUBLISHED app, you MUST add 'GEMINI_API_KEY' to the Environment Variables in the AI Studio Settings menu and RE-PUBLISH.");
  return null;
};

export interface StoryInputs {
  name: string;
  craft: string;
  location: string;
  experience: string;
  specialty: string;
  inspiration: string;
}

export const generateStory = async (inputs: StoryInputs) => {
  const apiKey = await getApiKey();
  if (!apiKey) throw new Error("Gemini API Key is missing. If this is a published app, please add GEMINI_API_KEY to the Environment Variables in the AI Studio Settings.");
  const ai = new GoogleGenAI({ apiKey: apiKey! });
  try {
    const prompt = `
      Write a beautiful, poetic, and professional one-paragraph story about an Indian artisan.
      Artisan Name: ${inputs.name}
      Craft: ${inputs.craft}
      Location: ${inputs.location}
      Experience: ${inputs.experience}
      Specialty/Style: ${inputs.specialty}
      Inspiration: ${inputs.inspiration}
      
      The story should be around 100-150 words. Focus on the heritage, the tactile nature of their work, 
      and how their craft connects the past with the future. Use evocative, high-end marketplace language.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    
    return response.text || "No story generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to generate story. Please try again later.";
  }
};

export const describeImage = async (base64Image: string, mimeType: string) => {
  const apiKey = await getApiKey();
  if (!apiKey) throw new Error("Gemini API Key is missing. If this is a published app, please add GEMINI_API_KEY to the Environment Variables in the AI Studio Settings.");
  const ai = new GoogleGenAI({ apiKey: apiKey! });
  try {
    const prompt = `
      Analyze this image of an Indian handcrafted item. 
      Generate a compelling, high-end product description (2-3 sentences) that highlights its cultural significance and craftsmanship. 
      Also, provide a list of 5 relevant tags/keywords for a marketplace listing.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          inlineData: {
            data: base64Image,
            mimeType: mimeType,
          },
        },
        { text: prompt },
      ],
    });

    return response.text || "Could not analyze image.";
  } catch (error) {
    console.error("Gemini Image Error:", error);
    return "Failed to analyze image. Please try again later.";
  }
};

export const generateVideo = async (prompt: string, aspectRatio: '16:9' | '9:16' = '16:9') => {
  const apiKey = await getApiKey();
  
  if (!apiKey || apiKey === 'undefined' || apiKey === 'null') {
    console.error("Gemini API Key is missing or invalid");
    if ((window as any).aistudio) {
      throw new Error("API Key is missing. Please select your API key using the 'Select API Key' button.");
    } else {
      throw new Error("GEMINI_API_KEY is missing in the server environment. Please add it to the Environment Variables in the AI Studio Settings menu and re-publish your app.");
    }
  }

  const ai = new GoogleGenAI({ apiKey });
  try {
    console.log("Starting video generation with prompt:", prompt);
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: aspectRatio
      }
    });

    console.log("Video generation operation started:", operation.name);

    while (!operation.done) {
      console.log("Polling for video generation status...");
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    if (operation.error) {
      console.error("Video generation operation error:", operation.error);
      throw new Error(`Video generation failed: ${operation.error.message}`);
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) {
      console.error("No download link in operation response:", operation.response);
      throw new Error("Failed to generate video URL: No video URI returned.");
    }

    console.log("Downloading video from:", downloadLink);
    const response = await fetch(downloadLink, {
      method: 'GET',
      headers: {
        'x-goog-api-key': apiKey,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Video download failed:", response.status, response.statusText, errorText);
      throw new Error(`Failed to download video content: ${response.status} ${response.statusText}`);
    }
    
    const blob = await response.blob();
    console.log("Video download complete, blob size:", blob.size);
    return URL.createObjectURL(blob);
  } catch (error: any) {
    console.error("Detailed Video Generation Error:", error);
    if (error?.message?.includes("Requested entity was not found")) {
      throw new Error("Requested entity was not found. This often means the API key is invalid or doesn't have access to Veo.");
    }
    throw error;
  }
};

export interface GovScheme {
  name: string;
  ministry: string;
  beneficiaries: string;
  benefits: string;
  eligibility: string;
  mode: string;
  website: string;
}

export const getGovSchemes = async (): Promise<GovScheme[]> => {
  const apiKey = await getApiKey();
  if (!apiKey) throw new Error("Gemini API Key is missing. Please ensure it is set in the environment.");
  const ai = new GoogleGenAI({ apiKey: apiKey! });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a government policy researcher. 
      Create a list of Indian government schemes relevant to artisans and handicraft workers. 
      Keep the language simple and suitable for first-time users.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            schemes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Scheme Name" },
                  ministry: { type: Type.STRING, description: "Ministry / Department" },
                  beneficiaries: { type: Type.STRING, description: "Target Beneficiaries" },
                  benefits: { type: Type.STRING, description: "Benefits (amount / subsidy / support)" },
                  eligibility: { type: Type.STRING, description: "Eligibility Criteria" },
                  mode: { type: Type.STRING, description: "Application Mode (online/offline)" },
                  website: { type: Type.STRING, description: "Official Website" },
                },
                required: ["name", "ministry", "beneficiaries", "benefits", "eligibility", "mode"],
              },
            },
          },
          required: ["schemes"],
        },
      },
    });

    const data = JSON.parse(response.text || '{"schemes":[]}');
    return data.schemes;
  } catch (error) {
    console.error("Gov Schemes Error:", error);
    return [];
  }
};

export const simplifySchemeText = async (scheme: GovScheme) => {
  const apiKey = await getApiKey();
  if (!apiKey) throw new Error("Gemini API Key is missing. Please ensure it is set in the environment.");
  const ai = new GoogleGenAI({ apiKey: apiKey! });
  try {
    const prompt = `
      You are explaining government schemes to rural artisans with limited formal education.
      Rewrite the following scheme details in very simple language.
      Use short sentences. Avoid technical words.
      Explain:
      1. What is this scheme?
      2. Who can apply?
      3. What benefit will the artisan get?
      4. How to apply?
      
      Scheme: ${JSON.stringify(scheme)}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    
    return response.text || "Could not simplify text.";
  } catch (error) {
    console.error("Simplification Error:", error);
    return "Failed to simplify content.";
  }
};

export const generateApplicationGuide = async (scheme: GovScheme) => {
  const apiKey = await getApiKey();
  if (!apiKey) throw new Error("Gemini API Key is missing. Please ensure it is set in the environment.");
  const ai = new GoogleGenAI({ apiKey: apiKey! });
  try {
    const prompt = `
      Act as a government application assistant.
      Create a step-by-step guide for applying to the following Indian artisan scheme: "${scheme.name}".
      Include:
      - Documents required
      - Where to apply (Online portal or Offline office)
      - How long approval typically takes
      - Common mistakes to avoid
      
      Use bullet points. Keep it beginner-friendly and encouraging for artisans.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    
    return response.text || "Could not generate guide.";
  } catch (error) {
    console.error("Guide Error:", error);
    return "Failed to generate application guide.";
  }
};

export interface ChecklistItem {
  document: string;
  reason: string;
  mandatory: boolean;
}

export const getDocumentChecklist = async (): Promise<ChecklistItem[]> => {
  const apiKey = await getApiKey();
  if (!apiKey) throw new Error("Gemini API Key is missing. Please ensure it is set in the environment.");
  const ai = new GoogleGenAI({ apiKey: apiKey! });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are building a document checklist feature for Indian artisans applying for government schemes.
      Generate a checklist of documents commonly required. Include 7 items.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  document: { type: Type.STRING, description: "Document name" },
                  reason: { type: Type.STRING, description: "Why it is needed" },
                  mandatory: { type: Type.BOOLEAN, description: "Is it mandatory?" },
                },
                required: ["document", "reason", "mandatory"],
              },
            },
          },
          required: ["items"],
        },
      },
    });

    const data = JSON.parse(response.text || '{"items":[]}');
    return data.items;
  } catch (error) {
    console.error("Checklist Error:", error);
    return [];
  }
};

export const generateArtifactEntry = async (artifactName: string, category: string) => {
  const apiKey = await getApiKey();
  if (!apiKey) throw new Error("Gemini API Key is missing. Please ensure it is set in the environment.");
  const ai = new GoogleGenAI({ apiKey: apiKey! });
  try {
    const prompt = `
      You are a museum curator specializing in Indian handicrafts.
      Generate a digital museum artifact entry for: "${artifactName}" in category "${category}".
      Include:
      - Artifact Name
      - Craft Type
      - Region / State
      - Time Period
      - Materials Used
      - Cultural Significance
      - One interesting fact
      
      Keep the tone educational but engaging. Use structured JSON for the output.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            craftType: { type: Type.STRING },
            region: { type: Type.STRING },
            period: { type: Type.STRING },
            materials: { type: Type.STRING },
            significance: { type: Type.STRING },
            fact: { type: Type.STRING },
          },
          required: ["name", "craftType", "region", "period", "materials", "significance", "fact"],
        },
      },
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Artifact Gen Error:", error);
    return null;
  }
};
