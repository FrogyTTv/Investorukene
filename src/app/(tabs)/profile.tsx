import StyledScrollView from "@/components/styledScrollview";
import { TextH2, TextH4, TextP } from "@/components/textSystem";
import { TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { withUniwind } from "uniwind";

const StyledSafeAreaView = withUniwind(SafeAreaView);

const SETTINGS = [
  { label: "Språk", value: "Norsk" },
  { label: "Varsler", value: "Alle" },
];

export default function Profile() {
  return (
    <StyledSafeAreaView
      edges={["top", "left", "right"]}
      className="flex-1 bg-background"
    >
      <StyledScrollView stickyHeader={true}>
        <View className="pt-[10px] pb-[17px] bg-background">
          <TextH2>Profil</TextH2>
        </View>

        <View className="gap-[18px]">
          <View className="bg-surface items-center justify-center gap-3 h-[215px] py-8 px-6 rounded-[27px]">
            <View className="w-23 aspect-square bg-brand rounded-full" />
            <TextH4>Konto</TextH4>
          </View>

          <View className="gap-[8px]">
            <TextH4>Innstillinger</TextH4>
            {SETTINGS.map(({ label, value }) => (
              <TouchableOpacity
                key={label}
                activeOpacity={0.8}
                className="bg-surface flex-row items-center justify-between h-[61px] px-6 rounded-[17px]"
              >
                <TextP>{label}</TextP>
                <TextP className="text-text-muted">{value}</TextP>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </StyledScrollView>
    </StyledSafeAreaView>
  );
}
