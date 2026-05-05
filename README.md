# 🎤 VoiceMatch — Voice Comparison App

A React + Vite application for reading practice with real-time voice comparison and feedback.

## Features
- **4 Chapters** with 3 paragraphs each (12 total exercises)
- **Text-to-Speech**: Listen to AI read each paragraph
- **Speech Recognition**: Read aloud using your microphone
- **Word-by-Word Feedback**: Green ✓ for correct, Red ✗ for wrong words
- **Score Tracking**: Percentage score with circular progress indicator
- **Progress Dashboard**: Overview of all chapters and completion status

## Setup & Run

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Browser Support
> Requires **Google Chrome** or **Microsoft Edge** for Speech Recognition API.
> Safari and Firefox do not fully support the Web Speech API.

## Project Structure

```
src/
├── components/
│   ├── Overview.jsx       # Home screen with stats & chapter selection
│   ├── ChapterView.jsx    # Chapter detail with paragraph list
│   └── PracticeView.jsx   # Reading exercise with mic & feedback
├── hooks/
│   └── useSpeechRecognition.js   # Web Speech API hook
├── utils/
│   └── textComparison.js         # Word matching logic
├── data/
│   └── chapters.js               # Chapter & paragraph content
├── App.jsx
└── App.css
```

## How to Add More Chapters
Edit `src/data/chapters.js` and add a new chapter object:

```js
{
  id: 5,
  title: "Chapter 5: Your Topic",
  icon: "🌿",
  description: "Description here",
  color: "#10b981",
  paragraphs: [
    { id: "5-1", title: "Para Title", text: "Your paragraph text here." },
  ],
}
```
