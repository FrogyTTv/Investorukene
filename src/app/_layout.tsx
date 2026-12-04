import {
  AppErrorBoundary,
  DatabaseErrorBoundary,
} from "@/components/databaseErrorBoundary";
import { DATABASE_NAME, migrateDbIfNeeded } from "@/db/database";
import { ReloadProvider } from "@/hooks/useReload";
import "../global.css";

import { DefaultTheme, Stack, ThemeProvider, type Theme } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaListener } from "react-native-safe-area-context";
import { Uniwind } from "uniwind";

const navigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#fbfef9",
    card: "#fbfef9",
    text: "#191923",
    border: "#d3e0c4",
    primary: "#1a261a",
  },
};

const { background: backgroundColor, text: textColor } = navigationTheme.colors;

export default function RootLayout() {
  return (
    <DatabaseErrorBoundary>
      <SQLiteProvider databaseName={DATABASE_NAME} onInit={migrateDbIfNeeded}>
        <AppErrorBoundary>
          <ReloadProvider>
            <GestureHandlerRootView style={{ flex: 1, backgroundColor }}>
              <StatusBar style="dark" />
              <SafeAreaListener
                onChange={({ insets }) => {
                  Uniwind.updateInsets(insets);
                }}
              >
                <ThemeProvider value={navigationTheme}>
                  <Stack
                    screenOptions={{
                      headerStyle: { backgroundColor },
                      headerTintColor: textColor,
                      headerTitleStyle: { color: textColor },
                      headerShadowVisible: false,
                      contentStyle: { backgroundColor },
                    }}
                  >
                    <Stack.Screen
                      name="(tabs)"
                      options={{ headerShown: false }}
                    />
                    <Stack.Screen
                      name="screens/details"
                      options={{
                        title: "Detaljer",
                        headerBackTitle: "Tilbake",
                      }}
                    />
                    <Stack.Screen
                      name="screens/day"
                      options={{ title: "Dag", headerBackTitle: "Tilbake" }}
                    />
                    <Stack.Screen
                      name="screens/register"
                      options={{ headerShown: false, presentation: "modal" }}
                    />
                  </Stack>
                </ThemeProvider>
              </SafeAreaListener>
            </GestureHandlerRootView>
          </ReloadProvider>
        </AppErrorBoundary>
      </SQLiteProvider>
    </DatabaseErrorBoundary>
  );
}
