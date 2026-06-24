import type React from "react";
import "./CustomButton.scss";

interface CustomButtonProps {
  name?: string;
  onButtonClick?: () => void;
  buttonType?: "button";
}

const CustomButton: React.FC<CustomButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>> = ({
  name,
  onButtonClick,
  buttonType = "button",
  className = "",
  ...rest
}) => {
  return (
    <button
      type={buttonType}
      className={`pill-button ${className}`.trim()}
      onClick={onButtonClick}
      {...rest}
    >
      {name}
    </button>
  );
};
export default CustomButton;
