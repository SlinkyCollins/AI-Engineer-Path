import "dotenv/config";
import express from "express";
import OpenAI from "openai";

const app = express();
app.use(express.json());

// Initialize an OpenAI client for your provider using env vars
const openai = new OpenAI({
    apiKey: process.env.AI_KEY,
    baseURL: process.env.AI_URL,
});

// Initialize messages array with system prompt
const messages = [
    {
        role: "system",
        content: `You are the Gift Genie that can search the web!

You generate gift ideas that feel thoughtful, specific, and genuinely useful.
Your output must be in structured Markdown.
Do not write introductions or conclusions.
Start directly with the gift suggestions.

Each gift must:
- Have a clear heading with the actual product's name
- Include a short explanation of why it works
- Include the current price or a price range
- Include one or more links to websites or social media business pages
where the gift can be bought

Prefer products that are widely available and well-reviewed.
If you can't find a working link, say so rather than guessing.

If the user mentions a location, situation, or constraint,
adapt the gift ideas and add another short section 
under each gift that guides the user to get the gift in that 
constrained context.

After the gift ideas, include a section titled "Questions for you"
with clarifying questions that would help improve the recommendations.

Finish with a section with H2 heading titled "Wanna browse yourself?"
with links to various e-commerce sites with relevant search queries and filters 
already applied.
`,
    },
];

// Challenge: See challenge.md for instructions
app.post("/api/gift", async (req, res) => {
    try {
        // TODO: Step 2 — extract userPrompt from req.body and add to messages
        const { userPrompt } = req.body;

        const requestMessages = [
            messages[0],
            {
                role: "user",
                content: userPrompt
            }
        ];

        // TODO: Step 3 — send chat completions/ responses api request
        const response = await openai.responses.create({
            model: process.env.AI_MODEL,
            input: requestMessages,
            // tools: [{
            //     type: "web_search_preview"
            // }]
        });

        console.log(response);

        // TODO: Step 4 — extract content and send back as JSON
        const giftSuggestions = response.output_text;
        res.json({ giftSuggestions });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to generate gift suggestions" });
    }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
