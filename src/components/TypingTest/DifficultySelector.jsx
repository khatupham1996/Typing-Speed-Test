import { useDropdown } from "../../hooks/useDropdown";
import { DIFFICULTIES, MODES } from "../../constants/sampleTexts";
import PropTypes from "prop-types";

function DropdownButton({ value, options, onChange, disabled = false }) {
  const { isOpen, toggle, close, dropdownRef } = useDropdown();

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <button
        onClick={toggle}
        disabled={disabled}
        className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg flex items-center justify-center border border-gray-700"
      >
        <span className="text-lg">{value}</span>
        <svg
          className={`w-4 h-4 ml-2 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 18 12"
        >
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            d="M1 1l8 8 8-8"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 w-full bg-slate-800 rounded-lg overflow-hidden z-10 border border-gray-700">
          {options.map((item) => (
            <button
              key={item}
              onClick={() => {
                onChange(item);
                close();
              }}
              className={`w-full px-4 py-3 text-left flex items-center gap-3 hover:bg-slate-700 transition-colors ${
                value === item ? "text-white" : "text-gray-400"
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  value === item ? "border-blue-500" : "border-gray-500"
                }`}
              >
                {value === item && (
                  <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                )}
              </span>
              <span>{item}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function InlineSelector({ label, value, options, onChange, disabled = false }) {
  return (
    <div className="flex items-center gap-4">
      <p className="text-gray-400">{label}:</p>
      {options.map((item) => (
        <button
          key={item}
          onClick={() => onChange(item)}
          disabled={disabled}
          className={`${
            value === item
              ? " flex border px-3 py-1 rounded-lg border-blue-500 text-blue-400"
              : "text-white"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function DifficultySelector({
  selectedDifficulty,
  selectedMode,
  onDifficultyChange,
  onModeChange,
  disabled = false,
}) {
  return (
    <>
      {/* Desktop view */}
      <div className="hidden md:flex items-center gap-8">
        <InlineSelector
          label="Difficulty"
          value={selectedDifficulty}
          options={DIFFICULTIES}
          onChange={onDifficultyChange}
          disabled={disabled}
        />
        <InlineSelector
          label="Mode"
          value={selectedMode}
          options={MODES}
          onChange={onModeChange}
          disabled={disabled}
        />
      </div>

      {/* Mobile view */}
      <div className="flex md:hidden flex-row gap-3 w-full">
        <DropdownButton
          label="Difficulty"
          value={selectedDifficulty}
          options={DIFFICULTIES}
          onChange={onDifficultyChange}
          disabled={disabled}
        />
        <DropdownButton
          label="Mode"
          value={selectedMode}
          options={MODES}
          onChange={onModeChange}
          disabled={disabled}
        />
      </div>
    </>
  );
}
// PropTypes for DropdownButton
DropdownButton.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired, // Changed from number to string
  options: PropTypes.arrayOf(PropTypes.string).isRequired,
  onChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};
// PropTypes for InlineSelector
InlineSelector.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(PropTypes.string).isRequired,
  onChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};
// PropTypes for DifficultySelector
DifficultySelector.propTypes = {
  selectedDifficulty: PropTypes.string.isRequired,
  selectedMode: PropTypes.string.isRequired,
  onDifficultyChange: PropTypes.func.isRequired,
  onModeChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool, // Remove .isRequired since it has a default value
};

export default DifficultySelector;
