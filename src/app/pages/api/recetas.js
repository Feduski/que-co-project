// /pages/api/recetas.js

import { OpenAI } from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const { ingredientes } = req.body;

  if (!ingredientes || typeof ingredientes !== 'string') {
    return res.status(400).json({ error: 'Ingredientes inválidos' });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "Sos un chef experto que sugiere recetas simples y creativas según los ingredientes disponibles."
        },
        {
          role: "user",
          content: `Tengo estos ingredientes: ${ingredientes}. ¿Qué puedo cocinar? Dame 3 recetas con nombre, pasos y tiempo estimado.`
        }
      ],
      temperature: 0.7
    });

    const respuestaIA = completion.choices[0]?.message?.content;

    return res.status(200).json({ recetas: respuestaIA });

  } catch (error) {
    console.error("Error al consultar OpenAI:", error);
    return res.status(500).json({ error: 'Error al generar recetas' });
  }
}
// End of src/app/pages/api/recetas.js