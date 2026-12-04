import { type PropsWithChildren } from "react";
import { Text, type StyleProp, type TextStyle } from "react-native";

// Tailwind sorts same-property utilities alphabetically, so a default
// `text-text` would beat a caller's `text-red`. Only add it when the caller
// hasn't picked a colour from the palette.
const PALETTE_COLOR =
  /(^|\s)text-(text|red|green|brand|background|surface|nav|border)(-[\w-]+)?(?=\s|$)/;
const withDefaultColor = (className: string) =>
  PALETTE_COLOR.test(className) ? className : `text-text ${className}`;

type TextSlotProps = PropsWithChildren<{
  className?: string;
  style?: StyleProp<TextStyle>;
}>;

type TextH1Props = TextSlotProps & {
  numberOfLines?: number;
  /** Shrinks the text to fit its lines (iOS and Android). */
  adjustsFontSizeToFit?: boolean;
};

export const TextH1 = ({
  children,
  className = "",
  style,
  numberOfLines,
  adjustsFontSizeToFit,
}: TextH1Props) => {
  // Gigantic Title
  return (
    <Text
      className={`text-[64px] font-bold ${withDefaultColor(className)}`}
      style={style}
      numberOfLines={numberOfLines}
      adjustsFontSizeToFit={adjustsFontSizeToFit}
    >
      {children}
    </Text>
  );
};
export const TextDisplay = ({
  children,
  className = "",
  style,
}: TextSlotProps) => {
  // Large amount at the top of a screen
  return (
    <Text
      className={`text-[44px] font-bold ${withDefaultColor(className)}`}
      style={style}
      numberOfLines={1}
      adjustsFontSizeToFit
    >
      {children}
    </Text>
  );
};
export const TextH2 = ({ children, className = "", style }: TextSlotProps) => {
  // Page Title
  return (
    <Text
      className={`text-[32px] font-medium ${withDefaultColor(className)}`}
      style={style}
    >
      {children}
    </Text>
  );
};
export const TextH3L = ({ children, className = "", style }: TextSlotProps) => {
  // Bigger Section Title
  return (
    <Text
      className={`text-[28px] ${withDefaultColor(className)}`}
      style={style}
    >
      {children}
    </Text>
  );
};
export const TextH3 = ({ children, className = "", style }: TextSlotProps) => {
  // Section Title
  return (
    <Text
      className={`text-[24px] ${withDefaultColor(className)}`}
      style={style}
    >
      {children}
    </Text>
  );
};
export const TextH4 = ({ children, className = "", style }: TextSlotProps) => {
  return (
    // Small Paragraph Subtitle
    <Text
      className={`text-[22px] font-medium ${withDefaultColor(className)}`}
      style={style}
    >
      {children}
    </Text>
  );
};

export const TextPL = ({ children, className = "", style }: TextSlotProps) => {
  // className="text-gray-500"
  return (
    <Text
      className={`text-[18px] ${withDefaultColor(className)}`}
      style={style}
    >
      {children}
    </Text>
  );
};
export const TextP = ({ children, className = "", style }: TextSlotProps) => {
  // className="text-gray-500"
  return (
    <Text
      className={`text-[16px] ${withDefaultColor(className)}`}
      style={style}
    >
      {children}
    </Text>
  );
};
export const TextPS = ({ children, className = "", style }: TextSlotProps) => {
  return (
    <Text
      className={`text-[14px] ${withDefaultColor(className)}`}
      style={style}
    >
      {children}
    </Text>
  );
};
