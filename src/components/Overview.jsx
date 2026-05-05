import React from "react";
import { chapters } from "../data/chapters";

export default function Overview({ progress, onChapterSelect, onStartPractice }) {
  const totalParagraphs = chapters.reduce((sum, ch) => sum + ch.paragraphs.length, 0);
  const completedCount = Object.keys(progress).length;
  const avgScore =
    completedCount > 0
      ? Math.round(
          Object.values(progress).reduce((s, p) => s + p.score, 0) / completedCount
        )
      : 0;

  const perfectCount = Object.values(progress).filter((p) => p.score >= 90).length;

  return (
    <div className="overview">
      <div className="overview-hero">
        <div className="hero-badge">🎤 Voice Comparison App</div>
        <h1 className="hero-title">Master Your Reading Skills</h1>
        <p className="hero-subtitle">
          Read paragraphs aloud and get instant feedback on your pronunciation and accuracy.
          Practice with multiple chapters and track your progress.
        </p>
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-number">{completedCount}</span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{totalParagraphs}</span>
            <span className="stat-label">Total Exercises</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{avgScore > 0 ? avgScore + "%" : "—"}</span>
            <span className="stat-label">Avg Score</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{perfectCount}</span>
            <span className="stat-label">Excellent</span>
          </div>
        </div>
      </div>

      <div className="how-it-works">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-icon">👂</div>
            <h3>Listen First</h3>
            <p>Click the speaker button to hear the AI read the paragraph aloud.</p>
          </div>
          <div className="step-card">
            <div className="step-icon">🎤</div>
            <h3>Read Aloud</h3>
            <p>Press the microphone button and read the paragraph clearly.</p>
          </div>
          <div className="step-card">
            <div className="step-icon">✅</div>
            <h3>Get Feedback</h3>
            <p>See which words you got right (green) and which need improvement (red).</p>
          </div>
          <div className="step-card">
            <div className="step-icon">📊</div>
            <h3>Track Progress</h3>
            <p>Build your score across all chapters and chapters.</p>
          </div>
        </div>
      </div>

      <div className="chapters-overview">
        <h2 className="section-title">Choose a Chapter</h2>
        <div className="chapters-grid">
          {chapters.map((chapter) => {
            const chapterProgress = chapter.paragraphs.map(
              (p) => progress[p.id]
            );
            const done = chapterProgress.filter(Boolean).length;
            const chapterAvg =
              done > 0
                ? Math.round(
                    chapterProgress
                      .filter(Boolean)
                      .reduce((s, p) => s + p.score, 0) / done
                  )
                : null;

            return (
              <div
                key={chapter.id}
                className="chapter-card"
                style={{ "--chapter-color": chapter.color }}
                onClick={() => onChapterSelect(chapter.id)}
              >
                <div className="chapter-icon">{chapter.icon}</div>
                <div className="chapter-info">
                  <h3 className="chapter-title">{chapter.title}</h3>
                  <p className="chapter-desc">{chapter.description}</p>
                  <div className="chapter-meta">
                    <span className="para-count">{chapter.paragraphs.length} paragraphs</span>
                    {chapterAvg !== null && (
                      <span
                        className={`chapter-score ${chapterAvg >= 90 ? "excellent" : chapterAvg >= 70 ? "good" : "fair"}`}
                      >
                        {chapterAvg}% avg
                      </span>
                    )}
                  </div>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar-fill"
                      style={{ width: `${(done / chapter.paragraphs.length) * 100}%` }}
                    />
                  </div>
                  <span className="progress-text">
                    {done}/{chapter.paragraphs.length} done
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
