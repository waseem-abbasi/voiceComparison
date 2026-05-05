import React, { useState, useEffect, useCallback } from "react";
import { useSpeechRecognition } from "../hooks/useSpeechRecognition";
import { compareTexts } from "../utils/textComparison";

export default function PracticeView({ chapter, paragraph, paragraphIndex, totalParagraphs, progress, onResult, onNext, onPrev, onBack }) {
  const { isListening, transcript, error, startListening, stopListening, resetTranscript } = useSpeechRecognition();
  const [result, setResult] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [phase, setPhase] = useState("ready"); // ready | listening | result

  const savedResult = progress[paragraph.id];

  useEffect(() => {
    setResult(null);
    setPhase("ready");
    resetTranscript();
    window.speechSynthesis && window.speechSynthesis.cancel();
  }, [paragraph.id]);

  const handleListen = () => {
    if (isSpeaking) return;
    const utter = new SpeechSynthesisUtterance(paragraph.text);
    utter.rate = 0.85;
    utter.pitch = 1;
    utter.onstart = () => setIsSpeaking(true);
    utter.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utter);
  };

  const handleRecord = () => {
    if (isListening) {
      stopListening();
      setPhase("processing");
    } else {
      resetTranscript();
      setResult(null);
      setPhase("listening");
      startListening();
    }
  };

  useEffect(() => {
    if (phase === "processing" && !isListening && transcript) {
      const comparison = compareTexts(paragraph.text, transcript);
      setResult(comparison);
      onResult(paragraph.id, comparison);
      setPhase("result");
    } else if (phase === "processing" && !isListening && !transcript) {
      setPhase("ready");
    }
  }, [isListening, transcript, phase]);

  const handleRetry = () => {
    setResult(null);
    setPhase("ready");
    resetTranscript();
  };

  const scoreColor = (score) => {
    if (score >= 90) return "#16a34a";
    if (score >= 70) return "#d97706";
    return "#dc2626";
  };

  const scoreLabel = (score) => {
    if (score >= 90) return "Excellent! 🎉";
    if (score >= 70) return "Good Job! 👍";
    if (score >= 50) return "Keep Practicing 💪";
    return "Try Again 🔄";
  };

  const displayResult = result || savedResult;

  return (
    <div className="practice-view">
      <div className="practice-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="chapter-breadcrumb">
          <span style={{ color: chapter.color }}>{chapter.icon}</span>
          <span>{chapter.title}</span>
        </div>
        <div className="para-nav">
          <button onClick={onPrev} disabled={paragraphIndex === 0} className="nav-btn">‹</button>
          <span className="para-counter">{paragraphIndex + 1} / {totalParagraphs}</span>
          <button onClick={onNext} disabled={paragraphIndex === totalParagraphs - 1} className="nav-btn">›</button>
        </div>
      </div>

      <div className="practice-content">
        <div className="paragraph-card">
          <div className="para-title-row">
            <h2 className="para-title">{paragraph.title}</h2>
            <button className={`listen-btn ${isSpeaking ? "speaking" : ""}`} onClick={handleListen} title="Listen to pronunciation">
              {isSpeaking ? "🔊" : "🔈"}
              <span>{isSpeaking ? "Speaking..." : "Listen"}</span>
            </button>
          </div>

          {!displayResult ? (
            <p className="paragraph-text">{paragraph.text}</p>
          ) : (
            <div className="word-highlight">
              {displayResult.wordResults.map((w, i) => (
                <span
                  key={i}
                  className={`word ${w.correct ? "correct" : "incorrect"}`}
                  title={w.correct ? "✓ Correct" : `You said: "${w.spoken || "nothing"}"`}
                >
                  {w.word}
                  <sup className="word-icon">{w.correct ? "✓" : "✗"}</sup>
                </span>
              ))}
            </div>
          )}
        </div>

        {displayResult && (
          <div className="result-card" style={{ "--score-color": scoreColor(displayResult.score) }}>
            <div className="score-circle">
              <svg viewBox="0 0 100 100" className="score-ring">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="40" fill="none"
                  stroke={scoreColor(displayResult.score)}
                  strokeWidth="8"
                  strokeDasharray={`${(displayResult.score / 100) * 251.2} 251.2`}
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                />
                <text x="50" y="50" textAnchor="middle" dy="0.35em" fontSize="22" fontWeight="bold" fill={scoreColor(displayResult.score)}>
                  {displayResult.score}%
                </text>
              </svg>
            </div>
            <div className="result-info">
              <h3 className="result-label">{scoreLabel(displayResult.score)}</h3>
              <div className="result-stats">
                <div className="rstat">
                  <span className="rstat-dot correct-dot" />
                  {displayResult.wordResults.filter((w) => w.correct).length} correct
                </div>
                <div className="rstat">
                  <span className="rstat-dot incorrect-dot" />
                  {displayResult.wordResults.filter((w) => !w.correct).length} incorrect
                </div>
              </div>
              {transcript && (
                <div className="transcript-box">
                  <span className="transcript-label">You said:</span>
                  <p className="transcript-text">"{transcript}"</p>
                </div>
              )}
            </div>
          </div>
        )}

        {error && (
          <div className="error-banner">⚠️ {error}</div>
        )}

        <div className="action-row">
          {displayResult && (
            <button className="retry-btn" onClick={handleRetry}>🔄 Try Again</button>
          )}
          <button
            className={`record-btn ${isListening ? "recording" : ""} ${phase === "processing" ? "processing" : ""}`}
            onClick={handleRecord}
            disabled={isSpeaking || phase === "processing"}
          >
            {isListening ? (
              <>
                <span className="rec-pulse" />
                <span>Stop Recording</span>
              </>
            ) : phase === "processing" ? (
              <>⏳ Processing...</>
            ) : (
              <>🎤 Start Reading</>
            )}
          </button>
          {displayResult && paragraphIndex < totalParagraphs - 1 && (
            <button className="next-para-btn" onClick={onNext}>Next →</button>
          )}
        </div>

        {isListening && (
          <div className="listening-indicator">
            <div className="wave-bars">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="wave-bar" style={{ animationDelay: `${i * 0.1}s` }} />
              ))}
            </div>
            <p className="listening-text">Listening... Read the paragraph above clearly.</p>
          </div>
        )}
      </div>
    </div>
  );
}
