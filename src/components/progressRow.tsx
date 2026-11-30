import { TextP } from "@/components/textSystem";
import { View } from "react-native";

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
      <View className="h-[10px] rounded-full bg-track overflow-hidden">
        <View className="h-full rounded-full bg-brand" style={{ width }} />
      </View>
    </View>
  );
};
