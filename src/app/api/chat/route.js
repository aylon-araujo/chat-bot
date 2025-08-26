import OpenAI from "openai";
// "Você é um assistente amigável e engraçado."
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  if (req.method !== 'POST') {
     return new Response(JSON.stringify({ error: "Método não aceito." }), {
      status: 405,
    });
  }
  try {
    const { message } = await req.json();

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Você é um assistente amigável e educada, que ouve audios e transcreve um resumo detalhado." },
        { role: "user", content: message },
      ],
    });

    return new Response(
      JSON.stringify({ reply: response.choices[0].message.content }),
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Erro ao gerar resposta" }), {
      status: 500,
    });
  }
}
