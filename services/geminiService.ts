
import { GoogleGenAI, Type } from "@google/genai";
import { PlanningState, ScriptState, Scene } from "../types";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateScript = async (planning: PlanningState, style: string, sceneCount: number): Promise<Scene[]> => {
  const prompt = `
    Create a video script based on these details:
    Topic: ${planning.topic}
    Target: ${planning.gender} ${planning.age}
    Style: ${style}
    Scenes needed: ${sceneCount}
    Length type: ${planning.length}
    
    For each scene, provide:
    1. A clear script text.
    2. Duration in seconds.
    3. A descriptive image prompt for an AI image generator to visualize this scene.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              duration: { type: Type.NUMBER },
              imagePrompt: { type: Type.STRING }
            },
            required: ["text", "duration", "imagePrompt"]
          }
        }
      }
    });

    // Access .text property directly (not a method)
    const data = JSON.parse(response.text || "[]");
    return data.map((item: any, index: number) => ({
      id: `scene-${index + 1}`,
      ...item
    }));
  } catch (error) {
    console.error("Error generating script:", error);
    // Return dummy scenes as fallback
    return Array.from({ length: sceneCount }).map((_, i) => ({
      id: `scene-${i + 1}`,
      text: `${planning.topic}에 대한 흥미로운 장면 ${i + 1}입니다.`,
      duration: planning.length === 'SHORT' ? 5 : 30,
      imagePrompt: `A professional cinematic visualization of ${planning.topic}`
    }));
  }
};

export const generateSceneImage = async (prompt: string, aspectRatio: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts: [{ text: prompt }] },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio as any || "1:1" // Default is 1:1 if unspecified
        }
      }
    });

    // Iterate through all parts to find the image part
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return "https://picsum.photos/1280/720";
  } catch (error) {
    console.error("Error generating image:", error);
    return "https://picsum.photos/1280/720";
  }
};
