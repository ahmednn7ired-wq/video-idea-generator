import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

app.get("/test", (req, res) => {
    res.send("Сервер + ChatGPT работают 👍");
});

app.post("/generate", async (req, res) => {
    try {
        const { platform, topic } = req.body;

        const response = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content: "Ты эксперт по созданию вирусных видео"
                },
                {
                    role: "user",
                    content: `Придумай идею видео для ${platform} на тему "${topic}".
Дай:
1. Заголовок
2. Хук
3. Формат`
                }
            ]
        });

        res.json({
            text: response.choices[0].message.content
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Ошибка запроса к ChatGPT" });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен: http://localhost:${PORT}`);
});

