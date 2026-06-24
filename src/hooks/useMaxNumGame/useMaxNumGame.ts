import { useState } from "react";
import { defineMaxNumber } from "../../helpers/numbers/numbers.helpers";

export const useMaxNumGame = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [num3, setNum3] = useState("");

  const [resultText, setResultText] = useState(
    "Найбільше число, яке ви ввели - (число)",
  );
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleFindMax = () => {
    const result = defineMaxNumber(num1, num2, num3);
    setStatus(result.status);
    setResultText(result.message);
  };

  return {
    num1,
    setNum1,
    num2,
    setNum2,
    num3,
    setNum3,
    resultText,
    status,
    handleFindMax,
  };
};
