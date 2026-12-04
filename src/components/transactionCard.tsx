import type { Transaction } from "@/db/database";
import { amountColor, formatKroner } from "@/utils/format";
import { TouchableOpacity, View } from "react-native";
import { TextP } from "./textSystem";

type TransactionCardProps = {
  items: Transaction[];
  /** Makes every row tappable. */
  onPress?: (transaction: Transaction) => void;
};

/** A group of transactions in one card, with thin dividers between rows. */
export const TransactionCard = ({ items, onPress }: TransactionCardProps) => (
  <View className="bg-surface rounded-[17px] overflow-hidden">
    {items.map((transaction, index) => {
      const { id, amount, note } = transaction;
      return (
        <View key={id}>
          {index > 0 && <View className="h-[1px] ml-6 bg-background" />}
          <TouchableOpacity
            activeOpacity={0.6}
            disabled={!onPress}
            accessibilityRole={onPress ? "button" : undefined}
            onPress={() => onPress?.(transaction)}
            className="flex-row items-center justify-between h-[61px] px-6"
          >
            <TextP>{note ?? (amount < 0 ? "Uttak" : "Innskudd")}</TextP>
            <TextP className={`font-medium ${amountColor(amount)}`}>
              {formatKroner(amount)}
            </TextP>
          </TouchableOpacity>
        </View>
      );
    })}
  </View>
);

/** A single-row card for loading, error and empty states. */
export const MessageCard = ({
  text,
  isError,
}: {
  text: string;
  isError?: boolean;
}) => (
  <View className="bg-surface flex-row items-center h-[61px] px-6 rounded-[17px]">
    <TextP className={isError ? "text-red" : "text-text-muted"}>{text}</TextP>
  </View>
);
