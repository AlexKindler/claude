// Prompt builders for study material generation
const Prompts = (() => {

  function buildContext(config) {
    const parts = [];
    if (config.className) parts.push(`Class: ${config.className}`);
    if (config.subject) parts.push(`Subject: ${config.subject}`);
    if (config.assessmentType) parts.push(`Assessment: ${config.assessmentType}`);
    if (config.canvasContext) parts.push(`\nCourse Content from Canvas:\n${config.canvasContext}`);
    if (config.selectedTopics && config.selectedTopics.length > 0) {
      parts.push(`\nSelected Topics:\n${config.selectedTopics.join('\n')}`);
    }
    if (config.topics) parts.push(`\nTopics/Notes provided by student:\n${config.topics}`);
    return parts.join('\n');
  }

  const SYSTEM_BASE = `You are an expert tutor and study material creator. You create high-quality, accurate study materials tailored to the student's course and upcoming assessment. Your materials should be pedagogically sound, covering key concepts at the appropriate depth.`;

  function flashcards(config) {
    const context = buildContext(config);
    const system = SYSTEM_BASE + `\n\nYou MUST respond with ONLY valid JSON — no markdown, no code fences, no extra text. Output a JSON array of flashcard objects.`;

    const user = `Create exactly ${config.count} flashcards for the following course and topics.

${context}

Each flashcard should test a key concept, definition, process, or relationship relevant to the assessment.

Respond with a JSON array in this exact format:
[
  {"front": "Question or term", "back": "Answer or definition"},
  ...
]

Rules:
- Front should be a clear question or key term
- Back should be a concise but complete answer
- Cover a broad range of the specified topics
- Progress from foundational to more advanced concepts
- Do not repeat the same concept in multiple cards`;

    return { system, user, maxTokens: 4096 };
  }

  function multipleChoice(config) {
    const context = buildContext(config);
    const system = SYSTEM_BASE + `\n\nYou MUST respond with ONLY valid JSON — no markdown, no code fences, no extra text. Output a JSON array of question objects.`;

    const user = `Create exactly ${config.count} multiple choice questions for the following course and topics.

${context}

Respond with a JSON array in this exact format:
[
  {
    "question": "The question text",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctIndex": 0,
    "explanation": "Brief explanation of why the correct answer is right"
  },
  ...
]

Rules:
- Each question must have exactly 4 options
- correctIndex is 0-based (0=A, 1=B, 2=C, 3=D)
- Include a mix of recall, comprehension, and application questions
- Wrong answers should be plausible but clearly incorrect
- Explanations should be educational and concise
- Cover a broad range of the specified topics`;

    return { system, user, maxTokens: 4096 };
  }

  function shortAnswer(config) {
    const context = buildContext(config);
    const system = SYSTEM_BASE + `\n\nYou MUST respond with ONLY valid JSON — no markdown, no code fences, no extra text. Output a JSON array of question objects.`;

    const user = `Create exactly ${config.count} short answer questions for the following course and topics.

${context}

Respond with a JSON array in this exact format:
[
  {
    "question": "The question text",
    "answer": "A model answer (2-4 sentences)"
  },
  ...
]

Rules:
- Questions should require understanding, not just memorization
- Include "explain", "describe", "compare", "analyze" type questions
- Answers should be thorough but concise model answers
- Cover a broad range of the specified topics
- Progress from simpler to more complex questions`;

    return { system, user, maxTokens: 4096 };
  }

  function studyGuide(config) {
    const context = buildContext(config);
    const system = SYSTEM_BASE + `\n\nYou MUST respond with ONLY valid JSON — no markdown, no code fences, no extra text. Output a JSON object.`;

    const user = `Create a comprehensive study guide for the following course and topics.

${context}

Respond with a JSON object in this exact format:
{
  "title": "Study Guide: [Topic/Course Name]",
  "sections": [
    {
      "heading": "Section Title",
      "summary": "A clear, concise summary of this section (2-4 sentences)",
      "keyTerms": [
        {"term": "Term Name", "definition": "Clear definition"},
        ...
      ]
    },
    ...
  ]
}

Rules:
- Create 4-8 logical sections covering all specified topics
- Each section should have 3-6 key terms
- Summaries should be clear and educational
- Definitions should be precise and complete
- Organize from foundational concepts to more advanced topics
- Focus on material most likely to appear on a ${config.assessmentType || 'test'}`;

    return { system, user, maxTokens: 6000 };
  }

  return { flashcards, multipleChoice, shortAnswer, studyGuide };
})();
