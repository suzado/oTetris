import './ScorePanel.css';

interface ScorePanelProps {
  score: number;
  level: number;
  lines: number;
}

export function ScorePanel({ score, level, lines }: ScorePanelProps) {
  return (
    <div className="score-panel">
      <div className="score-item">
        <div className="score-label">SCORE</div>
        <div className="score-value">{score.toLocaleString()}</div>
      </div>
      <div className="score-item">
        <div className="score-label">LEVEL</div>
        <div className="score-value">{level}</div>
      </div>
      <div className="score-item">
        <div className="score-label">LINES</div>
        <div className="score-value">{lines}</div>
      </div>
    </div>
  );
}
