import { TextP } from "@/components/textSystem";
import { StyleSheet, View } from "react-native";

type ProgressRowProps = {
  label: string;
  value: string;
  progress: number; // From 0 to 1.
};

export const ProgressRow = ({ label, value, progress }: ProgressRowProps) => {
  const width = `${Math.min(Math.max(progress, 0), 1) * 100}%` as const;

  return (
    <View className="gap-2">
      <View className="flex-row justify-between">
        <TextP>{label}</TextP>
        <TextP>{value}</TextP>
      </View>
      <View style={styles.track}>
        <View className="h-full rounded-full bg-brand" style={{ width }} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    height: 10,
    borderRadius: 999,
    backgroundColor: "#d4d4d8", // Grey track from the home design.
    overflow: "hidden",
  },
});
