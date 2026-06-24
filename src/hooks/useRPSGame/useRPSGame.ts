import { useState } from "react";

export const useRPSGame = () => {
  const [userScore, setUserScore] = useState(0);
  const [pcScore, setPcScore] = useState(0);
  const [resultMessage, setResultMessage] = useState("");
  const [resultColor, setResultColor] = useState("");
  const [pcMessage, setPcMessage] = useState("Варіант комп’ютера");

  const choices = ["камінь", "ножиці", "папір"];

  const handlePlay = (userChoice: string) => {
    const pcChoice = choices[Math.floor(Math.random() * choices.length)];
    setPcMessage(`Комп'ютер обрав: ${pcChoice}`);

    if (userChoice === pcChoice) {
      setResultMessage("Нічия!");
      setResultColor("#000");
    } else if (
      (userChoice === "камінь" && pcChoice === "ножиці") ||
      (userChoice === "ножиці" && pcChoice === "папір") ||
      (userChoice === "папір" && pcChoice === "камінь")
    ) {
      setResultMessage("Ви виграли раунд!");
      setResultColor("#039900");
      setUserScore((prev) => prev + 1);
    } else {
      setResultMessage("Комп'ютер виграв раунд!");
      setResultColor("#990000");
      setPcScore((prev) => prev + 1);
    }
  };

  return {
    userScore,
    setUserScore,
    pcScore,
    setPcScore,
    resultMessage,
    setResultMessage,
    resultColor,
    setResultColor,
    pcMessage,
    setPcMessage,
    handlePlay,
  };
};
