
import { GoogleGenAI, Type } from "@google/genai";
import { Difficulty, Question } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateTriviaQuestions = async (
  subjects: string[],
  difficulty: Difficulty,
  numQuestions: number
): Promise<Question[]> => {
  const prompt = `
    Generate ${numQuestions} trivia questions for a Nigerian student.
    The difficulty level should be ${difficulty}.
    The questions should cover the following subjects: ${subjects.join(', ')}.
    Each question must have exactly 4 plausible options, with only one correct answer.
    Ensure the options are distinct and challenging.
    Return the result in the specified JSON format.
  `;

  const triviaSchema = {
    type: Type.OBJECT,
    properties: {
      question: { type: Type.STRING, description: 'The trivia question.' },
      options: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: 'An array of exactly 4 possible answers.',
      },
      correctAnswer: {
        type: Type.STRING,
        description: 'The correct answer, which must be one of the provided options.',
      },
    },
    required: ['question', 'options', 'correctAnswer'],
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: triviaSchema,
        },
      },
    });
    
    const jsonString = response.text.trim();
    const questions = JSON.parse(jsonString);

    if (!Array.isArray(questions) || questions.length === 0) {
        throw new Error("API returned an empty or invalid question set.");
    }
    
    // Basic validation
    return questions.filter(q => q.question && Array.isArray(q.options) && q.options.length === 4 && q.correctAnswer);

  } catch (error) {
    console.error("Error generating trivia questions:", error);
    // In a real app, you might want to return a user-friendly error or a fallback set of questions.
    throw new Error("Failed to generate trivia questions. Please try again.");
  }
};
