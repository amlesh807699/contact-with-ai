const OpenAI = require("openai");
const client = new OpenAI({ apiKey:process.env.OPENAI_API_KEY});

async function parseSearchQuery(query) {
  const prompt = `
    You are a contact search assistant.
    The user will give a natural language search query for their contact list.
    Convert it into a JSON object with possible keys:
    - name (string, optional)
    - emails (array of strings, optional)
    - phones (array of strings, optional)
    - notes (array of keywords, optional)
    - tags (array of strings, optional)
    - location (string, optional)

    Only return JSON. Example:
    Input: "Find IT managers in Delhi"
    Output: { "tags": ["IT Manager"], "location": "Delhi" }

    Input: "${query}"
    Output:
  `;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0
  });

  try {
    return JSON.parse(response.choices[0].message.content);
  } catch (err) {
    return {};
  }
}

module.exports = { parseSearchQuery };
