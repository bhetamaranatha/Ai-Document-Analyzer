const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const fs = require('fs');

const parseDocument = async (file) => {
    const { path, mimetype, originalname } = file;
    let text = '';

    try {
        if (mimetype === 'application/pdf') {
            const dataBuffer = fs.readFileSync(path);
            const data = await pdf(dataBuffer);
            text = data.text;
        } else if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            const data = await mammoth.extractRawText({ path });
            text = data.value;
        } else if (mimetype === 'text/plain') {
            text = fs.readFileSync(path, 'utf8');
        } else {
            throw new Error('Unsupported file format');
        }
        return text;
    } catch (error) {
        console.error('Error parsing document:', error);
        throw error;
    }
};

module.exports = { parseDocument };
