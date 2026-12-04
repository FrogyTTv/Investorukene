export const formatKroner = (value: number) =>
  `${value > 0 ? "+" : ""}${value.toLocaleString("nb-NO")} kr`;
