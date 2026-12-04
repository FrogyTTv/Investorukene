import { TextH1, TextH3, TextP, TextPS } from "@/components/textSystem";
import { addTransaction } from "@/db/database";
import { useMonthlySavings } from "@/hooks/useMonthlySavings";
import { formatKroner } from "@/utils/format";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCSSVariable, withUniwind } from "uniwind";

const StyledSafeAreaView = withUniwind(SafeAreaView);

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "00", "0", "del"];
const MAX_DIGITS = 7;

export default function Register() {
  const db = useSQLiteContext();
  const [digits, setDigits] = useState("");
  const [isWithdrawal, setIsWithdrawal] = useState(false);
  const [saving, setSaving] = useState(false);
  const textColor = String(useCSSVariable("--color-text"));

  const today = new Date();
  const { total } = useMonthlySavings(today.getFullYear(), today.getMonth());
  const monthName = today.toLocaleDateString("nb-NO", { month: "long" });
  const dateLabel = today.toLocaleDateString("nb-NO", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const amount = Number(digits || "0");
  const signedAmount = isWithdrawal ? -amount : amount;

  const pressKey = (key: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (key === "del") {
      setDigits((d) => d.slice(0, -1));
      return;
    }
    setDigits((d) => {
      const next = (d + key).replace(/^0+/, "");
      return next.length > MAX_DIGITS ? d : next;
    });
  };

  const save = async () => {
    if (amount === 0 || saving) return;
    setSaving(true);
    await addTransaction(db, signedAmount);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  };

  return (
    <StyledSafeAreaView
      edges={["top", "bottom", "left", "right"]}
      className="flex-1 bg-background"
    >
      <View className="flex-row items-center justify-center px-[24px] pt-[10px] pb-[17px]">
        <TouchableOpacity
          activeOpacity={0.5}
          accessibilityRole="button"
          accessibilityLabel="Tilbake"
          onPress={() => router.back()}
          className="absolute left-[24px] top-[10px] w-[51px] aspect-square rounded-full bg-surface items-center justify-center"
        >
          <SymbolView
            name={{
              ios: "chevron.left",
              android: "arrow_back_ios_new",
              web: "arrow_back_ios_new",
            }}
            tintColor={textColor}
            size={18}
          />
        </TouchableOpacity>
        <View className="h-[51px] justify-center">
          <TextP className="font-medium">Registrer beløp</TextP>
        </View>
      </View>

      <View className="flex-row gap-2 px-[24px] py-[14px] border-y border-border">
        <TextP className="text-text-muted">Dato:</TextP>
        <TextP className="font-medium capitalize">{dateLabel}</TextP>
      </View>

      <View className="flex-1 items-center justify-center gap-2 px-[24px]">
        <TextH1
          className={isWithdrawal && amount > 0 ? "text-red" : "text-text"}
        >
          {isWithdrawal && amount > 0 ? "−" : ""}
          {amount.toLocaleString("nb-NO")} kr
        </TextH1>
        <TouchableOpacity
          activeOpacity={0.5}
          accessibilityRole="button"
          accessibilityLabel="Bytt mellom innskudd og uttak"
          onPress={() => {
            Haptics.selectionAsync();
            setIsWithdrawal((w) => !w);
          }}
          className="flex-row items-center gap-2 py-1 px-3"
        >
          <TextP>{isWithdrawal ? "Uttak" : "Innskudd"}</TextP>
          <SymbolView
            name={{
              ios: "arrow.up.arrow.down",
              android: "swap_vert",
              web: "swap_vert",
            }}
            tintColor={textColor}
            size={16}
          />
        </TouchableOpacity>
      </View>

      <View className="px-[24px] gap-[8px]">
        <View className="flex-row items-center gap-3 py-[8px]">
          <View className="w-[40px] aspect-square rounded-full bg-brand" />
          <View className="flex-1">
            <TextP className="font-medium">{formatKroner(total)}</TextP>
            <TextPS className="text-text-muted">Spart i {monthName}</TextPS>
          </View>
          <TouchableOpacity
            activeOpacity={0.5}
            onPress={() => setDigits("")}
            className="bg-surface rounded-full px-[18px] h-[40px] justify-center"
          >
            <TextP>Tøm</TextP>
          </TouchableOpacity>
        </View>

        <View className="flex-row flex-wrap">
          {KEYS.map((key) => (
            <TouchableOpacity
              key={key}
              activeOpacity={0.4}
              accessibilityRole="button"
              accessibilityLabel={key === "del" ? "Slett" : key}
              onPress={() => pressKey(key)}
              className="w-1/3 h-[64px] items-center justify-center"
            >
              {key === "del" ? (
                <SymbolView
                  name={{
                    ios: "delete.left",
                    android: "backspace",
                    web: "backspace",
                  }}
                  tintColor={textColor}
                  size={24}
                />
              ) : (
                <TextH3 className="font-medium">{key}</TextH3>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          disabled={amount === 0 || saving}
          onPress={save}
          className={`bg-brand rounded-full h-[51px] items-center justify-center mt-[8px] mb-[10px] ${amount === 0 ? "opacity-40" : ""}`}
        >
          <TextP className="font-medium text-background">Lagre</TextP>
        </TouchableOpacity>
      </View>
    </StyledSafeAreaView>
  );
}
