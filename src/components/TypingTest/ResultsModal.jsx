// import PropTypes from "prop-types";
// import BeatScore from "./BeatScore";
// import NewScore from "./NewScore";

// function ResultsModal({
//   previousWpm,
//   finalWpm,
//   finalAccuracy,
//   correctChars,
//   totalChars,
//   onRestart,
// }) {
//   return (
//     <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/95">
//       <div className="text-center w-full max-w-full">
//         {finalWpm > previousWpm ? (
//           <BeatScore
//             finalWpm={finalWpm}
//             finalAccuracy={finalAccuracy}
//             correctChars={correctChars}
//             totalChars={totalChars}
//             onRestart={onRestart}
//           />
//         ) : (
//           <NewScore
//             finalWpm={finalWpm}
//             finalAccuracy={finalAccuracy}
//             correctChars={correctChars}
//             totalChars={totalChars}
//             onRestart={onRestart}
//           />
//         )}
//       </div>
//     </div>
//   );
// }

// ResultsModal.propTypes = {
//   finalWpm: PropTypes.number.isRequired,
//   previousWpm: PropTypes.number.isRequired,
//   finalAccuracy: PropTypes.number.isRequired,
//   correctChars: PropTypes.number.isRequired,
//   totalChars: PropTypes.number.isRequired,
//   onRestart: PropTypes.func.isRequired,
// };

// export default ResultsModal;
import PropTypes from "prop-types";
import BeatScore from "./BeatScore";
import NewScore from "./NewScore";

function ResultsModal({
  previousWpm,
  finalWpm,
  finalAccuracy,
  correctChars,
  totalChars,
  onRestart,
}) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-start pt-8 bg-slate-950/95">
      <div className="text-center w-full max-w-full">
        {finalWpm > previousWpm ? (
          <BeatScore
            finalWpm={finalWpm}
            finalAccuracy={finalAccuracy}
            correctChars={correctChars}
            totalChars={totalChars}
            onRestart={onRestart}
          />
        ) : (
          <NewScore
            finalWpm={finalWpm}
            finalAccuracy={finalAccuracy}
            correctChars={correctChars}
            totalChars={totalChars}
            onRestart={onRestart}
          />
        )}
      </div>
    </div>
  );
}

ResultsModal.propTypes = {
  finalWpm: PropTypes.number.isRequired,
  previousWpm: PropTypes.number.isRequired,
  finalAccuracy: PropTypes.number.isRequired,
  correctChars: PropTypes.number.isRequired,
  totalChars: PropTypes.number.isRequired,
  onRestart: PropTypes.func.isRequired,
};

export default ResultsModal;
