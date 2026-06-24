export const formatMinutesToTimeSpan = (totalMinutes: number): string => {
  if (isNaN(totalMinutes) || totalMinutes < 0) {
    return "Некоректне значення";
  }

  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const remainingMins = totalMinutes % 60;

  let resString = "";
  if (days > 0) resString += `${days} дн. `;
  if (hours > 0) resString += `${hours} год. `;

  resString += `${remainingMins} хв.`;

  return resString.trim();
};
