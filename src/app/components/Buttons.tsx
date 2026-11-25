import { useTheme } from "@/src/app/providers/ColorProvider";
import { Menu, RotateCcwClock } from "lucide-react-native";
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from "react-native";

interface ButtonsProps {
  style?: StyleProp<ViewStyle>;
  onPressMenu?: () => void;
  onPressHistory?: () => void;
}

export const MenuButton = ({
  style,
  onPressMenu,
}: ButtonsProps) => {
  const { theme } = useTheme();
  return (<View
    style={[
      styles.buttonContainer,
      { backgroundColor: theme.popupBg },
      style
    ]}
  >
    {/* Menu button (☰) — opens the main menu bubble */}
    <Pressable
      style={({ pressed }) => [
        styles.Button,
        { opacity: pressed ? 0.7 : 1 },
      ]}
      onPress={onPressMenu}
      hitSlop={8}
    >
      <Menu size={30} color={theme.text} />
    </Pressable>
  </View>
  )
}

export const HistoryButton = ({
  style,
  onPressHistory,
}: ButtonsProps) => {
  const { theme } = useTheme();
  return (
    <View
      style={[
        styles.buttonContainer,
        { backgroundColor: theme.popupBg },
        style
      ]}
    >
      {/* History button (↺) — opens the history bubble */}
      <Pressable
        style={({ pressed }) => [
          styles.Button,
          { opacity: pressed ? 0.7 : 1 },
        ]}
        onPress={onPressHistory}
        hitSlop={8}
      >
        <RotateCcwClock size={30} color={theme.text} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    borderRadius: 100,
    height: 50,
    width: 50,
  },
  Button: {
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    width: "100%",
  },
});