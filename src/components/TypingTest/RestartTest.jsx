import restartIcon from "../../assets/images/icon-restart.svg";
function RestartTest({ onRestart }) {
  return (
    <div className="flex justify-center gap-4 border-t border-slate-700 border-t-2">
      <button
        className="bg-slate-600 text-white font-semibold px-8 py-4 rounded-lg text-xl transition-colors flex items-center mt-8
      gap-2"
        onClick={onRestart}
      >
        <span>Restart Test</span>
        <img src={restartIcon} alt="restart" className="w-5 h-5" />
      </button>
    </div>
  );
}

export default RestartTest;
