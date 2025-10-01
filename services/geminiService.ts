import { GoogleGenAI, Type } from "@google/genai";
import { TermExplanation } from '../types';

// FIX: Initialize the GoogleGenAI client according to guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// FIX: Implement the Gemini API call to replace the mock implementation.
export const explainTerm = async (term: string): Promise<TermExplanation> => {
  
  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      term: { type: Type.STRING, description: "The medical term that was analyzed." },
      breakdown: {
        type: Type.ARRAY,
        description: "An array of objects, each representing a component part of the term.",
        items: {
          type: Type.OBJECT,
          properties: {
            part: { type: Type.STRING, description: "The component part of the term (e.g., 'hyper-', 'cardi/o', '-itis')." },
            type: { type: Type.STRING, enum: ['Prefix', 'Root', 'Combining Form', 'Suffix'], description: "The type of the component part." },
            meaning: { type: Type.STRING, description: "The meaning of the component part." },
          },
          required: ['part', 'type', 'meaning']
        },
      },
      overallMeaning: { type: Type.STRING, description: "A concise definition of the overall medical term." },
    },
    required: ['term', 'breakdown', 'overallMeaning']
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze the medical term "${term}". Break it down into its component parts (prefix, root, combining form, suffix). Provide the meaning for each part and a concise overall meaning of the term.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonString = response.text.trim();
    if (!jsonString) {
        throw new Error("Received an empty response from the AI.");
    }
    
    return JSON.parse(jsonString) as TermExplanation;

  } catch (error) {
    console.error(`Error explaining term "${term}":`, error);
    if (error instanceof Error) {
        // Provide a more user-friendly error message.
        throw new Error(`The AI service could not explain "${term}". Please check the term or try again later.`);
    }
    throw new Error('An unknown error occurred while contacting the AI service.');
  }
};
