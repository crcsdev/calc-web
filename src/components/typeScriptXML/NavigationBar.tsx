import { useTheme } from "@/src/components/typeScriptXML/ColorScripts";
import { Menu, RotateCcwClock } from "lucide-react-native";
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from "react-native";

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
        {/* History button (↺) — opens the history bubble */}
        <Pressable
          style={({ pressed }) => [
            styles.menuButton,
            { opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={onPressHistory}
          hitSlop={8}
        >
          <RotateCcwClock size={30} color={theme.text} />
        </Pressable>
        {/* Menu button (☰) — opens the main menu bubble */}
        <Pressable
          style={({ pressed }) => [
            styles.menuButton,
            { opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={onPressMenu}
          hitSlop={8}
        >
          <Menu size={30} color={theme.text} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  navigationBarContainer: {
    height: 60,
    width: '100%',
    paddingVertical: 8,
    paddingHorizontal: 8,
    alignItems: "flex-end",
    justifyContent: "center",
  },
  navigationBar: {
    flex: 1,
    width: 150,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    borderRadius: 100,
    paddingVertical: 12,
  },
  menuButton: {
    flex: 1,
    height: '100%',
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
  },
});