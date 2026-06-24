import { useState } from "react";
import type { ChangeEvent } from "react";
import { formatMinutesToTimeSpan } from "../../helpers/time/time.helpers";

export const useTimeGame = () => {
  const [minutes, setMinutes] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const handleConvert = () => {
    if (!minutes) {
      setResult("Введіть хвилини");
      return;
    }

    const mins = parseInt(minutes, 10);
    const formattedTime = formatMinutesToTimeSpan(mins);
    setResult(formattedTime);
  };

  const handleMinutesChange = (e: ChangeEvent<HTMLInputElement>) => {
    setMinutes(e.target.value);
    setResult(null);
  };

  return {
    minutes,
    result,
    handleMinutesChange,
    handleConvert,
  };
};
