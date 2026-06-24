import type React from "react";
import type { Operator } from "../../helpers/calculator/calculator.helpers";

import "./CustomCalcBtn.scss";

interface OperatorButtonProps {
  sign: Operator;
  isActive: boolean;
  onClick: (sign: Operator) => void;
}

const OperatorButton: React.FC<OperatorButtonProps> = ({
  sign,
  isActive,
  onClick,
}) => {
  return (
    <button
      type="button"
      className={`custom-calc-btn ${isActive ? "active" : ""}`}
      onClick={() => onClick(sign)}
    >
      {sign}
    </button>
  );
};

export default OperatorButton;
