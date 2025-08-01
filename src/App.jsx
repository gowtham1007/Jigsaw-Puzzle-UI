import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import JigsawPuzzle from "./modules/jigsaw-ui/JigsawPuzzle";

const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris",
  },
  {
    question: "What color is the sky on a clear day?",
    options: ["Red", "Blue", "Green", "Yellow"],
    answer: "Blue",
  },
  {
    question: "What’s 2 + 2?",
    options: ["3", "4", "5", "22"],
    answer: "4",
  },
  {
    question: "What is the opposite of hot?",
    options: ["Cold", "Warm", "Spicy", "Dry"],
    answer: "Cold",
  },
];

function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [revealedTiles, setRevealedTiles] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [showResult, setShowResult] = useState(false);
  const currentQuestion = quizData[currentQuestionIndex];

  const handleSubmit = () => {
    if (selected === null) return;

    const isCorrect = selected === currentQuestion.answer;
    setFeedback(
      isCorrect
        ? "✅ Correct!"
        : `❌ Incorrect! The correct answer is "${currentQuestion.answer}".`
    );

    setRevealedTiles((prev) => prev + 1);

    setTimeout(() => {
      setSelected(null);
      setFeedback("");

      if (currentQuestionIndex < quizData.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🌆 City Puzzle Quiz</h1>

      {!showResult ? (
        <motion.div
          style={styles.quizBox}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 style={styles.question}>
            {currentQuestionIndex + 1}. {currentQuestion.question}
          </h2>

          <div style={styles.options}>
            {currentQuestion.options.map((option) => (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                key={option}
                onClick={() => setSelected(option)}
                style={{
                  ...styles.optionButton,
                  background:
                    selected === option
                      ? "linear-gradient(135deg, #007BFF, #00C6FF)"
                      : "#f9f9f9",
                  color: selected === option ? "#fff" : "#333",
                  border:
                    selected === option ? "2px solid #007BFF" : "1px solid #ccc",
                }}
              >
                {option}
              </motion.button>
            ))}
          </div>

          <button style={styles.submitBtn} onClick={handleSubmit}>
            ✅ Submit Answer
          </button>

          <AnimatePresence>
            {feedback && (
              <motion.p
                style={styles.feedback}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {feedback}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.p
          style={styles.completeMsg}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          🎉 Quiz Complete! You've revealed the full puzzle.
        </motion.p>
      )}

      <JigsawPuzzle completedQuestions={revealedTiles} />
    </div>
  );
}

const styles = {
  container: {
    padding: "2rem",
    minHeight: "100vh",
    textAlign: "center",
    fontFamily: "'Poppins', sans-serif",
    background: "linear-gradient(135deg, #F9D423, #FF4E50)",
    color: "#fff",
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "2rem",
    textShadow: "1px 1px 4px rgba(0,0,0,0.3)",
  },
  quizBox: {
    background: "#ffffff",
    color: "#333",
    borderRadius: "20px",
    padding: "2rem",
    boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
    marginBottom: "2rem",
    maxWidth: "600px",
    marginInline: "auto",
  },
  question: {
    fontSize: "1.5rem",
    marginBottom: "1rem",
    fontWeight: "600",
  },
  options: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "1rem",
    marginBottom: "1rem",
  },
  optionButton: {
    padding: "0.8rem 1.5rem",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "1rem",
    transition: "all 0.2s ease",
    minWidth: "130px",
  },
  submitBtn: {
    marginTop: "1rem",
    padding: "0.7rem 1.5rem",
    background: "linear-gradient(135deg, #28a745, #85d80d)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "1rem",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  },
  feedback: {
    marginTop: "1rem",
    fontSize: "1.1rem",
    fontWeight: "500",
  },
  completeMsg: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "2rem",
  },
};

export default App;