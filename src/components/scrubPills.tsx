import * as Haptics from "expo-haptics";
import { useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
  type TextStyle,
} from "react-native";
import {
  Gesture,
  GestureDetector,
  Pressable,
} from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

export const PILL_HEIGHT = 51;
export const PILL_RADIUS = 500;
export const PILL_SPRING = { damping: 22, stiffness: 280, mass: 0.7 };

type ScrubPillsProps = {
  items: string[];
  index: number;
  onIndexChange: (index: number) => void;
  trackColor: string;
  pillColor: string;
  textColor: string;
  activeTextColor: string;
  height?: number;
  radius?: number;
  fontSize?: number;
  fontWeight?: TextStyle["fontWeight"];
  onPress?: () => void;
};

function LabelRow({
  items,
  color,
  fontSize,
  fontWeight,
  height,
}: {
  items: string[];
  color: string;
  fontSize: number;
  fontWeight: TextStyle["fontWeight"];
  height: number;
}) {
  return (
    <View style={[styles.labelRow, { height }]}>
      {items.map((label, index) => (
        <View key={`${label}-${index}`} style={styles.labelCell}>
          <Text
            style={[styles.label, { color, fontSize, fontWeight }]}
            numberOfLines={1}
          >
            {label}
          </Text>
        </View>
      ))}
    </View>
  );
}

export function ScrubPills({
  items,
  index,
  onIndexChange,
  trackColor,
  pillColor,
  textColor,
  activeTextColor,
  height = PILL_HEIGHT,
  radius = PILL_RADIUS,
  fontSize = 16,
  fontWeight = "400",
  onPress,
}: ScrubPillsProps) {
  const count = items.length;

  const tabWidth = useSharedValue(0);
  const tabCount = useSharedValue(count);
  const pillX = useSharedValue(0);
  const startX = useSharedValue(0);
  const lastIndex = useSharedValue(index);
  const isScrubbing = useSharedValue(false);

  const firePress = () => {
    onPress?.();
  };

  const notifyIndex = (nextIndex: number) => {
    if (index === nextIndex) return;
    onIndexChange(nextIndex);
  };

  useEffect(() => {
    tabCount.set(count);
  }, [count, tabCount]);

  useEffect(() => {
    lastIndex.set(index);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy); //Adds haptic on each change
    if (!isScrubbing.get() && tabWidth.get() > 0) {
      pillX.set(withSpring(index * tabWidth.get(), PILL_SPRING));
    }
  }, [index, isScrubbing, lastIndex, pillX, tabWidth]);

  const onTrackLayout = (e: LayoutChangeEvent) => {
    const nextWidth = count > 0 ? e.nativeEvent.layout.width / count : 0;
    tabWidth.set(nextWidth);
    if (!isScrubbing.get()) {
      pillX.set(index * nextWidth);
    }
  };

  const snapTo = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(count - 1, nextIndex));
    lastIndex.set(clamped);
    if (tabWidth.get() > 0) {
      pillX.set(withSpring(clamped * tabWidth.get(), PILL_SPRING));
    }
    notifyIndex(clamped);
  };

  const pan = Gesture.Pan()
    .activeOffsetX([-8, 8])
    .failOffsetY([-16, 16])
    .onStart(() => {
      isScrubbing.set(true);
      startX.set(pillX.get());
      runOnJS(firePress)();
    })
    .onUpdate((event) => {
      const width = tabWidth.get();
      const total = tabCount.get();
      if (width === 0 || total === 0) return;

      const max = width * (total - 1);
      const nextX = Math.min(
        Math.max(startX.get() + event.translationX, 0),
        max,
      );
      pillX.set(nextX);

      const nextIndex = Math.round(nextX / width);
      if (nextIndex !== lastIndex.get()) {
        lastIndex.set(nextIndex);
        runOnJS(notifyIndex)(nextIndex);
      }
    })
    .onEnd(() => {
      const width = tabWidth.get();
      if (width === 0) return;

      const nextIndex = Math.round(pillX.get() / width);
      pillX.set(withSpring(nextIndex * width, PILL_SPRING));
      lastIndex.set(nextIndex);
      runOnJS(notifyIndex)(nextIndex);
    })
    .onFinalize(() => {
      isScrubbing.set(false);
    });

  const pillStyle = useAnimatedStyle(() => ({
    width: tabWidth.get(),
    opacity: tabWidth.get() === 0 ? 0 : 1,
    transform: [{ translateX: pillX.get() }],
  }));

  const invertedRowStyle = useAnimatedStyle(() => ({
    width: tabWidth.get() * tabCount.get(),
    transform: [{ translateX: -pillX.get() }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <View
        collapsable={false}
        onLayout={onTrackLayout}
        style={[
          styles.track,
          { height, borderRadius: radius, backgroundColor: trackColor },
        ]}
      >
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          <LabelRow
            items={items}
            color={textColor}
            fontSize={fontSize}
            fontWeight={fontWeight}
            height={height}
          />
        </View>

        <Animated.View
          pointerEvents="none"
          style={[
            styles.pill,
            { height, borderRadius: radius, backgroundColor: pillColor },
            pillStyle,
          ]}
        >
          <Animated.View style={invertedRowStyle}>
            <LabelRow
              items={items}
              color={activeTextColor}
              fontSize={fontSize}
              fontWeight={fontWeight}
              height={height}
            />
          </Animated.View>
        </Animated.View>

        {items.map((label, itemIndex) => (
          <Pressable
            key={`${label}-${itemIndex}`}
            accessibilityRole="tab"
            accessibilityState={{ selected: index === itemIndex }}
            accessibilityLabel={label}
            onPress={() => {
              snapTo(itemIndex);
              firePress();
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy); // Adds haptic on click
            }}
            style={styles.hit}
          />
        ))}
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: "row",
    overflow: "hidden",
  },
  pill: {
    position: "absolute",
    left: 0,
    top: 0,
    overflow: "hidden",
  },
  labelRow: {
    flexDirection: "row",
    width: "100%",
  },
  labelCell: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    textAlign: "center",
  },
  hit: {
    flex: 1,
    zIndex: 1,
  },
});
