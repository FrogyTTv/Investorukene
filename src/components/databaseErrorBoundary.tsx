import { Component, type ErrorInfo, type ReactNode } from "react";
import { TouchableOpacity, View } from "react-native";
import { TextH4, TextP } from "./textSystem";

type Props = {
  children: ReactNode;
  /** Shown under the heading on the retry screen. */
  message: string;
  /** Prefix for the logged error. */
  logLabel: string;
};
type State = { failed: boolean; attempt: number };

/** Shows a retry screen when anything below it throws during render. */
class RetryErrorBoundary extends Component<Props, State> {
  state: State = { failed: false, attempt: 0 };

  static getDerivedStateFromError(): Partial<State> {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(this.props.logLabel, error, info.componentStack);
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
            {this.props.message}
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

/**
 * Catches a failed database open or migration (SQLiteProvider rethrows it),
 * so the app shows a retry screen instead of crashing on every launch.
 * Wrap SQLiteProvider's children in AppErrorBoundary, so only database
 * errors reach this one.
 */
export const DatabaseErrorBoundary = ({
  children,
}: {
  children: ReactNode;
}) => (
  <RetryErrorBoundary
    message="Kunne ikke åpne databasen."
    logLabel="Could not open the database"
  >
    {children}
  </RetryErrorBoundary>
);

/** Catches render errors in the app itself, below the database provider. */
export const AppErrorBoundary = ({ children }: { children: ReactNode }) => (
  <RetryErrorBoundary
    message="Appen støtte på en uventet feil."
    logLabel="Unexpected render error"
  >
    {children}
  </RetryErrorBoundary>
);
