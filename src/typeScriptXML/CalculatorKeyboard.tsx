import React from "react";
import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import { Trash2, Delete } from "lucide-react-native";
import { useTheme } from "@/src/typeScriptXML/colorScripts";

interface CalculatorKeyboardProps {
  style?: StyleProp<ViewStyle>;
  onKeyPress?: (key: string) => void;
}

const KEYS: string[][] = [
  ["(", ")", "÷", "×"],
  ["7", "8", "9", "-"],
  ["4", "5", "6", "+"],
  ["1", "2", "3", "="],
  ["0", ".", "AC", "C"],
];

export const CalculatorKeyboard = ({
  style,
  onKeyPress,
}: CalculatorKeyboardProps) => {
  const { theme } = useTheme();

  const renderKey = (key: string) => {
    if (key === "AC") return <Trash2 size={24} color={theme.text} />;
    if (key === "C") return <Delete size={24} color={theme.text} />;
    return <Text style={[styles.keyText, { color: theme.text }]}>{key}</Text>;
  };

  return (
    <View style={[styles.container, style]}>
      {KEYS.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((key) => (
            <Pressable
              key={key}
              style={({ pressed }) => [
                styles.key,
                { opacity: pressed ? 0.4 : 1 },
              ]}
              onPress={() => onKeyPress?.(key)}
            >
              {renderKey(key)}
            </Pressable>
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 8,
    paddingBottom: 12,
  },
  row: {
    flex: 1,
    flexDirection: "row",
  },
  key: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
  },
  keyText: {
    fontSize: 28,
    fontWeight: "400",
  },
});