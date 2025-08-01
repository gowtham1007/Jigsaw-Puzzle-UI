import { motion } from "framer-motion";
import "./JigsawPuzzle.css";

const JigsawPuzzle = ({ completedQuestions }) => {
  const tiles = [
    { id: 1, image: "/src/assets/j1.jpeg" },
    { id: 2, image: "/src/assets/j2.png" },
    { id: 3, image: "/src/assets/j3.jpeg" },
    { id: 4, image: "/src/assets/j4.jpeg" },
  ];

  return (
    <div className="puzzle-wrapper">
      <div className="jigsaw-container" role="region" aria-label="Jigsaw Puzzle">
        {tiles.map((tile) => (
          <motion.div
            key={tile.id}
            className="tile"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={
              completedQuestions >= tile.id
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.8 }
            }
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
              backgroundImage:
                completedQuestions >= tile.id ? `url(${tile.image})` : "none",
            }}
            aria-hidden={completedQuestions < tile.id}
          />
        ))}
      </div>
    </div>
  );
};

export default JigsawPuzzle;
