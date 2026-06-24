import "./ScientistGame.scss";
import INITIAL_SCIENTISTS from "../../data/scientistData";
import { useScientistGame } from "../../hooks/useScientistGame/useScientistGame";
import CustomLine from "../../UI/CustomLine/CustomLine";
import CustomButton from "../../UI/CustomButton/CustomButton";

const ScientistGame = () => {
  const {
    visibleScientists,
    resetScientists,
    handle19thCentury,
    handleSortAlphabetically,
    handleSortByAge,
    handleLatestBorn,
    handleEinsteinYear,
    handleSurnameC,
    handleDeleteA,
    handleLongestAndShortestLived,
    handleMatchingInitials,
  } = useScientistGame();

  const buttonsConfig = [
    {
      id: 1,
      name: "Які вчені народилися в 19 ст.",
      handler: handle19thCentury,
    },
    {
      id: 2,
      name: "Знайти рік народження Albert Einshtein",
      handler: handleEinsteinYear,
    },
    {
      id: 3,
      name: "Відсортувати вчених за алфавітом",
      handler: handleSortAlphabetically,
    },
    {
      id: 4,
      name: 'Знайти вчених, прізвища яких починаються на літеру "С"',
      handler: handleSurnameC,
    },
    {
      id: 5,
      name: "Відсортувати вчених за кількістю прожитих років",
      handler: handleSortByAge,
    },
    {
      id: 6,
      name: 'Видалити всіх вчених, ім\'я яких починається на "А"',
      handler: handleDeleteA,
    },
    {
      id: 7,
      name: "Знайти вченого, який народився найпізніше",
      handler: handleLatestBorn,
    },
    {
      id: 8,
      name: "Знайти вченого, який прожив найдовше і вченого, який прожив найменше",
      handler: handleLongestAndShortestLived,
    },
    {
      id: 9,
      name: "Знайти вчених, в яких співпадають перші літери імені і прізвища",
      handler: handleMatchingInitials,
    },
  ];

  return (
    <section className="game-section scientist-game">
      <CustomLine />
      <h2 className="game-title">Обери вченого/их</h2>

      <div className="scientists-grid">
        {visibleScientists.map((scientist) => (
          <div key={scientist.id} className="scientist-card">
            <p className="scientist-name">
              {scientist.name} <br /> {scientist.surname}
            </p>
            <p className="scientist-years">
              {scientist.born}-{scientist.dead}
            </p>
          </div>
        ))}
      </div>

      <div className="buttons-container">
        {buttonsConfig.map((btn) => (
          <CustomButton
            key={btn.id}
            name={btn.name}
            onButtonClick={btn.handler}
          />
        ))}

        {visibleScientists.length !== INITIAL_SCIENTISTS.length && (
          <CustomButton
            name="Скинути фільтри"
            onButtonClick={resetScientists}
            className="reset"
          />
        )}
      </div>
    </section>
  );
};

export default ScientistGame;
