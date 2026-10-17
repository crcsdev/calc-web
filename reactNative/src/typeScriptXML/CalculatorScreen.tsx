import React from "react";
import { ScrollView, StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import { useTheme } from "@/src/typeScript/colorScripts";

interface CalculatorScreenProps {
  style?: StyleProp<ViewStyle>;
  expression: string;
  preview: string;
}

export const CalculatorScreen = ({
  style,
  expression,
  preview,
}: CalculatorScreenProps) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, style]}>
      {/* Expression ScrollView */}
      <ScrollView
        style={styles.expressionScroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={[styles.expression, { color: theme.text }]}
          adjustsFontSizeToFit
          numberOfLines={2}
        >
          {expression}
        </Text>
      </ScrollView>

      {/* Preview ScrollView */}
      <ScrollView
        style={styles.previewScroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          style={[styles.preview, { color: theme.text }]}
        >
          {preview}
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "flex-end",
    width: "100%",
  },
  expressionScroll: {
    flex: 2,
  },
  previewScroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "flex-end",
  },
  expression: {
    fontSize: 48,
    textAlign: "right",
    fontWeight: "400",
  },
  preview: {
    fontSize: 26,
    textAlign: "right",
    opacity: 0.5,
    fontWeight: "300",
  },
});
