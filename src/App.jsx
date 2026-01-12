import { useState } from "react";
import Header from "./components/Header";
import TypingTest from "./components/TypingTest/TypingTest";
import { usePersonalBest } from "./hooks/usePersonalBest";

function App() {
  const [wpm, setWpm] = useState(0);
  const [isTestComplete, setIsTestComplete] = useState(false);
  const personalBest = usePersonalBest(wpm, isTestComplete);

  return (
    <div className="min-h-screen">
      <div className="py-8 md:px-28 px-8 max-w-full sm:mx-auto bg-slate-950 min-h-[1200px]">
        <Header personalBest={personalBest} />
        <TypingTest onWpmChange={setWpm} onTestComplete={setIsTestComplete} />
      </div>
    </div>
  );
}

export default App;
