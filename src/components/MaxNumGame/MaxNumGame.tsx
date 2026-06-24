import "./MaxNumGame.scss";
import CustomLine from "../../UI/CustomLine/CustomLine";
import { useMaxNumGame } from "../../hooks/useMaxNumGame/useMaxNumGame";
import CustomInput from "../../UI/CustomInput/CustomInput";

const MaxNumGame = () => {
  const {
    num1,
    setNum1,
    num2,
    setNum2,
    num3,
    setNum3,
    resultText,
    status,
    handleFindMax,
  } = useMaxNumGame();

  const getResultColor = () => {
    if (status === "error") return "#990000";
    if (status === "success") return "#039900";
    return "inherit";
  };

  return (
    <section className="game-section max-num-game">
      <CustomLine />
      <h2 className="game-title">Введіть 3 числа</h2>
      <div className="game-content max-num-game-content">
        <div className="inputs-group">
          {[
            { value: num1, setter: setNum1 },
            { value: num2, setter: setNum2 },
            { value: num3, setter: setNum3 },
          ].map((item, index) => (
            <CustomInput
              key={index}
              type="number"
              placeholder="Введіть число"
              value={item.value}
              onChange={(e) => item.setter(e.target.value)}
              showButton={false}
              inpWidth="135px"
              paddingRight="20px"
            />
          ))}
        </div>
        <p
          className="result-text"
          onClick={handleFindMax}
          style={{ color: getResultColor() }}
        >
          {resultText}
        </p>
      </div>
    </section>
  );
};

export default MaxNumGame;
