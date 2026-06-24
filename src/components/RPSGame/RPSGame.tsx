import "./RSPGame.scss";
import { useRPSGame } from "../../hooks/useRPSGame/useRPSGame";
import CustomLine from "../../UI/CustomLine/CustomLine";
import stoneIcon from "../../images/icons/stone.svg";
import scissorsIcon from "../../images/icons/scissors.svg";
import paperIcon from "../../images/icons/paper.svg";

const RPSGame = () => {
  const {
    userScore,
    pcScore,
    resultMessage,
    resultColor,
    pcMessage,
    handlePlay,
  } = useRPSGame();

  return (
    <section className="game-section rps-game">
      <CustomLine />
      <h2 className="game-title">Камінь - ножиці - папір</h2>

      <div className="game-content rps-game-content">
        <div className="center-div">
          <div className="choices">
            <button className="choice-btn" onClick={() => handlePlay("камінь")}>
              <img src={stoneIcon} alt="rock" />
            </button>
            <button className="choice-btn" onClick={() => handlePlay("ножиці")}>
              <img src={scissorsIcon} alt="scissors" />
            </button>
            <button className="choice-btn" onClick={() => handlePlay("папір")}>
              <img src={paperIcon} alt="paper" />
            </button>
          </div>

          <p className="result" style={{ color: resultColor }}>
            {resultMessage}
          </p>

          <div className="pc-result-div">{pcMessage}</div>
        </div>

        <div className="score-div">
          <p className="score-text">
            Рахунок: <br />
            Комп'ютер - {pcScore} <br />
            Ви - {userScore}
          </p>
        </div>
      </div>
    </section>
  );
};

export default RPSGame;
