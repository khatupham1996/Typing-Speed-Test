import testCompleted from "../../assets/images/icon-completed.svg";
import restartIcon from "../../assets/images/icon-restart.svg";
import star1 from "../../assets/images/pattern-star-1.svg";
import star2 from "../../assets/images/pattern-star-2.svg";
import PropTypes from "prop-types";

function NewScore({
  finalWpm,
  finalAccuracy,
  correctChars,
  totalChars,
  onRestart,
}) {
  return (
    <div className="relative flex sm:flex-row sm:justify-center items-center md:flex-col ">
      <img src={star2} alt="star1 " className="absolute top-0 left-0" />
      <div className="flex flex-col items-center">
        <div className="relative w-48 h-48 flex items-center justify-center mb-4">
          <div className="absolute w-48 h-48 rounded-full bg-green-900/20"></div>
          <div className="absolute w-36 h-36 rounded-full bg-green-900/40"></div>
          <img src={testCompleted} alt="test completed" className="w-24 h-24" />
        </div>

        <div className="mb-8">
          <h2 className="text-5xl font-bold text-white">Test Complete!</h2>
          <p className="text-gray-400 mt-3 font-normal text-xl">
            Solid run. Keep pushing to beat your high score.
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="border py-4 px-6 rounded-lg text-left">
            <p className="text-gray-400 text-lg mb-2">Final WPM</p>
            <p className="text-6xl font-bold text-white">{finalWpm}</p>
          </div>
          <div className="text-left border py-4 px-6 rounded-lg">
            <p className="text-gray-400 text-lg mb-2">Accuracy</p>
            <p className="text-6xl font-bold text-red-500">{finalAccuracy}%</p>
          </div>
          <div className="text-left border py-4 px-6 rounded-lg">
            <p className="text-gray-400 text-lg mb-2">Characters</p>
            <p className="text-6xl font-bold">
              <span className="text-green-500">{correctChars}</span>
              <span className="text-gray-500"> / </span>
              <span className="text-red-500">{totalChars - correctChars}</span>
            </p>
          </div>
        </div>

        {/* Restart Button */}
        <div className="flex gap-4">
          <button
            onClick={onRestart}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-4 rounded-lg text-xl transition-colors flex items-center gap-2"
          >
            <span>Go Again</span>
            <img src={restartIcon} alt="restart" className="w-5 h-5" />
          </button>
        </div>
      </div>
      <img src={star1} alt="star2 " className="absolute bottom-0 right-0" />
    </div>
  );
}

NewScore.propTypes = {
  finalWpm: PropTypes.number.isRequired,
  finalAccuracy: PropTypes.number.isRequired,
  correctChars: PropTypes.number.isRequired,
  totalChars: PropTypes.number.isRequired,
  onRestart: PropTypes.func.isRequired,
};

export default NewScore;
