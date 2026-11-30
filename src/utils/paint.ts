// Returns the CSS variable value, or the fallback when it is missing.
export function paint(value: string | number | undefined, fallback: string) {
  return typeof value === "string" && value.length > 0 ? value : fallback;
}
