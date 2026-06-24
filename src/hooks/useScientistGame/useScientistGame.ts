import { useState } from "react";
import INITIAL_SCIENTISTS, { type Scientist } from "../../data/scientistData";

export const useScientistGame = () => {
  const [visibleScientists, setVisibleScientists] =
    useState<Scientist[]>(INITIAL_SCIENTISTS);

  const resetScientists = () => {
    setVisibleScientists(INITIAL_SCIENTISTS);
  };

  const handle19thCentury = () => {
    setVisibleScientists(
      INITIAL_SCIENTISTS.filter((s) => s.born >= 1800 && s.born < 1900),
    );
  };

  const handleSortAlphabetically = () => {
    const sorted = [...INITIAL_SCIENTISTS].sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    setVisibleScientists(sorted);
  };

  const handleSortByAge = () => {
    const sorted = [...INITIAL_SCIENTISTS].sort((a, b) => {
      const ageA = a.dead - a.born;
      const ageB = b.dead - b.born;
      return ageB - ageA;
    });
    setVisibleScientists(sorted);
  };

  const handleLatestBorn = () => {
    const latest = INITIAL_SCIENTISTS.reduce((max, current) =>
      current.born > max.born ? current : max,
    );
    setVisibleScientists([latest]);
  };

  const handleEinsteinYear = () => {
    const einstein = INITIAL_SCIENTISTS.find(
      (s) => s.name === "Albert" && s.surname === "Einstein",
    );
    if (einstein) {
      alert(`Рік народження Albert Einstein: ${einstein.born}`);
    }
  };

  const handleSurnameC = () => {
    setVisibleScientists(
      INITIAL_SCIENTISTS.filter((s) => s.surname.startsWith("C")),
    );
  };

  const handleDeleteA = () => {
    setVisibleScientists(
      INITIAL_SCIENTISTS.filter((s) => !s.name.startsWith("A")),
    );
  };

  const handleLongestAndShortestLived = () => {
    const withAges = INITIAL_SCIENTISTS.map((s) => ({
      ...s,
      age: s.dead - s.born,
    }));
    const longest = withAges.reduce((max, current) =>
      current.age > max.age ? current : max,
    );
    const shortest = withAges.reduce((min, current) =>
      current.age < min.age ? current : min,
    );

    setVisibleScientists([
      INITIAL_SCIENTISTS.find((s) => s.id === longest.id)!,
      INITIAL_SCIENTISTS.find((s) => s.id === shortest.id)!,
    ]);
  };

  const handleMatchingInitials = () => {
    setVisibleScientists(
      INITIAL_SCIENTISTS.filter(
        (s) =>
          s.name.charAt(0).toLowerCase() === s.surname.charAt(0).toLowerCase(),
      ),
    );
  };

  return {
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
  };
};
