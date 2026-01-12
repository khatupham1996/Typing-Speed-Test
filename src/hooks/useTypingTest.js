import { useState, useEffect, useRef } from "react";
import { SAMPLE_TEXTS } from "../constants/sampleTexts";

export function useTypingTest(selectedDifficulty, onWpmChange, onTestComplete) {
  // Add onTestComplete
  const [isTestActive, setIsTestActive] = useState(false);
  const [isTestStarted, setIsTestStarted] = useState(false);
  const [currentText, setCurrentText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [correctChars, setCorrectChars] = useState(0);
  const [totalChars, setTotalChars] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [finalWpm, setFinalWpm] = useState(0);
  const [finalAccuracy, setFinalAccuracy] = useState(0);
  const [previousWpm, setPreviousWpm] = useState(0);

  const inputRef = useRef(null);
  const wpmRef = useRef(0);
  const accuracyRef = useRef(100);

  // Load previous WPM from localStorage on mount
  useEffect(() => {
    const savedBest = localStorage.getItem("personalBest");
    if (savedBest) {
      setPreviousWpm(parseInt(savedBest));
    }
  }, []);

  // Update refs when values change
  useEffect(() => {
    wpmRef.current = wpm;
    accuracyRef.current = accuracy;
  }, [wpm, accuracy]);

  // Notify parent component of WPM changes
  useEffect(() => {
    if (onWpmChange) {
      onWpmChange(wpm);
    }
  }, [wpm, onWpmChange]);

  // Timer effect
  useEffect(() => {
    let interval;
    if (isTestStarted && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            finishTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTestStarted, timeLeft]);

  // Calculate WPM and accuracy
  useEffect(() => {
    if (totalChars > 0) {
      const minutes = (60 - timeLeft) / 60;
      const wordsTyped = correctChars / 5;
      const calculatedWpm = minutes > 0 ? Math.round(wordsTyped / minutes) : 0;
      setWpm(calculatedWpm);

      const calculatedAccuracy = Math.round((correctChars / totalChars) * 100);
      setAccuracy(calculatedAccuracy);
    }
  }, [correctChars, totalChars, timeLeft]);

  const startTest = () => {
    setIsTestActive(true);
    setIsTestStarted(false);
    setUserInput("");
    setWpm(0);
    setTimeLeft(60);
    setAccuracy(100);
    setCorrectChars(0);
    setTotalChars(0);
    setShowResults(false);
    setCurrentText(SAMPLE_TEXTS[selectedDifficulty]);

    // Reset test complete flag when starting new test
    if (onTestComplete) {
      onTestComplete(false);
    }

    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const finishTest = () => {
    setIsTestStarted(false);
    setIsTestActive(false);
    setFinalWpm(wpmRef.current);
    setFinalAccuracy(accuracyRef.current);
    setShowResults(true);

    // Notify that test is complete
    if (onTestComplete) {
      onTestComplete(true);
    }

    // Update previousWpm for next test
    const savedBest = localStorage.getItem("personalBest");
    if (savedBest) {
      setPreviousWpm(parseInt(savedBest));
    }
  };

  const handleTextClick = () => {
    if (!isTestActive) {
      startTest();
    } else {
      inputRef.current?.focus();
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;

    if (!isTestStarted && value.length > 0) {
      setIsTestStarted(true);
    }

    setUserInput(value);
    setTotalChars(value.length);

    let correct = 0;
    for (let i = 0; i < value.length; i++) {
      if (value[i] === currentText[i]) {
        correct++;
      }
    }
    setCorrectChars(correct);

    // Check if user finished typing
    if (value.length >= currentText.length) {
      finishTest();
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return {
    // State
    isTestActive,
    isTestStarted,
    currentText,
    userInput,
    timeLeft,
    wpm,
    accuracy,
    correctChars,
    totalChars,
    showResults,
    finalWpm,
    finalAccuracy,
    previousWpm,
    inputRef,
    // Methods
    startTest,
    handleTextClick,
    handleInputChange,
    formatTime,
  };
}
