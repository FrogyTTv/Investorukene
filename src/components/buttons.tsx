import { ActivityIndicator, TouchableOpacity } from "react-native";
import { useCSSVariable } from "uniwind";
import { TextP } from "./textSystem";

type ButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  /** Inverts the colours for use on a brand-coloured background. */
  onBrand?: boolean;
};

const BASE = "h-[56px] rounded-full items-center justify-center";

/** The main action on a screen: a brand blue pill. */
export const PrimaryButton = ({
  label,
  onPress,
  disabled,
  loading,
  onBrand,
}: ButtonProps) => {
  const [brand, background] = useCSSVariable([
    "--color-brand",
    "--color-background",
  ]).map(String);
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      disabled={disabled || loading}
      onPress={onPress}
      className={`${BASE} ${onBrand ? "bg-background" : "bg-brand"} ${disabled ? "opacity-30" : ""}`}
    >
      {loading ? (
        <ActivityIndicator color={onBrand ? brand : background} />
      ) : (
        <TextP
          className={`font-medium ${onBrand ? "text-brand" : "text-background"}`}
        >
          {label}
        </TextP>
      )}
    </TouchableOpacity>
  );
};

/** A secondary action next to or above a primary one: a light grey pill. */
export const SecondaryButton = ({
  label,
  onPress,
  disabled,
  onBrand,
}: ButtonProps) => (
  <TouchableOpacity
    activeOpacity={0.6}
    accessibilityRole="button"
    accessibilityState={{ disabled }}
    disabled={disabled}
    onPress={onPress}
    className={`${BASE} ${onBrand ? "" : "bg-surface"} ${disabled ? "opacity-30" : ""}`}
    style={{
      backgroundColor: onBrand ? "rgba(255, 255, 255, 0.16)" : undefined,
    }}
  >
    <TextP className={`font-medium ${onBrand ? "text-background" : ""}`}>
      {label}
    </TextP>
  </TouchableOpacity>
);
