import PropTypes from "prop-types";

StatsDisplay.propTypes = {
  wpm: PropTypes.number.isRequired,
  accuracy: PropTypes.number.isRequired,
  timeLeft: PropTypes.number.isRequired,
  formatTime: PropTypes.func.isRequired,
  isMobile: PropTypes.bool.isRequired,
};

export function StatsDisplay({
  wpm,
  accuracy,
  timeLeft,
  formatTime,
  isMobile = false,
}) {
  if (isMobile) {
    return (
      <div className="w-full md:hidden max-w-2xl mx-auto rounded-xl mb-6 text-white">
        <div className="grid grid-cols-3 text-center divide-x divide-white/10">
          <div className="flex flex-col items-center border-r border-gray-700">
            <p className="text-gray-500 text-sm mb-1">WPM:</p>
            <span className="text-white font-semibold text-5xl">{wpm}</span>
          </div>
          <div className="flex flex-col items-center border-r border-gray-700">
            <p className="text-gray-500 text-sm mb-1">Accuracy:</p>
            <span className="text-white font-semibold text-5xl">
              {accuracy}%
            </span>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-gray-500 text-sm mb-1">Time:</p>
            <span className="text-white font-semibold text-5xl">
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="hidden md:flex items-center gap-4 flex-wrap">
      <div className="text-gray-400 flex md:flex-row sm:flex-col sm:text-center">
        <p>WPM:</p>
        <span className="text-white font-medium">{wpm}</span>
      </div>
      <div className="text-gray-400 flex md:flex-row sm:flex-col sm:text-center">
        <p>Accuracy:</p>
        <span className="text-white font-medium">{accuracy}%</span>
      </div>
      <div className="text-gray-400 flex md:flex-row sm:flex-col sm:text-center">
        <p>Time:</p>
        <span className="text-white font-medium">{formatTime(timeLeft)}</span>
      </div>
    </div>
  );
}
