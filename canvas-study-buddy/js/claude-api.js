// Anthropic Claude API Integration
const ClaudeAPI = (() => {
  let apiKey = '';
  const API_URL = 'https://api.anthropic.com/v1/messages';
  const MODEL = 'claude-sonnet-4-20250514';

  function configure(key) {
    apiKey = key;
  }

  async function testConnection() {
    const resp = await fetch(API_URL, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 32,
        messages: [{ role: 'user', content: 'Respond with just the word "connected".' }]
      })
    });

    if (!resp.ok) {
      const errBody = await resp.text().catch(() => '');
      throw new Error(`Claude API error ${resp.status}: ${errBody || resp.statusText}`);
    }

    const data = await resp.json();
    return data.content && data.content.length > 0;
  }

  async function sendMessage(systemPrompt, userMessage, maxTokens = 4096) {
    const resp = await fetch(API_URL, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        model: MODEL,
        max_tokens: maxTokens,
        system: systemPrompt,
        messages: [{ role: 'user', content: userMessage }]
      })
    });

    if (!resp.ok) {
      const errBody = await resp.text().catch(() => '');
      if (resp.status === 429) {
        throw new Error('Rate limited — please wait a moment and try again.');
      }
      if (resp.status === 401) {
        throw new Error('Invalid API key. Please check your Claude API key.');
      }
      throw new Error(`Claude API error ${resp.status}: ${errBody || resp.statusText}`);
    }

    const data = await resp.json();
    if (!data.content || data.content.length === 0) {
      throw new Error('Empty response from Claude API');
    }

    return data.content[0].text;
  }

  // Send message and parse response as JSON
  async function sendJsonMessage(systemPrompt, userMessage, maxTokens = 4096) {
    const text = await sendMessage(systemPrompt, userMessage, maxTokens);

    // Try to extract JSON from the response
    // Claude sometimes wraps JSON in markdown code blocks
    let jsonStr = text;

    // Remove markdown code fences if present
    const codeBlockMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (codeBlockMatch) {
      jsonStr = codeBlockMatch[1].trim();
    }

    try {
      return JSON.parse(jsonStr);
    } catch (e) {
      // Try to find JSON array or object in the response
      const jsonMatch = jsonStr.match(/(\[[\s\S]*\]|\{[\s\S]*\})/);
      if (jsonMatch) {
        try {
          return JSON.parse(jsonMatch[1]);
        } catch (e2) {
          throw new Error('Failed to parse Claude response as JSON. Raw response: ' + text.substring(0, 500));
        }
      }
      throw new Error('No JSON found in Claude response. Raw response: ' + text.substring(0, 500));
    }
  }

  function getHeaders() {
    return {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
      'anthropic-dangerous-direct-browser-access': 'true'
    };
  }

  function isConfigured() {
    return apiKey.length > 0;
  }

  return {
    configure,
    testConnection,
    sendMessage,
    sendJsonMessage,
    isConfigured
  };
})();
