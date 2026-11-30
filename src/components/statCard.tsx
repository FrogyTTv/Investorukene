import { TextP } from "@/components/textSystem";
import { StyleSheet, View } from "react-native";

type StatCardProps = {
  title: string;
  value: string;
};

export const StatCard = ({ title, value }: StatCardProps) => {
  return (
    <View className="bg-brand-wash" style={styles.card}>
      <TextP className="font-bold text-center">{title}</TextP>
      <TextP>{value}</TextP>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    height: 115,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 16,
  },
});
