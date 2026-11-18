import { useTheme } from "@/src/components/typeScriptXML/ColorScripts";
import { ComponentRef, useRef } from "react";
import { Platform, ScrollView, StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";

interface CalculatorScreenProps {
  style?: StyleProp<ViewStyle>;
  expression: string[];
  preview: string[];
}

export const CalculatorScreen = ({ style, expression, preview }: CalculatorScreenProps) => {
  const { theme } = useTheme();
  // MAINTENANCE: ScrollView is typed as a function component in newer RN versions,
  // so the ref type is derived from it. This stays correct if RN renames the type.
  const expressionScrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const tokens = expression;

  return (
    <View style={[styles.container, style]}>
      {/* Expression: 2/3 of the height, starts at the top, scrolls vertically */}
      <ScrollView
        ref={expressionScrollRef}
        style={styles.expressionScroll}
        showsVerticalScrollIndicator={false}
        // Runs after the new content is measured, so the newest line is visible.
        onContentSizeChange={() =>
          expressionScrollRef.current?.scrollToEnd({ animated: false })
        }
      >
        <View style={styles.expression}>
          {tokens.map((token, index) => (
            <Text key={`${token}-${index}`} style={[styles.tokenText, { color: theme.text }]}>
              {token}
            </Text>
          ))}
        </View>
      </ScrollView>

      {/* Preview: 1/3 of the height, vertically centered */}
      <View style={styles.previewContainer}>
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          style={[styles.preview, { color: theme.text }]}
        >
          {preview}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    paddingHorizontal: 16,
  },
  // flexGrow (not flex): ScrollView's own flexGrow: 1 would override "flex".
  expressionScroll: {
    flexGrow: 2,
    flexBasis: 0,
  },
  expression: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  tokenText: {
    fontSize: 52,
    fontWeight: "400",
    textAlign: "right",
    marginHorizontal: 1,
    ...Platform.select({
      web: {
        wordBreak: 'break-word',
        overflowWrap: 'anywhere',
        maxWidth: '100%',
      },
    }),
  },
  previewContainer: {
    flexGrow: 1,
    flexBasis: 0,
    justifyContent: "center",
  },
  preview: {
    fontSize: 30,
    fontWeight: "300",
    textAlign: "right",
    opacity: 0.5,
  },
});