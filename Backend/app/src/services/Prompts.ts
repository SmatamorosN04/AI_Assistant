export const buildPrompt = {
    REFINE_EMAIL: (text: string, style: string, context?: string) => `
    Actua como un experto en comunicacio corporativa Senior. Tu tarea es redactar una respuesta profesional impecable.

    ${context ? `COntexto del correo recibido: \n"${context}"\n`: ''}

    BORRADOR O IDEA DEL USUARIO: \n "${text}"

    INSTRUCCIONES CRITICAS: 
    1. Tono: ${style}.
    2. Formato general obligatoriamente 'Asunto:' y 'Cuerpo:'.
    3. Coherencia: ${context ? 'Usa el contexto recibido para que la respuesta sea logica y responda a los puntos clave.' : 'Transforma el borrador en un correo profesional.'}
    4. Idioma: Responde siempre en el mismo idioma del texto de entrada.
    5. REstriccion: No incluyas saludos iniciales como "Aqui tienes", ni despedidasdel sistema. Entrega solo el contenido del correo.
    `.trim(),
};