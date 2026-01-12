import largeLogo from "../assets/images/logo-large.svg";
import smallLogo from "../assets/images/logo-small.svg";
import personalIcon from "../assets/images/icon-personal-best.svg";
import PropTypes from "prop-types";

function Header({ personalBest }) {
  return (
    <div className="flex items-center justify-between mb-16">
      <div>
        <img
          src={largeLogo}
          alt="large logo"
          className=" object-cover hidden md:block"
        />
        <img src={smallLogo} alt="small logo" className="md:hidden" />
      </div>
      <div className="flex items-center gap-2 ">
        <img src={personalIcon} alt="personal best" className="object-cover" />
        <p className="text-gray-400">
          personal best: <span className="text-white">{personalBest} WPM</span>
        </p>
      </div>
    </div>
  );
}
Header.propTypes = {
  personalBest: PropTypes.number.isRequired,
};
export default Header;
