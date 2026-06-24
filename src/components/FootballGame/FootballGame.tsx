import "./FootballGame.scss";
import CustomLine from "../../UI/CustomLine/CustomLine";
import footballIcon from "../../images/icons/football.svg";

const FootballGame = () => {
  return (
    <section className="game-section football-game">
      <CustomLine />

      <h2 className="game-title">Футбол</h2>
      <div className="game-content football-game-content">
        <div className="footballField">
          <img
            src={footballIcon}
            alt="football"
            className="footballField_ball"
            id="ball-svg"
          />
        </div>
      </div>
    </section>
  );
};

export default FootballGame;
