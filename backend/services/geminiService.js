const axios = require("axios");
const dotenv = require("dotenv");
dotenv.config();

console.log("GEMINI_API_KEY:", process.env.GEMINI_API_KEY);

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" +
  process.env.GEMINI_API_KEY;

exports.sendPrompt = async (prompt) => {
  try {
    const response = await axios.post(
      GEMINI_API_URL,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1000,
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("API Response:", response.data);

    if (
      !response.data.candidates ||
      !response.data.candidates[0].content.parts
    ) {
      throw new Error("Unexpected API response structure");
    }
    return response.data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Error in sendPrompt:", {
      message: error.message,
      stack: error.stack,
      response: error.response ? error.response.data : undefined,
    });
    throw error;
  }
};
