import { useState } from "react";
import { isLeapYear } from "../../helpers/date/date.helpers";

export const useYearGame = () => {
  const [year, setYear] = useState<string>("");
  const [resultMessage, setResultMessage] = useState<string>("");
  const [resultColor, setResultColor] = useState<string>("");

  const handleCheckYear = () => {
    if (!year) {
      setResultMessage("Ви не заповнили поле");
      setResultColor("#990000");
      return;
    }

    const yearValue = Number(year);

    if (isLeapYear(yearValue)) {
      setResultMessage("Ви народилися у високосний рік!");
      setResultColor("#039900");
    } else {
      setResultMessage("Ви народилися у невисокосний рік!");
      setResultColor("#990000");
    }
  };

  return {
    year,
    setYear,
    resultMessage,
    resultColor,
    handleCheckYear,
  };
};
