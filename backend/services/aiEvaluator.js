const clampScore = (value) => {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(10, Math.round(value * 10) / 10));
};

const parseJsonFromResponse = (text) => {
  try {
    return JSON.parse(text);
  } catch (error) {
    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');

    if (firstBrace >= 0 && lastBrace > firstBrace) {
      const jsonSlice = text.slice(firstBrace, lastBrace + 1);
      return JSON.parse(jsonSlice);
    }

    throw error;
  }
};

const evaluateWithFallback = (question, answer) => {
  const promptText = `${question?.questionText || ''} ${question?.modelAnswer || ''}`.toLowerCase();
  const answerText = `${answer || ''}`.toLowerCase();

  const promptTokens = promptText.split(/\W+/).filter(Boolean);
  const answerTokens = answerText.split(/\W+/).filter(Boolean);

  const uniquePrompt = [...new Set(promptTokens)];
  const overlap = uniquePrompt.filter((token) => answerTokens.includes(token)).length;
  const overlapRatio = uniquePrompt.length > 0 ? overlap / uniquePrompt.length : 0;

  const lengthFactor = Math.min(1, answerTokens.length / 80);
  const conceptScore = clampScore(3 + overlapRatio * 6);
  const reasoningScore = clampScore(2.5 + lengthFactor * 5.5);
  const clarityScore = clampScore(3 + Math.min(1, answerText.length / 500) * 5);

  const missingConcepts = uniquePrompt
    .filter((token) => token.length > 4 && !answerTokens.includes(token))
    .slice(0, 5);

  return {
    conceptScore,
    reasoningScore,
    clarityScore,
    feedback: 'AI fallback evaluation used because no AI provider was configured. Add AI_API_KEY for full semantic scoring.',
    missingConcepts
  };
};

export const evaluateAnswer = async (question, answer) => {
  const apiKey = process.env.AI_API_KEY;
  const apiUrl = process.env.AI_API_URL || 'https://api.openai.com/v1/chat/completions';
  const model = process.env.AI_MODEL || 'gpt-4o-mini';

  const prompt = `Evaluate the student's answer.\n\nQuestion: ${question?.questionText || ''}\nAnswer: ${answer || ''}\n\nScore:\n- Concept understanding (0-10)\n- Logical reasoning (0-10)\n- Clarity (0-10)\n\nAlso provide:\n- Feedback\n- Missing concepts\n\nReturn ONLY valid JSON.`;

  if (!apiKey || typeof fetch !== 'function') {
    return evaluateWithFallback(question, answer);
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        messages: [
          {
            role: 'system',
            content: 'You are an educational evaluator. Return valid JSON only.'
          },
          {
            role: 'user',
            content: prompt
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`AI API error: ${response.status}`);
    }

    const payload = await response.json();
    const rawContent = payload?.choices?.[0]?.message?.content || '{}';
    const parsed = parseJsonFromResponse(rawContent);

    return {
      conceptScore: clampScore(Number(parsed.conceptScore)),
      reasoningScore: clampScore(Number(parsed.reasoningScore)),
      clarityScore: clampScore(Number(parsed.clarityScore)),
      feedback: typeof parsed.feedback === 'string' ? parsed.feedback : '',
      missingConcepts: Array.isArray(parsed.missingConcepts)
        ? parsed.missingConcepts.filter((item) => typeof item === 'string')
        : []
    };
  } catch (error) {
    const fallback = evaluateWithFallback(question, answer);
    return {
      ...fallback,
      feedback: `${fallback.feedback} Error: ${error.message}`
    };
  }
};
