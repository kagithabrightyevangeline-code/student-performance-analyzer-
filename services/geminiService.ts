import { GoogleGenAI, Type } from '@google/genai';
import { PerformanceRating } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const evaluationSchema = {
  type: Type.OBJECT,
  properties: {
    rating: {
      type: Type.STRING,
      enum: [PerformanceRating.Good, PerformanceRating.Medium, PerformanceRating.ShouldImprove],
      description: 'The performance rating for the student.'
    },
  },
  required: ['rating'],
};

export const evaluateStudentWork = async (requirement: string, studentWork: string): Promise<PerformanceRating> => {
  try {
    // FIX: Separated system instruction from the user prompt for clarity and correctness.
    const systemInstruction = `You are an expert code reviewer and teaching assistant. Your task is to evaluate a student's work based on a given requirement. You must categorize the performance into one of three levels: "Good", "Medium", or "Should Improve".

Respond with ONLY a JSON object containing a "rating" key. The value for "rating" must be exactly one of the following strings: "Good", "Medium", or "Should Improve". Do not provide any other explanation or text outside of the JSON object.`;

    const userPrompt = `Requirement:
---
${requirement}
---

Student's Work:
---
${studentWork}
---`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: evaluationSchema,
        temperature: 0.2,
      },
    });
    
    const resultText = response.text.trim();
    const resultJson = JSON.parse(resultText);

    if (resultJson.rating && Object.values(PerformanceRating).includes(resultJson.rating)) {
      return resultJson.rating as PerformanceRating;
    } else {
      console.error("Invalid rating received from API:", resultJson.rating);
      throw new Error("Invalid rating received from API.");
    }
  } catch (error) {
    console.error("Error evaluating student work:", error);
    // Fallback to error state if API fails
    return PerformanceRating.Error;
  }
};
