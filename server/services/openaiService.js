const OpenAI = require("openai");
require('dotenv').config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const summarizeDoc = async (text) => {
    console.log('Using model: gpt-4o for summary');

    const prompt = `Summarize this document for a student. Break down the main theories and concepts into a clear, numbered list. Use simple language.
    
    Document text:
    ${text}`;

    const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
            { role: "system", content: "You are a helpful teacher. Your task is to provide a concise, numbered list (1. 2. 3.) of the most important points from the document. DO NOT use markdown headers (#), DO NOT use bolding (**), and DO NOT write long paragraphs. Just the facts in points." },
            { role: "user", content: prompt }
        ],
    });

    // Strip markdown symbols but allow numbers and periods
    return response.choices[0].message.content
        .replace(/[#*`~_]/g, '') // Strip markdown symbols
        .trim();
};

const evaluateAndAnneal = async (text, summary) => {
    console.log('Using model: gpt-4o for annealing');

    // Step 1: Evaluate
    const evalPrompt = `Evaluate the following summary of a document. Rate it from 1-10 on Accuracy, Clarity, and Completeness. Provide feedback for improvement.
    
    Original Text: ${text.substring(0, 2000)}...
    Summary: ${summary}
    
    Return ONLY JSON format: { "scores": { "accuracy": 0, "clarity": 0, "completeness": 0 }, "feedback": "" }`;

    const evalResponseRaw = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
            { role: "system", content: "You are a critical reviewer. Return only valid JSON." },
            { role: "user", content: evalPrompt }
        ],
        response_format: { type: "json_object" }
    });

    const evalResponse = JSON.parse(evalResponseRaw.choices[0].message.content);

    const avgScore = (evalResponse.scores.accuracy + evalResponse.scores.clarity + evalResponse.scores.completeness) / 3;

    if (avgScore < 8) {
        // Step 2: Anneal (Improve)
        const annealPrompt = `Improve the following summary based on this feedback: ${evalResponse.feedback}. 
        Make it more accurate, clear, and complete while maintaining conciseness.
        
        Original Text: ${text.substring(0, 3000)}...
        Previous Summary: ${summary}`;

        const annealResult = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                { role: "system", content: "You are an expert editor specializing in educational content. Improve the summary to be even clearer for students using a numbered list (1., 2., 3.). NO markdown symbols allowed." },
                { role: "user", content: annealPrompt }
            ],
        });

        return {
            summary: annealResult.choices[0].message.content
                .replace(/[#*`~_]/g, '')
                .trim(),
            isAnnealed: true,
            originalScores: evalResponse.scores
        };
    }

    return {
        summary: summary,
        isAnnealed: false,
        scores: evalResponse.scores
    };
};

module.exports = { summarizeDoc, evaluateAndAnneal };
