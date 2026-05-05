export function normalizeText(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function getWords(text) {
  return normalizeText(text).split(" ").filter(Boolean);
}

export function compareTexts(original, spoken) {
  const originalWords = getWords(original);
  const spokenWords = getWords(spoken);

  if (spokenWords.length === 0) return { score: 0, wordResults: [], status: "empty" };

  let correct = 0;
  const wordResults = originalWords.map((word, index) => {
    const spokenWord = spokenWords[index];
    const isCorrect = spokenWord && spokenWord === word;
    if (isCorrect) correct++;
    return {
      word,
      spoken: spokenWord || null,
      correct: isCorrect,
    };
  });

  const score = Math.round((correct / originalWords.length) * 100);

  let status = "wrong";
  if (score >= 90) status = "excellent";
  else if (score >= 70) status = "good";
  else if (score >= 50) status = "fair";

  return { score, wordResults, status };
}

export function highlightWords(text, wordResults) {
  return wordResults;
}
