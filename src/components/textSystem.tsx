import { type PropsWithChildren } from "react";
import { Text, type StyleProp, type TextStyle } from "react-native";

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
      className={`text-[64px] text-text font-bold ${className}`}
      style={style}
      numberOfLines={numberOfLines}
      adjustsFontSizeToFit={adjustsFontSizeToFit}
    >
      {children}
    </Text>
  );
};
export const TextH2 = ({ children, className = "", style }: TextSlotProps) => {
  // Page Title
  return (
    <Text
      className={`text-[32px] text-text font-medium ${className}`}
      style={style}
    >
      {children}
    </Text>
  );
};
export const TextH3L = ({ children, className = "", style }: TextSlotProps) => {
  // Bigger Section Title
  return (
    <Text className={`text-[28px] text-text ${className}`} style={style}>
      {children}
    </Text>
  );
};
export const TextH3 = ({ children, className = "", style }: TextSlotProps) => {
  // Section Title
  return (
    <Text className={`text-[24px] text-text ${className}`} style={style}>
      {children}
    </Text>
  );
};
export const TextH4 = ({ children, className = "", style }: TextSlotProps) => {
  return (
    // Small Paragraph Subtitle
    <Text
      className={`text-[22px] text-text font-medium ${className}`}
      style={style}
    >
      {children}
    </Text>
  );
};

export const TextPL = ({ children, className = "", style }: TextSlotProps) => {
  // className="text-gray-500"
  return (
    <Text className={`text-[18px] text-text ${className}`} style={style}>
      {children}
    </Text>
  );
};
export const TextP = ({ children, className = "", style }: TextSlotProps) => {
  // className="text-gray-500"
  return (
    <Text className={`text-[16px] text-text ${className}`} style={style}>
      {children}
    </Text>
  );
};
export const TextPS = ({ children, className = "", style }: TextSlotProps) => {
  return (
    <Text className={`text-[14px] text-text ${className}`} style={style}>
      {children}
    </Text>
  );
};
