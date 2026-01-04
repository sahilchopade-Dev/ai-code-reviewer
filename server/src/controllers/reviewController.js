const { analyzeCode } = require("../services/aiService");

async function reviewCode(req, res, next) {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      return res.status(400).json({ error: "code and language are required" });
    }

    const result = await analyzeCode(code, language);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = { reviewCode };
