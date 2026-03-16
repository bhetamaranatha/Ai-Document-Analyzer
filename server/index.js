const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { parseDocument } = require('./services/parserService');
const { summarizeDoc, evaluateAndAnneal } = require('./services/openaiService');

require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

app.post('/api/analyze', upload.single('document'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        console.log('Parsing document...');
        const text = await parseDocument(req.file);

        console.log('Summarizing with OpenAI...');
        const initialSummary = await summarizeDoc(text);

        console.log('Self-annealing process with OpenAI...');
        const finalResult = await evaluateAndAnneal(text, initialSummary);

        // Cleanup: remove uploaded file
        fs.unlinkSync(req.file.path);

        res.json({
            ...finalResult,
            fileName: req.file.originalname,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Analysis error details:', {
            message: error.message,
            stack: error.stack,
            model: "gpt-4o"
        });
        res.status(500).json({ error: 'Failed to analyze document', details: error.message });
    }
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
