import React from "react";
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { Menu, RotateCcwClock } from "lucide-react-native";
import { useTheme } from "@/src/typeScript/colorScripts";

interface NavigationBarProps {
  style?: StyleProp<ViewStyle>;
  onPressMenu?: () => void;
  onPressHistory?: () => void;
}

export const NavigationBar = ({
  style,
  onPressMenu,
  onPressHistory,
}: NavigationBarProps) => {
  const { theme } = useTheme();

  return (
    // Outer container: 1.5× wider than before (64 → 96)
    <View style={[styles.navigationBarContainer, style]}>
      <View
        style={[
          styles.navigationBar,
          { backgroundColor: theme.popupBg },
        ]}
      >
        {/* Menu button (☰) — opens the main menu bubble */}
        <Pressable
          style={({ pressed }) => [
            styles.menuButton,
            { opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={onPressMenu}
          hitSlop={8}
        >
          <Menu size={34} color={theme.text} />
        </Pressable>

        {/* History button (↺) — opens the history bubble */}
        <Pressable
          style={({ pressed }) => [
            styles.menuButton,
            { opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={onPressHistory}
          hitSlop={8}
        >
          <RotateCcwClock size={34} color={theme.text} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  navigationBarContainer: {
    // 1.5× the original 64px width
    width: 96,
    paddingVertical: 8,
    paddingHorizontal: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  navigationBar: {
    flex: 1,
    width: "100%",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-around",
    // 1.5× the original 32px radius (keeps the pill shape)
    borderRadius: 48,
    // 1.5× the original 12px vertical padding
    paddingVertical: 18,
  },
  menuButton: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    // 1.5× the original 12px vertical padding
    paddingVertical: 18,
  },
});