import { calculateMathResult } from "../../helpers/calculator/calculator.helpers";
import type { Operator } from "../../helpers/calculator/calculator.helpers";
import { useState } from "react";

export const useCalcGame = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operator, setOperator] = useState<Operator>("+");
  const [result, setResult] = useState("");

  const handleCalculate = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setResult("Виникла помилка");
      return;
    }

    const res = calculateMathResult(n1, n2, operator);

    setResult(isNaN(res) ? "Помилка" : res.toString());
  };

  return {
    num1,
    setNum1,
    num2,
    setNum2,
    operator,
    setOperator,
    result,
    handleCalculate,
  };
};
