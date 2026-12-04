import { useReload } from "@/hooks/useReload";
import { useFocusEffect, useIsFocused } from "expo-router";
import {
  Children,
  type ComponentRef,
  type ReactNode,
  useCallback,
  useRef,
  useState,
} from "react";
import { type ScrollView as RNScrollView, View } from "react-native";
import { RefreshControl, ScrollView } from "react-native-gesture-handler";
import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { useCSSVariable } from "uniwind";

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

type StyledScrollViewProps = {
  children: ReactNode;
  stickyHeader?: boolean;
  clipUnderHeader?: boolean;
  /** Moves the refresh spinner down, e.g. below the status bar when the content bleeds under it. */
  refreshOffset?: number;
};

const StyledScrollView = ({
  children,
  stickyHeader,
  clipUnderHeader,
  refreshOffset,
}: StyledScrollViewProps) => {
  const scrollViewRef = useRef<ComponentRef<typeof RNScrollView>>(null);

  const scrollToTop = useCallback(() => {
    scrollViewRef.current?.scrollTo({
      y: 0,
      animated: true,
    });
  }, []);

  useFocusEffect(scrollToTop);

  const { setIsReloading } = useReload();
  const spinner = useCSSVariable("--color-brand-wash");
  const spinnerColor = typeof spinner === "string" ? spinner : "#d6e1fc";
  const isFocused = useIsFocused();
  const [refreshing, setRefreshing] = useState(false);
  const refreshTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null); // Ref for the pending timeout, to be able to cancel it later.

  const onRefresh = useCallback(() => {
    if (refreshTimeoutRef.current !== null) {
      clearTimeout(refreshTimeoutRef.current);
    }
    setRefreshing(true);
    setIsReloading(true);
    refreshTimeoutRef.current = setTimeout(() => {
      setRefreshing(false);
      setIsReloading(false);
      refreshTimeoutRef.current = null;
    }, 1000);
  }, [setIsReloading]);

  // Pinned offset only counts positive scroll, so pull-to-refresh moves the header with the content.
  const pinnedOffset = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler((event) => {
    pinnedOffset.value = Math.max(0, event.contentOffset.y);
  });
  const pinnedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: pinnedOffset.value }],
  }));
  const counterPinnedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -pinnedOffset.value }],
  }));

  // Makes the spinner not show up if the screen is not focused.
  const refreshControl = (
    <RefreshControl
      refreshing={refreshing && isFocused}
      onRefresh={onRefresh}
      tintColor={spinnerColor}
      colors={[spinnerColor]}
      progressViewOffset={refreshOffset}
    />
  );

  const contentContainerStyle = {
    flexGrow: 1,
    paddingBottom: 100,
    paddingHorizontal: 24,
  };

  if (clipUnderHeader) {
    const [header, ...content] = Children.toArray(children);
    return (
      <AnimatedScrollView
        ref={scrollViewRef}
        style={{ flex: 1 }}
        contentContainerStyle={contentContainerStyle}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        refreshControl={refreshControl}
      >
        <Animated.View style={pinnedStyle}>
          {header}
          <View style={{ overflow: "hidden" }}>
            <Animated.View style={counterPinnedStyle}>{content}</Animated.View>
          </View>
        </Animated.View>
      </AnimatedScrollView>
    );
  }

  return (
    <ScrollView
      ref={scrollViewRef}
      style={{ flex: 1 }}
      contentContainerStyle={contentContainerStyle}
      stickyHeaderIndices={stickyHeader ? [0] : undefined}
      refreshControl={refreshControl}
    >
      {children}
    </ScrollView>
  );
};

export default StyledScrollView;
