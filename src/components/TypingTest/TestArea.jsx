import { SAMPLE_TEXTS } from "../../constants/sampleTexts";
import PropTypes from "prop-types";
import RestartTest from "./RestartTest";

function TextRenderer({ currentText, userInput }) {
  return (
    <div className="text-2xl leading-relaxed mb-8 font-mono">
      {currentText.split("").map((char, index) => {
        let className = "text-gray-500";

        if (index < userInput.length) {
          className =
            userInput[index] === char
              ? "text-green-400"
              : "text-red-400 bg-red-900/30 underline";
        }

        return (
          <span key={index} className={className}>
            {char}
          </span>
        );
      })}
    </div>
  );
}

function TestArea({
  isTestActive,
  currentText,
  userInput,
  showResults,
  selectedDifficulty,
  inputRef,
  onTextClick,
  onInputChange,
  onStartTest,
  onRestart,
}) {
  return (
    <div className="mt-8 relative">
      {/* Background text - ONLY show when test is NOT active */}
      {!isTestActive && !showResults && (
        <div className="cursor-text  rounded-lg min-h-[400px] blur-md">
          <div className="text-2xl leading-relaxed font-mono text-gray-500">
            {SAMPLE_TEXTS[selectedDifficulty]}
          </div>
        </div>
      )}

      {/* Start button overlay */}
      {!isTestActive && !showResults && (
        <div className="absolute inset-0 flex flex-col items-center justify-center min-h-[400px]">
          <button
            onClick={onStartTest}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-4 rounded-lg text-xl transition-colors mb-4"
          >
            Start Typing Test
          </button>
          <p className="text-gray-400 text-lg">
            Or click the text and start typing
          </p>
        </div>
      )}

      {/* Active test - Shows the interactive text */}
      {isTestActive && !showResults && (
        <div onClick={onTextClick} className="rounded-lg min-h-[400px]">
          <TextRenderer currentText={currentText} userInput={userInput} />
          <input
            ref={inputRef}
            type="text"
            value={userInput}
            onChange={onInputChange}
            className="opacity-0 absolute -z-10"
            autoFocus
          />
        </div>
      )}
      {isTestActive && <RestartTest onRestart={onRestart} />}
    </div>
  );
}

TextRenderer.propTypes = {
  currentText: PropTypes.string.isRequired,
  userInput: PropTypes.string.isRequired,
};

TestArea.propTypes = {
  isTestActive: PropTypes.bool.isRequired,
  showResults: PropTypes.bool.isRequired,
  currentText: PropTypes.string.isRequired,
  userInput: PropTypes.string.isRequired,
  selectedDifficulty: PropTypes.string.isRequired,
  inputRef: PropTypes.oneOfType([
    PropTypes.func,
    PropTypes.shape({ current: PropTypes.instanceOf(Element) }),
  ]).isRequired,
  onTextClick: PropTypes.func.isRequired,
  onInputChange: PropTypes.func.isRequired,
  onStartTest: PropTypes.func.isRequired,
};

export default TestArea;
