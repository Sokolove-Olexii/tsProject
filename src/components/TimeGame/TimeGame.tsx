import "./TimeGame.scss";
import { useTimeGame } from "../../hooks/useTimeGame/useTimeGame";
import CustomLine from "../../UI/CustomLine/CustomLine";
import CustomInput from "../../UI/CustomInput/CustomInput";

interface TitleGameProps {
  title?: string;
}

const TimeGame = ({ title = "Калькулятор часу" }: TitleGameProps) => {
  const { minutes, result, handleMinutesChange, handleConvert } = useTimeGame();

  return (
    <section className="game-section time-game">
      <CustomLine />
      <h2 className="game-title">{title}</h2>
      <div className="game-content time-game-content">
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            handleConvert();
          }}
        >
          <CustomInput
            type="number"
            placeholder="Введіть число"
            value={minutes}
            onChange={handleMinutesChange}
            buttonType="submit"
            btnPadding="12px 15px"
          />
        </form>
        <div className="divide"></div>
        <p className="result-text">{result || "Введіть час"}</p>
      </div>
    </section>
  );
};

export default TimeGame;
