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
    <View style={[styles.navigationBarContainer, style]}>
      <View
        style={[
          styles.navigationBar,
          { backgroundColor: theme.popupBg },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.menuButton,
            { opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={onPressMenu}
          hitSlop={8}
        >
          <Menu size={28} color={theme.text} />
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.menuButton,
            { opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={onPressHistory}
          hitSlop={8}
        >
          <RotateCcwClock size={28} color={theme.text} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  navigationBarContainer: {
    width: 64,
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
    borderRadius: 32,
    paddingVertical: 12,
  },
  menuButton: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
  },
});