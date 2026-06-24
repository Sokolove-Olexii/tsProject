export type Operator = "+" | "-" | "*" | "/";

export const OPERATORS: Operator[] = ["+", "-", "*", "/"];

export const calculateMathResult = (
  n1: number,
  n2: number,
  operator: Operator,
): number => {
  switch (operator) {
    case "+":
      return n1 + n2;
    case "-":
      return n1 - n2;
    case "*":
      return n1 * n2;
    case "/":
      return n2 !== 0 ? n1 / n2 : NaN;
    default:
      return NaN;
  }
};
