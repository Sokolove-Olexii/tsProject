import { useState } from "react";
import { getRandomInt } from "../../helpers/random/random.helpers";

export const useRandNumGame = () => {
  const [guess, setGuess] = useState("");
  const [resultMessage, setResultMessage] = useState("");
  const [resultColor, setResultColor] = useState("");

  const handleGuess = () => {
    if (!guess) {
      setResultMessage("Будь ласка, введіть число");
      setResultColor("#990000");
      return;
    }

    const userNum = parseInt(guess, 10);
    const pcNum = getRandomInt(1, 10);

    if (userNum === pcNum) {
      setResultMessage(`Вітаю, ви вгадали число! (${pcNum})`);
      setResultColor("#039900");
    } else {
      setResultMessage(`Ви не вгадали. Комп'ютер загадав: ${pcNum}`);
      setResultColor("#990000");
    }
  };

  return {
    guess,
    setGuess,
    resultMessage,
    resultColor,
    handleGuess,
  };
};
