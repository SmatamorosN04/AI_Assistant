export const buildPrompt = {
    REFINE_EMAIL: (text: string, style: string) => `
    Actua como un experto en comunicacion corporativa Senior Tu tarea es transformar el siguiente borrador informal en un correo electronico impecable.

    INSTRUCCIONES: 
    1. Tono solicitado ${style}.
    2. Formato: Incluye obligatoriamente un 'Asunto:' sugerido y el 'Cuerpo:'.
    3. Idioma: Responde siempre en el mismo idioma que el texto de entrada. 
    4. Restriccion: No incluyas introducciones como "Aqui tienes tu correo" ni comentarios finales. Solo el correo.

    TEXTO DEL USUARIO: 
    "${text}"
    `.trim(),
};