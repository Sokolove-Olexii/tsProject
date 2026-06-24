import "./RandNumGame.scss";
import { useRandNumGame } from "../../hooks/useRandNumGame/useRandNumGame";
import CustomLine from "../../UI/CustomLine/CustomLine";
import CustomInput from "../../UI/CustomInput/CustomInput";

const RandNumGame = () => {
  const { guess, setGuess, resultColor, resultMessage, handleGuess } =
    useRandNumGame();

  return (
    <section className="game-section rand-num-game">
      <CustomLine />
      <h2 className="game-title">Вгадай число, яке загадав комп’ютер</h2>

      <div className="game-content rand-num-game-content">
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
              handleGuess();
            }}
          >
            <CustomInput
              type="number"
              placeholder="Введіть число"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              buttonType="submit"
              btnPadding="10px"
            />
          </form>

          <p className="result-text" style={{ color: resultColor }}>
            {resultMessage || "Введіть число"}
          </p>
      </div>
    </section>
  );
};

export default RandNumGame;
