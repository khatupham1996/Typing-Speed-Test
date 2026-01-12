import { useState } from "react";
import { useTypingTest } from "../../hooks/useTypingTest";
import { StatsDisplay } from "./StatsDisplay";
import DifficultySelector from "./DifficultySelector";
import TestArea from "./TestArea";
import ResultsModal from "./ResultsModal";
import PropTypes from "prop-types";

function TypingTest({ onWpmChange, onTestComplete }) {
  // Add onTestComplete prop
  const [selectedDifficulty, setSelectedDifficulty] = useState("Easy");
  const [selectedMode, setSelectedMode] = useState("Time(60s)");

  const {
    isTestActive,
    currentText,
    userInput,
    timeLeft,
    wpm,
    accuracy,
    correctChars,
    totalChars,
    previousWpm,
    showResults,
    finalWpm,
    finalAccuracy,
    inputRef,
    startTest,
    handleTextClick,
    handleInputChange,
    formatTime,
  } = useTypingTest(selectedDifficulty, onWpmChange, onTestComplete); // Pass onTestComplete

  return (
    <>
      {!showResults && (
        <>
          <div className="flex justify-between sm:flex-col items-center md:items-start md:flex-col lg:flex-row mb-auto">
            <StatsDisplay
              wpm={wpm}
              accuracy={accuracy}
              timeLeft={timeLeft}
              formatTime={formatTime}
              isMobile={true}
            />
            <StatsDisplay
              wpm={wpm}
              accuracy={accuracy}
              timeLeft={timeLeft}
              formatTime={formatTime}
              isMobile={false}
            />
            <DifficultySelector
              selectedDifficulty={selectedDifficulty}
              selectedMode={selectedMode}
              onDifficultyChange={setSelectedDifficulty}
              onModeChange={setSelectedMode}
              disabled={isTestActive}
            />
          </div>

          <div className="border-b-2 border-gray-800 my-4"></div>
        </>
      )}

      <div className="relative">
        <TestArea
          isTestActive={isTestActive}
          currentText={currentText}
          userInput={userInput}
          selectedDifficulty={selectedDifficulty}
          showResults={showResults}
          inputRef={inputRef}
          onTextClick={handleTextClick}
          onInputChange={handleInputChange}
          onStartTest={startTest}
          onRestart={startTest}
        />

        {showResults && (
          <ResultsModal
            previousWpm={previousWpm}
            finalWpm={finalWpm}
            finalAccuracy={finalAccuracy}
            correctChars={correctChars}
            totalChars={totalChars}
            onRestart={startTest}
          />
        )}
      </div>
    </>
  );
}

TypingTest.propTypes = {
  onWpmChange: PropTypes.func.isRequired,
  onTestComplete: PropTypes.func.isRequired, // Add PropType
};

export default TypingTest;
