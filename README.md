# AI Doc Analyzer 2 🚀

AI Doc Analyzer 2 is a sophisticated full-stack application designed to help students and researchers distill complex, high-volume documentation into clear, understandable insights. By leveraging OpenAI's GPT-4o, the tool transforms dense theoretical materials (up to hundreds of pages) into concise, 1-page numbered summaries.

![Dashboard Preview](https://via.placeholder.com/1200x600?text=AI+Doc+Analyzer+Dashboard) *Note: Replace with actual screenshot before pushing to GitHub*

## ✨ Features

- **Theory Simplification**: Specifically optimized for academic theories, converting dense PDF/DOCX content into clear numbered points.
- **Multi-Format Support**: Parse and analyze `.pdf`, `.docx`, and `.txt` files seamlessly.
- **Self-Annealing AI**: Uses an iterative refinement process where the AI critiques its own summary to ensure maximum accuracy and clarity.
- **Interactive Mind Map**: Visualizes the structure of the document using `React Flow`, with concise 1-3 word labels for rapid scanning.
- **Clean Readability**: Strictly plain-text summaries without markdown noise (#, **, etc.) for a distraction-free reading experience.
- **Modern UI**: A premium, dark-themed dashboard built with Vanilla CSS and Framer Motion animations.

## 🛠️ Technology Stack

- **Frontend**: React (Vite), React Flow, Recharts, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express, Multer.
- **AI Engine**: OpenAI GPT-4o.
- **Parsers**: PDF-Parse, Mammoth.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- OpenAI API Key

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/ai-doc-analyzer-2.git
   cd ai-doc-analyzer-2
   ```

2. **Set up the Backend**:
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in the `server` directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=5000
   ```

3. **Set up the Frontend**:
   ```bash
   cd ../client
   npm install
   ```

### Running the App

You can use the provided PowerShell script to launch both client and server simultaneously:

```powershell
./run.ps1
```

Or run them manually:
- **Server**: `cd server && node index.js`
- **Client**: `cd client && npm run dev`

## 📖 Usage

1. Open the application at `http://localhost:5173`.
2. Upload a theoretical document (PDF, DOCX, or TXT).
3. Click "Analyze Now".
4. View the concise numbered summary, explore the interactive mind map, and check the AI confidence scores.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.
