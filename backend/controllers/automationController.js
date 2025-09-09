const geminiService = require("../services/geminiService");
const promptBuilder = require("../utils/promptBuilder");

exports.generateCode = async (req, res) => {
  try {
    const { description } = req.body;
    console.log("Description:", description);
    const prompt = promptBuilder.buildCodePrompt(description);
    console.log("Prompt:", prompt);
    const response = await geminiService.sendPrompt(prompt);
    console.log("Response:", response);
    res.json({ code: response });
  } catch (error) {
    res.status(500).json({ error: "Error generating code" });
  }
};

exports.generateQuery = async (req, res) => {
  try {
    const { description } = req.body;
    const prompt = promptBuilder.buildQueryPrompt(description);
    const response = await geminiService.sendPrompt(prompt);
    console.log("SQL Query Response:", response);
    res.json({ query: response });
  } catch (error) {
    res.status(500).json({ error: "Error generating query" });
  }
};

exports.generateApiSpec = async (req, res) => {
  try {
    const { description } = req.body;
    const prompt = promptBuilder.buildApiSpecPrompt(description);
    const response = await geminiService.sendPrompt(prompt);
    console.log("API Spec Response:", response);
    res.json({ apiSpec: response });
  } catch (error) {
    res.status(500).json({ error: "Error generating API spec" });
  }
};
