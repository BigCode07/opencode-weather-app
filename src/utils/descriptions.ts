const weatherDescriptions: Record<number, string> = {
  0: "Despejado",
  1: "Principalmente despejado",
  2: "Parcialmente nublado",
  3: "Nublado",
  45: "Niebla",
  48: "Niebla con escarcha",
  51: "Llovizna ligera",
  53: "Llovizna moderada",
  55: "Llovizna intensa",
  61: "Lluvia ligera",
  63: "Lluvia moderada",
  65: "Lluvia intensa",
  71: "Nevada ligera",
  73: "Nevada moderada",
  75: "Nevada intensa",
  80: "Chubascos ligeros",
  81: "Chubascos moderados",
  82: "Chubascos intensos",
  95: "Tormenta",
  96: "Tormenta con granizo",
  99: "Tormenta con granizo intenso",
};

const shortDescriptions: Record<number, string> = {
  0: "Despejado",
  1: "Despejado",
  2: "Parc. nublado",
  3: "Nublado",
  45: "Niebla",
  48: "Niebla",
  51: "Llovizna",
  53: "Llovizna",
  55: "Llovizna",
  61: "Lluvia",
  63: "Lluvia",
  65: "Lluvia",
  71: "Nieve",
  73: "Nieve",
  75: "Nieve",
  80: "Chubascos",
  81: "Chubascos",
  82: "Chubascos",
  95: "Tormenta",
  96: "Granizo",
  99: "Granizo",
};

export function getWeatherDescription(code: number): string {
  return weatherDescriptions[code] ?? `Código ${code}`;
}

export function getShortWeatherDescription(code: number): string {
  return shortDescriptions[code] ?? `Code ${code}`;
}
