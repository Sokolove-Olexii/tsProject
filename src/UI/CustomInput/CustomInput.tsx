import type { InputHTMLAttributes } from "react";
import sircleBtn from "../../images/icons/sircleBtn.svg";
import "./CustomInput.scss";

interface CustomInputProps extends InputHTMLAttributes<HTMLInputElement> {
  name?: string;
  onButtonClick?: () => void;
  buttonType?: "button" | "submit";
  btnPadding?: string;
  inpWidth?: string;
  paddingRight?: string;
  showButton?: boolean;
}

const CustomInput: React.FC<CustomInputProps> = ({
  name,
  onButtonClick,
  buttonType = "submit",
  btnPadding,
  inpWidth,
  paddingRight,
  showButton = true,
  className = "",
  ...rest
}) => {
  return (
    <div className="custom-input-wrapper">
      <input
        id={name}
        name={name}
        className={`custom-input ${className}`.trim()}
        style={{ width: inpWidth, paddingRight }}
        {...rest}
      />
      {showButton && (
        <button
          type={buttonType}
          className="custom-input-btn"
          onClick={onButtonClick}
          style={{ padding: btnPadding }}
        >
          <img src={sircleBtn} alt="Search button" />
        </button>
      )}
    </div>
  );
};

export default CustomInput;
