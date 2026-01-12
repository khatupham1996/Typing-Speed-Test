import newPb from "../../assets/images/icon-new-pb.svg";
import confetti from "../../assets/images/pattern-confetti.svg";
import restartIcon from "../../assets/images/icon-restart.svg";
import PropTypes from "prop-types";

function BeatScore({
  finalWpm,
  finalAccuracy,
  correctChars,
  totalChars,
  onRestart,
}) {
  return (
    <div className=" w-full">
      {/* Main content */}
      <div className="flex flex-col items-center">
        <div className="flex items-center justify-center">
          <img src={newPb} alt="new personal best" className="w-24 h-24 mb-8" />
        </div>

        {/* Title */}
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold text-white leading-tight tracking-[0.4px]">
            High Score Smashed!
          </h2>
          <p className="text-gray-400 mt-3 font-normal text-[20px] leading-tight tracking-[-0.6px]">
            You're getting faster. That was incredible typing.
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="border py-4 px-6 rounded-lg text-left border-gray-700">
            <p className="text-gray-400 text-lg mb-2">WPM:</p>
            <p className="text-6xl font-bold text-white">{finalWpm}</p>
          </div>
          <div className="text-left border py-4 px-6 rounded-lg border-gray-700">
            <p className="text-gray-400 text-lg mb-2">Accuracy:</p>
            <p className="text-6xl font-bold text-green-500">
              {finalAccuracy}%
            </p>
          </div>
          <div className="text-left border py-4 px-6 rounded-lg border-gray-700">
            <p className="text-gray-400 text-lg mb-2">Characters</p>
            <p className="text-4xl font-bold">
              <span className="text-green-500">{correctChars}</span>
              <span className="text-gray-500">/</span>
              <span className="text-red-500">{totalChars - correctChars}</span>
            </p>
          </div>
        </div>

        {/* Restart Button */}
        <div className="flex gap-4">
          <button
            onClick={onRestart}
            className="bg-white hover:bg-gray-100 text-black font-semibold px-8 py-4 rounded-lg text-xl transition-colors flex items-center gap-2"
          >
            <span>Beat This Score</span>
            <img src={restartIcon} alt="restart" className="w-5 h-5" />
          </button>
        </div>
      </div>
      {/* Confetti background - positioned absolutely at bottom */}
      <div className="overflow-hidden mt-10">
        <img
          src={confetti}
          alt="confetti"
          className="w-full h-auto object-cover"
        />
      </div>
    </div>
  );
}

BeatScore.propTypes = {
  finalWpm: PropTypes.number.isRequired,
  finalAccuracy: PropTypes.number.isRequired,
  correctChars: PropTypes.number.isRequired,
  totalChars: PropTypes.number.isRequired,
  onRestart: PropTypes.func.isRequired,
};

export default BeatScore;
