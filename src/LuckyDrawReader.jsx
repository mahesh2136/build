import React, { useState, useEffect } from "react";

const TOPICS_DATA = [
  {
    id: 1,
    title: "The Pomodoro Technique & Deep Work",
    content:
      "The Pomodoro Technique is a time management method developed by Francesco Cirillo in the late 1980s. It uses a timer to break down work into intervals, traditionally 25 minutes in length, separated by short breaks. Each interval is known as a 'pomodoro'. This structured approach trains the brain to focus for short periods, mitigates procrastination, and prevents cognitive fatigue by ensuring regular recovery periods throughout the workday.",
  },
  {
    id: 2,
    title: "The Origin of the Internet",
    content:
      "The foundation of the modern internet began in the late 1960s with ARPANET, funded by the US Department of Defense. It introduced packet switching, allowing computers to communicate across distributed nodes rather than relying on dedicated point-to-point circuits. In 1983, the adoption of TCP/IP standardized internetworking, and by 1989, Tim Berners-Lee invented the World Wide Web, transforming network infrastructure into an accessible global knowledge base.",
  },
  {
    id: 3,
    title: "How Quantum Computing Works",
    content:
      "Unlike classical computers that process information in binary bits (0 or 1), quantum computers utilize quantum bits or 'qubits'. Thanks to superposition, a qubit can exist simultaneously in multiple states until measured. Combined with quantum entanglement—where qubits become fundamentally linked—quantum computers can evaluate immense combinatorial possibilities simultaneously, unlocking exponential speedups for cryptography, materials science, and optimization problems.",
  },
  {
    id: 4,
    title: "The Science of Habit Formation",
    content:
      "Habit formation in the human brain relies on a neurological pattern called the 'Habit Loop', consisting of three key components: a cue (trigger), a routine (action), and a reward (reinforcement). Over time, as this sequence repeats, the basal ganglia automates the behavior, conserving mental energy. Understanding this neurological loop enables individuals to dismantle unwanted behaviors by substituting healthier routines while preserving the underlying cue and reward.",
  },
];

export default function LuckyDrawReader() {
  const [availableTopics, setAvailableTopics] = useState(TOPICS_DATA);
  const [currentTopic, setCurrentTopic] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);

  // Countdown timer logic
  useEffect(() => {
    let interval = null;
    if (timerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timeLeft]);

  // Pick random topic (without immediate repeats)
  const handlePickTopic = () => {
    setIsDrawing(true);
    setTimerRunning(false);

    setTimeout(() => {
      let pool = availableTopics;
      if (pool.length === 0) {
        pool = TOPICS_DATA.filter((t) => t.id !== currentTopic?.id);
      }

      const randomIndex = Math.floor(Math.random() * pool.length);
      const selected = pool[randomIndex];

      setCurrentTopic(selected);
      setAvailableTopics(pool.filter((t) => t.id !== selected.id));
      setTimeLeft(60);
      setTimerRunning(true);
      setIsDrawing(false);
    }, 400);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.header}>🎲 Lucky Draw Topic Reader</h1>
        <p style={styles.subtext}>
          Draw a random topic and challenge yourself to complete the 1-minute read!
        </p>

        <button
          onClick={handlePickTopic}
          disabled={isDrawing}
          style={styles.drawButton}
        >
          {isDrawing ? "Drawing Topic..." : "✨ Pick a Topic"}
        </button>

        {currentTopic && (
          <div style={styles.topicContainer}>
            <div style={styles.timerBadge}>
              ⏳ Time Remaining: <strong>{timeLeft}s</strong>
              {timeLeft === 0 && <span style={styles.timeUp}> (Time's up!)</span>}
            </div>

            <div style={styles.progressBarBg}>
              <div
                style={{
                  ...styles.progressBarFill,
                  width: `${(timeLeft / 60) * 100}%`,
                  backgroundColor: timeLeft > 10 ? "#2563eb" : "#dc2626",
                }}
              />
            </div>

            <h2 style={styles.topicTitle}>{currentTopic.title}</h2>
            <p style={styles.topicText}>{currentTopic.content}</p>

            <div style={styles.controls}>
              <button
                onClick={() => setTimerRunning(!timerRunning)}
                style={styles.secondaryButton}
                disabled={timeLeft === 0}
              >
                {timerRunning ? "⏸ Pause" : "▶ Resume"}
              </button>
              <button
                onClick={() => {
                  setTimeLeft(60);
                  setTimerRunning(false);
                }}
                style={styles.secondaryButton}
              >
                🔄 Reset Timer
              </button>
            </div>
          </div>
        )}

        <footer style={styles.footer}>
          Created by <span style={styles.creatorName}>Mahesh Arkalla</span>
        </footer>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f1f5f9",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    padding: "20px",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    padding: "32px",
    maxWidth: "600px",
    width: "100%",
    textAlign: "center",
  },
  header: {
    margin: "0 0 8px 0",
    color: "#0f172a",
    fontSize: "24px",
  },
  subtext: {
    color: "#64748b",
    fontSize: "14px",
    marginBottom: "24px",
  },
  drawButton: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    padding: "12px 28px",
    fontSize: "16px",
    fontWeight: "600",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "transform 0.1s ease",
  },
  topicContainer: {
    marginTop: "28px",
    paddingTop: "24px",
    borderTop: "1px solid #e2e8f0",
    textAlign: "left",
  },
  timerBadge: {
    display: "inline-block",
    backgroundColor: "#f8fafc",
    border: "1px solid #cbd5e1",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    color: "#334155",
    marginBottom: "12px",
  },
  timeUp: {
    color: "#dc2626",
    fontWeight: "bold",
  },
  progressBarBg: {
    width: "100%",
    height: "6px",
    backgroundColor: "#e2e8f0",
    borderRadius: "3px",
    overflow: "hidden",
    marginBottom: "20px",
  },
  progressBarFill: {
    height: "100%",
    transition: "width 1s linear, background-color 0.3s ease",
  },
  topicTitle: {
    fontSize: "20px",
    color: "#1e293b",
    marginBottom: "12px",
  },
  topicText: {
    fontSize: "15px",
    lineHeight: "1.6",
    color: "#475569",
    marginBottom: "20px",
  },
  controls: {
    display: "flex",
    gap: "10px",
  },
  secondaryButton: {
    backgroundColor: "#f1f5f9",
    color: "#334155",
    border: "1px solid #cbd5e1",
    padding: "6px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
  },
  footer: {
    marginTop: "32px",
    paddingTop: "16px",
    borderTop: "1px solid #f1f5f9",
    fontSize: "13px",
    color: "#94a3b8",
  },
  creatorName: {
    color: "#475569",
    fontWeight: "600",
  },
};
