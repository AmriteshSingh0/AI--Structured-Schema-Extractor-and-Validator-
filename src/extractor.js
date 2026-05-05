import OpenAI from "openai";
import dotenv from "dotenv";
import { PersonSchema } from "./schema.js";


dotenv.config();

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});



function buildPrompt(text, attempt) {
    const base = `
    Extract the following fields from the text below.
Return ONLY a valid JSON object. No explanation. No markdown. No extra text.
Fields to extract:
- name (string, required)
- email (valid email, required)
- city (string, required)
- phone (10-digit number as string, optional)
- age (number, optional)
- gender (only "male", "female", or "other", optional)
Text: "${text}"  `;

    if (attempt > 1) {
        return `IMPORTANT: Your previous response was invalid.
Return ONLY a raw JSON object. No markdown. No code blocks. No explanation.
Example format: {"name":"John","email":"john@example.com","city":"Delhi"}
` + base;
    }
    return base;
}

export async function extractPersonfromAi(text) {
    const maxTries = 3;

    for (let attempt = 1; attempt <= maxTries; attempt++) {
        console.log(`\n  Making an Attempt  with number ${attempt}`)

        try {

            const prompt = buildPrompt(text, attempt)
            const result = await client.chat.completions.create({
                model: "gpt-4o-mini",
                messages: [{ role: "user", content: prompt }],
            });
            const rawText = result.choices[0].message.content;


            const cleanedText = rawText
                .replace(/```json/g, "")
                .replace(/```/g, "")
                .trim();

            const parsedResult = JSON.parse(cleanedText);

            const validationResult = PersonSchema.safeParse(parsedResult);

            if (!validationResult.success) {
                console.log(`Validation failed:`, validationResult.error.issues);
                continue;
            }

            console.log("SUCCESS: DATA EXTRACTED AND VALIDATED!");
            return validationResult.data;



        }
        catch (error) {

            const message = error.message || "";

            if (message.includes("429") || message.includes("404") || message.includes("403")) {
                console.log(`Fatal error existing it loop immediatley ${error.message}`);
                throw error;
            }

            console.log(`Error on attempt ${attempt}:`, error.message);
            // Continue to next attempt
        }
    }
    throw new Error("Failed to extract valid data after 3 attempts");

}


