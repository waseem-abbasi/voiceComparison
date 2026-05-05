import React, { useState, useCallback } from "react";
import Overview from "./components/Overview";
import ChapterView from "./components/ChapterView";
import PracticeView from "./components/PracticeView";
import { chapters } from "./data/chapters";
import "./App.css";

export default function App() {
  const [view, setView] = useState("overview"); // overview | chapter | practice
  const [selectedChapterId, setSelectedChapterId] = useState(null);
  const [selectedParaIndex, setSelectedParaIndex] = useState(0);
  const [progress, setProgress] = useState({});

  const selectedChapter = chapters.find((c) => c.id === selectedChapterId);

  const handleChapterSelect = (chapterId) => {
    setSelectedChapterId(chapterId);
    setView("chapter");
  };

  const handleParagraphSelect = (paraIndex) => {
    setSelectedParaIndex(paraIndex);
    setView("practice");
  };

  const handleResult = useCallback((paraId, result) => {
    setProgress((prev) => ({
      ...prev,
      [paraId]: result,
    }));
  }, []);

  const handleNext = () => {
    if (selectedChapter && selectedParaIndex < selectedChapter.paragraphs.length - 1) {
      setSelectedParaIndex((i) => i + 1);
    }
  };

  const handlePrev = () => {
    if (selectedParaIndex > 0) {
      setSelectedParaIndex((i) => i - 1);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo" onClick={() => setView("overview")}>
            <span className="logo-icon">🎤</span>
            <span className="logo-text">VoiceMatch</span>
          </div>
          <nav className="header-nav">
            <button
              className={`nav-link ${view === "overview" ? "active" : ""}`}
              onClick={() => setView("overview")}
            >
              Overview
            </button>
            {selectedChapter && (
              <button
                className={`nav-link ${view === "chapter" ? "active" : ""}`}
                onClick={() => setView("chapter")}
              >
                {selectedChapter.icon} {selectedChapter.title}
              </button>
            )}
          </nav>
          <div className="header-score">
            <span className="global-progress">
              {Object.keys(progress).length} / {chapters.reduce((s, c) => s + c.paragraphs.length, 0)} done
            </span>
          </div>
        </div>
      </header>

      <main className="app-main">
        {view === "overview" && (
          <Overview
            progress={progress}
            onChapterSelect={handleChapterSelect}
            onStartPractice={handleChapterSelect}
          />
        )}

        {view === "chapter" && selectedChapter && (
          <ChapterView
            chapter={selectedChapter}
            progress={progress}
            onSelectParagraph={handleParagraphSelect}
            onBack={() => setView("overview")}
          />
        )}

        {view === "practice" && selectedChapter && (
          <PracticeView
            chapter={selectedChapter}
            paragraph={selectedChapter.paragraphs[selectedParaIndex]}
            paragraphIndex={selectedParaIndex}
            totalParagraphs={selectedChapter.paragraphs.length}
            progress={progress}
            onResult={handleResult}
            onNext={handleNext}
            onPrev={handlePrev}
            onBack={() => setView("chapter")}
          />
        )}
      </main>
    </div>
  );
}
