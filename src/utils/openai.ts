import OpenAI from "openai";

import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});
console.log("OpenAI API Key:", process.env.OPENAI_API_KEY);

export const generateText = async (prompt: string): Promise<string> => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 100000,
    });
    return response.choices[0]?.message?.content?.trim() || "";
  } catch (error: any) {
    console.error(
      "Error generating text:",
      error.response?.data || error.message,
    );
    throw new Error("Failed to generate text");
  }
};
