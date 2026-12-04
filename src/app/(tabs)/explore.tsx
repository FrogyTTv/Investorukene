import StyledScrollView from "@/components/styledScrollview";
import { TextH2 } from "@/components/textSystem";
import { TransactionLog } from "@/components/transactionLog";
import { guardedPress } from "@/utils/pressGuard";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { withUniwind } from "uniwind";

const StyledSafeAreaView = withUniwind(SafeAreaView);

export default function Explore() {
  return (
    <StyledSafeAreaView
      edges={["top", "left", "right"]}
      className="flex-1 bg-background"
    >
      <StyledScrollView stickyHeader={true}>
        <View className="pt-[10px] pb-[17px] bg-background">
          <TextH2>Aktivitet</TextH2>
        </View>
        <View className="gap-[18px]">
          <TouchableOpacity
            activeOpacity={0.5}
            accessibilityRole="button"
            accessibilityLabel="Registrer beløp"
            onPress={() => guardedPress(() => router.push("/screens/register"))}
            className="bg-brand items-center justify-center h-[155px] py-8 px-6 rounded-[27px]"
          >
            <View className="w-9 aspect-square rounded-full justify-center items-center">
              <Text className="text-[25px] text-background">+</Text>
              {/* Add text like Legg til... */}
            </View>
          </TouchableOpacity>
          <TransactionLog />
        </View>
      </StyledScrollView>
    </StyledSafeAreaView>
  );
}
