export type ViennaLocation =
  | "Schonbrunn Palace"
  | "Schonbrunn Zoo"
  | "St Stephens"
  | "Naschmarkt"
  | "National Library"
  | "Hotel";

export const getWhat3WordsUrl = (location: ViennaLocation): string => {
  const encodedWords = encodeURIComponent(getWhat3Words(location));
  return `https://what3words.com/${encodedWords}`;
};

const getWhat3Words = (location: ViennaLocation): string => {
  switch (location) {
    case "Schonbrunn Palace": {
      return "ropes.familiar.crisper";
    }
    case "Schonbrunn Zoo": {
      return "cowboys.youngest.analogy";
    }
    case "St Stephens": {
      return "stubble.feathers.guards";
    }
    case "Naschmarkt": {
      return "closets.audible.line";
    }
    case "National Library": {
      return "thorax.debating.altering";
    }
    case "Hotel": {
      return "rumbles.confined.deposits";
    }
  }
};
