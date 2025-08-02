
// import { motion } from "framer-motion";
// import { useEffect } from "react";
// import "./JigsawPuzzle.css";

// // Import images
// import j1 from "../../assets/j1.jpeg";
// import j2 from "../../assets/j2.jpeg";
// import j3 from "../../assets/j3.jpg";
// import j4 from "../../assets/j4.jpeg";

// const JigsawPuzzle = ({ completedQuestions }) => {
//   const tiles = [
//     { id: 1, image: j1 },
//     { id: 2, image: j2 },
//     { id: 3, image: j3 },
//     { id: 4, image: j4 },
//   ];

//   // Preload images
//   useEffect(() => {
//     const preloadImages = [j1, j2, j3, j4];
//     preloadImages.forEach((src) => {
//       const img = new Image();
//       img.src = src;
//     });
//   }, []);

//   return (
//     <div className="puzzle-wrapper">
//       <div className="jigsaw-container" role="region" aria-label="Jigsaw Puzzle">
//         {tiles.map((tile) => (
//           <motion.div
//             key={tile.id}
//             className="tile"
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={
//               completedQuestions >= tile.id
//                 ? { opacity: 1, scale: 1 }
//                 : { opacity: 0, scale: 0.8 }
//             }
//             transition={{ duration: 0.6, ease: "easeOut" }}
//           >
//             <img
//               src={tile.image}
//               alt={`Puzzle Tile ${tile.id}`}
//               className="tile-image"
//               style={{
//                 visibility: completedQuestions >= tile.id ? "visible" : "hidden",
//               }}
//             />
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default JigsawPuzzle;
import { motion } from "framer-motion";
import { useEffect } from "react";
import "./JigsawPuzzle.css";

// Import images
import j1 from "../../assets/j1.jpeg";
import j2 from "../../assets/j2.jpeg";
import j3 from "../../assets/j3.jpg";
import j4 from "../../assets/j4.jpeg";

const JigsawPuzzle = ({ completedQuestions }) => {
  const tiles = [
    { id: 1, image: j1 },
    { id: 2, image: j2 },
    { id: 3, image: j3 },
    { id: 4, image: j4 },
  ];

  // Preload images
  useEffect(() => {
    const preloadImages = [j1, j2, j3, j4];
    preloadImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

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
          >
            <img
              src={tile.image}
              alt={`Puzzle Tile ${tile.id}`}
              className="tile-image"
              style={{
                visibility: completedQuestions >= tile.id ? "visible" : "hidden",
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Total Score Section */}
      <div className="score-container">
        <p className="score-text">Total Score: {Math.min(completedQuestions, tiles.length)} / {tiles.length}</p>
      </div>
    </div>
  );
};

export default JigsawPuzzle;
