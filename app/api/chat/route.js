import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// const MOCK_MODE = process.env.MOCK_MODE === "true";

export async function POST(request) {
  try {
    const { message } = await request.json();

    // // ✅ MOCK MODE for offline / quota-free testing
    // if (MOCK_MODE) {
    //   console.log("MOCK_MODE is ON — returning mock response.");
    //   return new Response(
    //     JSON.stringify({
    //       response: `💡 Mock response: You said "${message}". This is placeholder text for testing purposes.`,
    //     }),
    //     { status: 200, headers: { "Content-Type": "application/json" } }
    //   );
    // }

    // ✅ REAL Gemini API call
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const result = await model.generateContent(message);
    const text = result.response.text();

    return new Response(
      JSON.stringify({ response: text }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Gemini API Error:", error);

    return new Response(
      JSON.stringify({
        error: "An error occurred while processing your request.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
