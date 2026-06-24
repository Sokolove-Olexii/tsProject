import "./YearGame.scss";
import { useYearGame } from "../../hooks/useYearGame/useYearGame";
import CustomLine from "../../UI/CustomLine/CustomLine";
import CustomInput from "../../UI/CustomInput/CustomInput";

interface YearGameProps {
  title?: string;
}

const YearGame = ({
  title = "Перевір в який рік ти народився",
}: YearGameProps) => {
  const { year, setYear, resultMessage, handleCheckYear } = useYearGame();

  return (
    <section className="game-section year-game">
      <CustomLine />
      <h2 className="game-title">{title}</h2>
      <div className="game-content year-game-content">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCheckYear();
          }}
          className="form"
        >
          <CustomInput
            type="number"
            placeholder="Введіть рік народження"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            onButtonClick={handleCheckYear}
            buttonType="button"
            btnPadding="12px 15px"
            inpWidth="250px"
          />
        </form>
        <p className="result-text">{resultMessage || "Введіть рік"}</p>
      </div>
    </section>
  );
};

export default YearGame;
