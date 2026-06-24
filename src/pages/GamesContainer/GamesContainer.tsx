import "./GamesContainer.scss";
import YearGame from "../../components/YearGame/YearGame";
import RandNumGame from "../../components/RandNumGame/RandNumGame";
import RPSGame from "../../components/RPSGame/RPSGame";
import CalcGame from "../../components/CalcGame/CalcGame";
import FootballGame from "../../components/FootballGame/FootballGame";
import TimeGame from "../../components/TimeGame/TimeGame";
import MaxNumGame from "../../components/MaxNumGame/MaxNumGame";
import ScientistGame from "../../components/ScientistGame/ScientistGame";

const GamesContainer = () => {
  return (
    <section className="mainSec" id="interactive">
      <div className="mainDiv">
        <h1 className="title">Популярні інтерактивні ігри</h1>
        <div id="numeric"></div>
        <YearGame />
        <RandNumGame />
        <div id="gaming"></div>
        <RPSGame />
        <CalcGame />
        <TimeGame />
        <FootballGame />
        <MaxNumGame />
        <div id="informational"></div>
        <ScientistGame />
      </div>
    </section>
  );
};

export default GamesContainer;
