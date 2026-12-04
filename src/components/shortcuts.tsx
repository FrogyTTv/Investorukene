import { router } from "expo-router";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { TouchableOpacity, View } from "react-native";
import { useCSSVariable } from "uniwind";
import { TextPS } from "./textSystem";

type Shortcut = {
  label: string;
  icon: SymbolViewProps["name"];
  onPress?: () => void;
};

const SHORTCUTS: Shortcut[] = [
  {
    label: "Legg til",
    icon: { ios: "plus", android: "add", web: "add" },
    onPress: () => router.push("/screens/register"),
  },
  {
    label: "Budsjett",
    icon: { ios: "chart.pie", android: "pie_chart", web: "pie_chart" },
  },
  {
    label: "Aktivitet",
    icon: {
      ios: "arrow.up.arrow.down",
      android: "swap_vert",
      web: "swap_vert",
    },
    onPress: () => router.navigate("/explore"),
  },
];

export const Shortcuts = () => {
  const textColor = String(useCSSVariable("--color-text"));

  return (
    <View className="flex-row justify-evenly">
      {SHORTCUTS.map(({ label, icon, onPress }) => (
        <TouchableOpacity
          key={label}
          activeOpacity={0.5}
          accessibilityRole="button"
          accessibilityLabel={label}
          onPress={onPress}
          className="items-center gap-[10px]"
        >
          <View className="w-[61px] aspect-square rounded-full bg-surface items-center justify-center">
            <SymbolView
              name={icon}
              tintColor={textColor}
              size={22}
              weight="light"
            />
          </View>
          <TextPS>{label}</TextPS>
        </TouchableOpacity>
      ))}
    </View>
  );
};
