import { PrimaryButton, SecondaryButton } from "@/components/buttons";
import {
  TextDisplay,
  TextH1,
  TextH3,
  TextP,
  TextPS,
} from "@/components/textSystem";
import { addTransaction } from "@/db/database";
import { useMonthlySavings } from "@/hooks/useMonthlySavings";
import { formatKroner } from "@/utils/format";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useRef, useState } from "react";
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
  const [saveFailed, setSaveFailed] = useState(false);
  const [saved, setSaved] = useState<number | null>(null);
  // Set synchronously, so a second tap is ignored before the next render.
  const savingRef = useRef(false);
  const [textColor, brandColor, backgroundColor] = useCSSVariable([
    "--color-text",
    "--color-brand",
    "--color-background",
  ]).map(String);

  // The date the next transaction is saved on. Read again in `startOver`,
  // so an entry made after midnight does not get the previous day's date.
  const [today, setToday] = useState(() => new Date());
  const { total, error, loading, reload } = useMonthlySavings(
    today.getFullYear(),
    today.getMonth(),
  );
  const monthName = today.toLocaleDateString("nb-NO", { month: "long" });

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
      // Keeps the digits that fit, so "00" still adds one zero at the limit.
      return next.slice(0, MAX_DIGITS);
    });
  };

  const clearDigits = () => {
    if (digits !== "") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setDigits("");
  };

  const setType = (withdrawal: boolean) => {
    if (withdrawal === isWithdrawal) return;
    Haptics.selectionAsync();
    setIsWithdrawal(withdrawal);
  };

  const save = async () => {
    if (amount === 0 || savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    setSaveFailed(false);
    try {
      await addTransaction(db, signedAmount, today);
    } catch (e) {
      console.warn("Could not save the transaction", e);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setSaveFailed(true);
      savingRef.current = false;
      setSaving(false);
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSaved(signedAmount);
    setSaving(false);
    // The screen keeps focus, so the month total has to be loaded again here.
    reload();
  };

  const startOver = () => {
    savingRef.current = false;
    setToday(new Date());
    setDigits("");
    setSaved(null);
  };

  const closeButton = (tint: string) => (
    <TouchableOpacity
      activeOpacity={0.5}
      accessibilityRole="button"
      accessibilityLabel="Lukk"
      onPress={() => router.back()}
      hitSlop={10}
      className="w-[44px] h-[44px] justify-center"
    >
      <SymbolView
        name={{ ios: "xmark", android: "close", web: "close" }}
        tintColor={tint}
        size={20}
      />
    </TouchableOpacity>
  );

  if (saved !== null) {
    const isDeposit = saved > 0;
    return (
      <StyledSafeAreaView
        edges={["top", "bottom", "left", "right"]}
        className="flex-1 bg-brand"
      >
        <StatusBar style="light" />
        <View className="flex-1 px-[24px]">
          <View className="pt-[10px]">{closeButton(backgroundColor)}</View>
          <View className="flex-1 gap-[18px] pt-[24px]">
            <View className="w-[64px] aspect-square rounded-full bg-background items-center justify-center">
              <SymbolView
                name={{ ios: "checkmark", android: "check", web: "check" }}
                tintColor={brandColor}
                size={30}
                weight="bold"
              />
            </View>
            <TextDisplay className="text-background">
              {isDeposit ? "Du la til" : "Du tok ut"}{" "}
              {Math.abs(saved).toLocaleString("nb-NO")} kr
            </TextDisplay>
          </View>
          <View className="gap-[10px] pb-[10px]">
            <SecondaryButton label="Registrer ny" onPress={startOver} onBrand />
            <PrimaryButton
              label="Ferdig"
              onPress={() => router.back()}
              onBrand
            />
          </View>
        </View>
      </StyledSafeAreaView>
    );
  }

  return (
    <StyledSafeAreaView
      edges={["top", "bottom", "left", "right"]}
      className="flex-1 bg-background"
    >
      <View className="flex-row items-center px-[24px] pt-[10px]">
        {closeButton(textColor)}
        <View className="flex-1 items-center">
          <TextP className="font-medium">Registrer beløp</TextP>
        </View>
        <View className="w-[44px]" />
      </View>

      <View className="items-center pt-[18px]">
        <View className="flex-row bg-surface rounded-full p-[4px]">
          {[
            { label: "Innskudd", withdrawal: false },
            { label: "Uttak", withdrawal: true },
          ].map(({ label, withdrawal }) => {
            const active = withdrawal === isWithdrawal;
            return (
              <TouchableOpacity
                key={label}
                activeOpacity={0.7}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                onPress={() => setType(withdrawal)}
                className={`h-[36px] px-[18px] rounded-full justify-center ${active ? "bg-background" : ""}`}
              >
                <TextPS
                  className={
                    active ? "font-medium text-text" : "text-text-muted"
                  }
                >
                  {label}
                </TextPS>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View className="flex-1 items-center justify-center gap-2 px-[24px]">
        <TextH1
          numberOfLines={1}
          adjustsFontSizeToFit
          className={amount === 0 ? "text-text-muted" : "text-text"}
        >
          {isWithdrawal && amount > 0 ? "−" : ""}
          {amount.toLocaleString("nb-NO")} kr
        </TextH1>
        <TextP className="text-text-muted">
          Spart i {monthName}: {loading || error ? "–" : formatKroner(total)}
        </TextP>
      </View>

      <View className="px-[24px] gap-[12px]">
        {saveFailed && (
          <TextPS className="text-red text-center">
            Kunne ikke lagre. Prøv igjen.
          </TextPS>
        )}
        <PrimaryButton
          label={isWithdrawal ? "Lagre uttak" : "Lagre innskudd"}
          onPress={save}
          disabled={amount === 0}
          loading={saving}
        />
        <View className="flex-row flex-wrap pb-[6px]">
          {KEYS.map((key) => (
            <TouchableOpacity
              key={key}
              activeOpacity={0.4}
              accessibilityRole="button"
              accessibilityLabel={key === "del" ? "Slett" : key}
              onPress={() => pressKey(key)}
              accessibilityHint={
                key === "del" ? "Hold inne for å tømme beløpet" : undefined
              }
              onLongPress={key === "del" ? clearDigits : undefined}
              className="w-1/3 h-[62px] items-center justify-center"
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
      </View>
    </StyledSafeAreaView>
  );
}
