import { ActivityIndicator, TouchableOpacity } from "react-native";
import { useCSSVariable } from "uniwind";
import { TextP } from "./textSystem";

type ButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
};

const BASE = "h-[56px] rounded-full items-center justify-center";

/** The main action on a screen: a black pill. */
export const PrimaryButton = ({
  label,
  onPress,
  disabled,
  loading,
}: ButtonProps) => {
  const spinner = String(useCSSVariable("--color-background"));
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      disabled={disabled || loading}
      onPress={onPress}
      className={`${BASE} bg-text ${disabled ? "opacity-30" : ""}`}
    >
      {loading ? (
        <ActivityIndicator color={spinner} />
      ) : (
        <TextP className="font-medium text-background">{label}</TextP>
      )}
    </TouchableOpacity>
  );
};

/** A secondary action next to or above a primary one: a light grey pill. */
export const SecondaryButton = ({ label, onPress, disabled }: ButtonProps) => (
  <TouchableOpacity
    activeOpacity={0.6}
    accessibilityRole="button"
    accessibilityState={{ disabled }}
    disabled={disabled}
    onPress={onPress}
    className={`${BASE} bg-surface ${disabled ? "opacity-30" : ""}`}
  >
    <TextP className="font-medium">{label}</TextP>
  </TouchableOpacity>
);
