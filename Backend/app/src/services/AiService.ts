import { buildPrompt } from "./Prompts";

export class AiService {
    private readonly apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    private readonly baseUrl = process.env.BASE_URL;
    private readonly model = "gemini-3.1-flash-lite-preview";

    async refineEmail(rawText: string, style: string, receivedEmail?: string) {
        try {
            const url = `${this.baseUrl}/${this.model}:generateContent?key=${this.apiKey}`;

            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                { 
                                    text: buildPrompt.REFINE_EMAIL(rawText, style, receivedEmail) 
                                },
                            ],
                        },
                    ],
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 1024,
                        topP: 0.95,
                    },
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                console.error("Error de la API de Google:", errorData);
                throw new Error(`La nube respondió con error: ${response.status}`);
            }

            const data = await response.json() as any;
            const refinedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

            if (!refinedText) {
                throw new Error("La API no devolvió un resultado válido");
            }

            return refinedText.trim();

        } catch (error) {
            console.error("Error en AiService:", error);
            throw error;
        }
    }
}