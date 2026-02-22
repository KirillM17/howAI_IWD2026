import express from "express";
import bodyParser from "body-parser";
import OpenAI from "openai";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config(); // читає .env

const app = express();
app.use(cors());
app.use(bodyParser.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // беремо ключ із .env
});

// Генерація уроку
app.post("/generateLesson", async (req, res) => {
  const { topic, level } = req.body;

  try {
    const prompt = `Згенеруй короткий інтерактивний урок для дітей з ДЦП.
Тема: ${topic}, рівень: ${level}.
Дай текст уроку, 3 варіанти відповіді та вкажи правильний.
Відповідь у форматі JSON: { "content": "...", "options": ["...", "...", "..."], "correct": "..." }`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const text = completion.choices[0].message.content;

    const lesson = JSON.parse(text); // парсимо JSON
    res.json(lesson);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Помилка генерації уроку" });
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));