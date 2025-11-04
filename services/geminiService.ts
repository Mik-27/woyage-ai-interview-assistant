
import { GoogleGenAI, Type } from "@google/genai";
import type { InterviewData, FollowUpQuestion } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      followup_question: {
        type: Type.STRING,
        description: "A concise and relevant follow-up question."
      },
      rationale: {
        type: Type.STRING,
        description: "A brief rationale explaining why this is a good question to ask."
      }
    },
    required: ["followup_question", "rationale"]
  }
};

export const generateFollowUps = async (data: InterviewData): Promise<FollowUpQuestion[]> => {
  const { question, answer, role, interviewType } = data;

  const prompt = `
    You are an expert interviewer hiring for top-tier tech companies. 
    Your task is to generate insightful follow-up questions based on a candidate's response.

    **Context:**
    - Role: ${role || 'Not specified'}
    - Interview Type: ${interviewType || 'General'}
    - Original Question: "${question}"
    - Candidate's Answer: "${answer}"

    **Instructions:**
    1. Analyze the candidate's answer for depth, clarity, and specific examples.
    2. Identify areas to probe deeper, such as understanding their thought process, exploring the impact of their actions, or assessing their self-awareness.
    3. Generate exactly 3 concise, relevant, and open-ended follow-up questions.
    4. For each question, provide a brief rationale explaining its purpose.
    5. Return the result in the specified JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: responseSchema,
            temperature: 0.7,
        }
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result as FollowUpQuestion[];

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate follow-up questions. Please check your API key and try again.");
  }
};
