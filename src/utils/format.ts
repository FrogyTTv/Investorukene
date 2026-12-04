export const formatKroner = (value: number) =>
  `${value > 0 ? "+" : ""}${value.toLocaleString("nb-NO")} kr`;

/** Text colour class for an amount: green when positive, red when negative. */
export const amountColor = (value: number) =>
  value > 0 ? "text-green" : value < 0 ? "text-red" : "text-text";

/** Capitalises only the first letter; CSS `capitalize` would do every word. */
export const capitalizeFirst = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);
