import { Component, type ErrorInfo, type ReactNode } from "react";
import { TouchableOpacity, View } from "react-native";
import { TextH4, TextP } from "./textSystem";

type Props = { children: ReactNode };
type State = { failed: boolean; attempt: number };

/**
 * Catches a failed database open or migration (SQLiteProvider rethrows it),
 * so the app shows a retry screen instead of crashing on every launch.
 */
export class DatabaseErrorBoundary extends Component<Props, State> {
  state: State = { failed: false, attempt: 0 };

  static getDerivedStateFromError(): Partial<State> {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Could not open the database", error, info.componentStack);
  }

  retry = () => {
    // A new key remounts the provider, which opens the database again.
    this.setState(({ attempt }) => ({ failed: false, attempt: attempt + 1 }));
  };

  render() {
    if (this.state.failed) {
      return (
        <View className="flex-1 bg-background items-center justify-center gap-4 px-6">
          <TextH4>Noe gikk galt</TextH4>
          <TextP className="text-text-muted text-center">
            Kunne ikke åpne databasen.
          </TextP>
          <TouchableOpacity
            activeOpacity={0.5}
            accessibilityRole="button"
            onPress={this.retry}
            className="bg-surface px-6 py-3 rounded-[17px]"
          >
            <TextP>Prøv igjen</TextP>
          </TouchableOpacity>
        </View>
      );
    }
    return (
      <View key={this.state.attempt} style={{ flex: 1 }}>
        {this.props.children}
      </View>
    );
  }
}
