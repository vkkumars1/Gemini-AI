export async function POST(request) {
  try {
    const { message } = await request.json()

    if (!message) {
      return Response.json({ error: "Message is required" }, { status: 400 })
    }

    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      return Response.json({ error: "API key not configured on server" }, { status: 500 })
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: message,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
        }),
      },
    )

    if (!response.ok) {
      const error = await response.json()
      const errorMessage = error.error?.message || "Unknown error"
      
      if (response.status === 429) {
        throw new Error("API quota exceeded. Please wait a moment and try again, or use a different API key with higher limits.")
      }
      
      throw new Error(`API Error: ${errorMessage}`)
    }

    const data = await response.json()
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text

    if (!text) {
      throw new Error("No response from AI")
    }

    return Response.json({ text })
  } catch (error) {
    console.error("Chat API error:", error)
    return Response.json({ error: error.message || "Failed to get response" }, { status: 500 })
  }
}
