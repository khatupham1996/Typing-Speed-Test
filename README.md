# Typing Speed Test

This is a solution to the [Typing Speed Test challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/typing-speed-test). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Start the typing test by clicking a button or immediately typing
- See real-time WPM (Words Per Minute), accuracy, and time remaining statistics
- Complete the test and see final results
- See different result screens for beating personal best vs. regular completion
- Have their personal best score saved and displayed across sessions
- Choose between Easy, Medium, and Hard difficulty levels
- Restart the test at any time

### Screenshot

![Screen](image.png)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [TailwindCSS](https://tailwindcss.com/) - For styles
- localStorage API - For persistent data storage
- PropTypes - For type checking

### What I learned

This project was an excellent opportunity to practice complex state management in React and work with real-time calculations. Here are some key learnings

1. Using useRef to capture final values

One challenge was ensuring the final WPM and accuracy values were captured correctly when the timer ended. Using refs solved this elegantly:

const wpmRef = useRef(0);
const accuracyRef = useRef(100);

useEffect(() => {
wpmRef.current = wpm;
accuracyRef.current = accuracy;
}, [wpm, accuracy]);

const finishTest = () => {
setFinalWpm(wpmRef.current);
setFinalAccuracy(accuracyRef.current);
};

2. Real-time WPM calculation
   Implementing the WPM calculation taught me about the standard formula (words = characters / 5):
   const minutes = (60 - timeLeft) / 60;
   const wordsTyped = correctChars / 5;
   const calculatedWpm = minutes > 0 ? Math.round(wordsTyped / minutes) : 0;
3. Character-by-character validation
   Creating visual feedback for each typed character required careful state management:
   {currentText.split("").map((char, index) => {
   let className = "text-gray-500";

if (index < userInput.length) {
className = userInput[index] === char
? "text-green-400"
: "text-red-400 bg-red-900/30 underline";
}

return <span key={index} className={className}>{char}</span>;
})}

4. Custom hooks for separation of concerns
   I created three custom hooks to organize the logic:
   useTypingTest - Handles all typing test logic and state
   usePersonalBest - Manages localStorage persistence for high scores
   useDropdown - Provides reusable dropdown functionality with click-outside detection

5. Conditional personal best updates
   Learning to update the personal best only when the test completes (not during typing) required careful coordination between components:
   // In usePersonalBest.js
   useEffect(() => {
   if (isTestComplete && currentWpm > personalBest && currentWpm > 0) {
   setPersonalBest(currentWpm);
   localStorage.setItem("personalBest", currentWpm.toString());
   }
   }, [isTestComplete, currentWpm, personalBest]);

### Continued development

Areas I want to continue focusing on in future projects:
Performance optimization: Exploring React.memo and useMemo for expensive calculations
Testing: Adding unit tests with Jest and React Testing Library
Accessibility: Improving keyboard navigation and screen reader support
Animation: Adding smooth transitions with Framer Motion
TypeScript: Migrating from PropTypes to TypeScript for better type safety

## Author

- Frontend Mentor - [@khatupham1996](https://www.frontendmentor.io/profile/khatupham1996)
