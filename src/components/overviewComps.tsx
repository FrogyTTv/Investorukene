import { View } from "react-native";
import { TextP } from "./textSystem";

interface ProgressbarType {
  title: string;
  total: number;
  value: number;
}

const PercentageDisplay = ({ percentage }: any) => {
  return (
    <View className="bg-surface-raised rounded-full overflow-hidden">
      <View
        style={{ width: `${Number(percentage.toFixed(2))}%` }}
        className={`bg-brand rounded-full h-[15px]`}
      />
    </View>
  );
};

export const ProgressbarNum = ({ title, total, value }: ProgressbarType) => {
  const percentage = total > 0 ? (value / total) * 100 : 0;
  return (
    <View className="gap-2">
      <View className="flex-1 flex-row justify-between">
        <TextP>{title}</TextP>
        <View className="flex-row gap-2">
          <TextP>{value}</TextP>
          <TextP>/</TextP>
          <TextP>{total}</TextP>
        </View>
      </View>
      <PercentageDisplay percentage={percentage} />
    </View>
  );
};
export const ProgressbarPer = ({ title, total, value }: ProgressbarType) => {
  const percentage = total > 0 ? (value / total) * 100 : 0;
  return (
    <View className="gap-2">
      <View className="flex-1 flex-row justify-between">
        <TextP>{title}</TextP>
        <View className="flex-row gap-2">
          <TextP>{Number(percentage.toFixed(2))}%</TextP>
        </View>
      </View>
      <PercentageDisplay percentage={percentage} />
    </View>
  );
};
