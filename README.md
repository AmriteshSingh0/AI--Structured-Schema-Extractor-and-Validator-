# 🤖 AI-Powered Structured Schema Extractor

**Transform messy, unorganized human text into clean, validated JSON in seconds.**

Built with reliability in mind, this API handles the "hallucination" problem of LLMs by using a strict validation pipeline and automated retry logic.

---

## 🎯 The Problem
Large Language Models (LLMs) are great at text but bad at following strict data rules. They often:
- Add extra conversational text.
- Return broken JSON.
- Hallucinate or miss required fields.

**This project solves that.**

## 🧠 The Architecture (How it works)
1. **User Input:** Messy text is sent to the `/extract` endpoint.
2. **Prompt Layer:** A strict, system-level prompt is built for the AI.
3. **LLM Engine:** OpenAI (GPT-4o-mini) processes the request.
4. **Validation (Zod):** The output is checked against a strict schema.
5. **Smart Retry:** If the JSON is invalid or missing fields, the system automatically retries with a stricter prompt (up to 3 attempts).
6. **Final Output:** Reliable, validated JSON.

## 🛠️ Tech Stack
- **Backend:** Node.js, Express
- **AI Model:** OpenAI (GPT-4o-mini)
- **Validation:** Zod
- **Environment:** Dotenv

## 🚀 Getting Started

### 1. Installation
```bash
npm install
