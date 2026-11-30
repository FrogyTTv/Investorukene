import { View } from "react-native";
import { TextP } from "./textSystem";

interface StatusbarType {
  title: string;
  total: number;
  value: number;
}

const PercentageDisplay = ({ percentage }: any) => {
  return (
    <View className="bg-surface-raised rounded-full overflow-hidden">
      <View
        style={{ width: `${percentage.toPrecision(3)}%` }}
        className={`bg-brand rounded-full h-[20px]`}
      />
    </View>
  );
};

export const StatusbarNum = ({ title, total, value }: StatusbarType) => {
  const percentage = (value / total) * 100;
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
export const StatusbarPer = ({ title, total, value }: StatusbarType) => {
  const percentage = (value / total) * 100;
  return (
    <View className="gap-2">
      <View className="flex-1 flex-row justify-between">
        <TextP>{title}</TextP>
        <View className="flex-row gap-2">
          <TextP>{percentage.toPrecision(3)}%</TextP>
        </View>
      </View>
      <PercentageDisplay percentage={percentage} />
    </View>
  );
};
