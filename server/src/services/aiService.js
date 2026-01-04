const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function analyzeCode(code, language) {
  const prompt = `
You are an AI code reviewer. Review the following ${language} code.
Return:
- Overall status (correct/incorrect)
- Main issues
- Suggested improved code
- Scores from 1-10 for readability, performance, best practices, maintainability, security.

Code:
${code}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      { role: "system", content: "You are a strict, helpful code reviewer." },
      { role: "user", content: prompt },
    ],
  });

  const reviewText = response.choices.message.content;

  return {
    status: "reviewed",
    review_summary: reviewText,
    suggestions: [reviewText],
  };
}

module.exports = { analyzeCode };
