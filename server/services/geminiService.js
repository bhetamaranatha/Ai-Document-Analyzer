const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const summarizeDoc = async (text) => {
    console.log('Using model: gemini-1.5-flash for summary');
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Summarize the following document for easier understanding. Provide key insights, a structured summary, and a list of important keywords.
    
    Document text:
    ${text}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
};

const evaluateAndAnneal = async (text, summary) => {
    console.log('Using model: gemini-1.5-flash for annealing');
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Step 1: Evaluate
    const evalPrompt = `Evaluate the following summary of a document. Rate it from 1-10 on Accuracy, Clarity, and Completeness. Provide feedback for improvement.
    
    Original Text: ${text.substring(0, 2000)}...
    Summary: ${summary}
    
    Return JSON format: { "scores": { "accuracy": 0, "clarity": 0, "completeness": 0 }, "feedback": "" }`;

    const evalResult = await model.generateContent(evalPrompt);
    const evalResponse = JSON.parse(evalResult.response.text().replace(/```json|```/g, ''));

    const avgScore = (evalResponse.scores.accuracy + evalResponse.scores.clarity + evalResponse.scores.completeness) / 3;

    if (avgScore < 8) {
        // Step 2: Anneal (Improve)
        const annealPrompt = `Improve the following summary based on this feedback: ${evalResponse.feedback}. 
        Make it more accurate, clear, and complete while maintaining conciseness.
        
        Original Text: ${text.substring(0, 3000)}...
        Previous Summary: ${summary}`;

        const annealResult = await model.generateContent(annealPrompt);
        return {
            summary: annealResult.response.text(),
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
