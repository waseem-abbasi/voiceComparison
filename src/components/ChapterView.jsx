import React from "react";

export default function ChapterView({ chapter, progress, onSelectParagraph, onBack }) {
  const completedCount = chapter.paragraphs.filter((p) => progress[p.id]).length;
  const avgScore =
    completedCount > 0
      ? Math.round(
          chapter.paragraphs
            .filter((p) => progress[p.id])
            .reduce((s, p) => s + progress[p.id].score, 0) / completedCount
        )
      : 0;

  return (
    <div className="chapter-view">
      <div className="chapter-view-header" style={{ "--chapter-color": chapter.color }}>
        <button className="back-btn" onClick={onBack}>← Overview</button>
        <div className="chapter-hero">
          <span className="chapter-big-icon">{chapter.icon}</span>
          <div>
            <h1 className="chapter-view-title">{chapter.title}</h1>
            <p className="chapter-view-desc">{chapter.description}</p>
          </div>
        </div>
        <div className="chapter-stats">
          <div className="cstat">
            <b>{completedCount}/{chapter.paragraphs.length}</b>
            <span>Completed</span>
          </div>
          {completedCount > 0 && (
            <div className="cstat">
              <b>{avgScore}%</b>
              <span>Avg Score</span>
            </div>
          )}
        </div>
      </div>

      <div className="paragraphs-list">
        <h2 className="section-title">Paragraphs</h2>
        {chapter.paragraphs.map((para, index) => {
          const paraProgress = progress[para.id];
          const score = paraProgress?.score;
          const status = score >= 90 ? "excellent" : score >= 70 ? "good" : score !== undefined ? "fair" : "new";

          return (
            <div
              key={para.id}
              className={`para-list-item ${status}`}
              onClick={() => onSelectParagraph(index)}
            >
              <div className="para-list-num" style={{ background: chapter.color + "20", color: chapter.color }}>
                {index + 1}
              </div>
              <div className="para-list-content">
                <h3 className="para-list-title">{para.title}</h3>
                <p className="para-list-preview">{para.text.slice(0, 90)}...</p>
              </div>
              <div className="para-list-status">
                {paraProgress ? (
                  <div className={`score-badge ${status}`}>
                    {score >= 90 ? "✓" : score >= 70 ? "👍" : "⚠"} {score}%
                  </div>
                ) : (
                  <div className="score-badge new">Start →</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
