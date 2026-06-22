import dotenv from "dotenv";
dotenv.config();

const provider = process.env.LLM_PROVIDER || "openai";

async function callOllama(prompt) {
    const url = `${process.env.OLLAMA_BASE_URL}/api/generate`;
    console.log("ollama called", url);
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                model: process.env.OLLAMA_MODEL,
                prompt: prompt,
                stream: false
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Ollama failed (${response.status}): ${errorText}`);
        }
        const data = await response.json();
        return data.response;

    } catch (error) {
        console.log("FULL ERROR:", error);          // ← shows everything
        console.log("ERROR CAUSE:", error.cause);   // ← shows the real reason
        throw error;
    }
}

async function callOpenAI(prompt) {
    const { default: OpenAI } = await import("openai");

    const client = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY
    });

    const result = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }]
    });

    return result.choices[0].message.content;
}

export async function generate(prompt) {
    if (provider === "ollama") {
        return await callOllama(prompt);
    }
    return await callOpenAI(prompt);
}
