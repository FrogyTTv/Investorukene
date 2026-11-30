import { TextPS } from "@/components/textSystem";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type ActionButtonProps = {
  icon: string;
  label: string;
  onPress?: () => void;
};

export const ActionButton = ({ icon, label, onPress }: ActionButtonProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.5}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      className="items-center gap-2"
    >
      <View className="bg-brand-wash" style={styles.circle}>
        <Text className="text-[20px] text-text">{icon}</Text>
      </View>
      <TextPS className="text-[12px]">{label}</TextPS>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  circle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
});
