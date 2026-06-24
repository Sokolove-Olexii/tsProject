export const defineMaxNumber = (num1: string, num2: string, num3: string) => {
  if (
    !num1 ||
    !num2 ||
    !num3 ||
    isNaN(Number(num1)) ||
    isNaN(Number(num2)) ||
    isNaN(Number(num3))
  ) {
    return {
      status: "error" as const,
      message: "Будь ласка, введіть правильні числа!",
    };
  }

  const max = Math.max(parseFloat(num1), parseFloat(num2), parseFloat(num3));
  return {
    status: "success" as const,
    message: `Найбільше число, яке ви ввели - (${max})`,
  };
};
