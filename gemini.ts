import { GoogleGenAI, Type } from "npm:@google/genai";
import { PROMPT } from "./constants.ts";

const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export async function createTags(messageText: string) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: ` ${PROMPT} \n ${messageText}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        minItems: 1,
        maxItems: 3,
        items: { type: "string" },
      },
    },
  });

  //console.log(response.candidates[0].content?.parts);

  return response.text;
}
