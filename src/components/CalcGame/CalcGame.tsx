import "./CalcGame.scss";
import CustomLine from "../../UI/CustomLine/CustomLine";
import CustomInput from "../../UI/CustomInput/CustomInput";
import { useCalcGame } from "../../hooks/useCalcGame/useCalcGame";
import OperatorButton from "../../UI/CustomCalcBtn/CustomCalcBtn";
import { OPERATORS } from "../../helpers/calculator/calculator.helpers";

const CalcGame = () => {
  const {
    num1,
    setNum1,
    num2,
    setNum2,
    operator,
    setOperator,
    result,
    handleCalculate,
  } = useCalcGame();

  return (
    <section className="game-section calc-game">
      <CustomLine />
      <h2 className="game-title">Калькулятор</h2>

      <div className="game-content calc-game-content">
        <div className="calculator">
          <CustomInput
            type="number"
            placeholder="Введіть число"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            showButton={false}
            inpWidth="135px"
            paddingRight="0px"
          />
          <div className="options">
            {OPERATORS.map((op) => (
              <OperatorButton
                key={op}
                sign={op}
                isActive={operator === op}
                onClick={(selectedOp) => setOperator(selectedOp)}
              />
            ))}
          </div>

          <input
            className="input"
            placeholder="Введіть число"
            type="number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
          />
          <button
            type="button"
            className="btn equal-btn"
            onClick={handleCalculate}
          >
            =
          </button>
          <input
            className="input-result"
            placeholder="Результат"
            type="text"
            readOnly
            value={result}
          />
        </div>
      </div>
    </section>
  );
};

export default CalcGame;
