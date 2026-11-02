import { formatExpression } from "@/src/components/typeScript/MathOperations";
import { useTheme } from "@/src/components/typeScriptXML/ColorScripts";
import { useLanguage } from "@/src/components/typeScriptXML/TranslationData";
import { Trash2 } from "lucide-react-native";
import { useEffect, useRef } from "react";
import {
    Animated,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export interface HistoryItem {
  expression: string;
  result: string;
}

interface HistoryModalProps {
  visible: boolean;
  history: HistoryItem[];
  onClose: () => void;
  onSelectEntry: (item: HistoryItem) => void;
  onClearHistory: () => void;
}

export const HistoryModal = ({
  visible,
  history,
  onClose,
  onSelectEntry,
  onClearHistory,
}: HistoryModalProps) => {
  const { theme } = useTheme();
  const { t } = useLanguage();

  // ── Animation values ──────────────────────────────────────────────────────
  const scaleAnim = useRef(new Animated.Value(0.88)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Fade in + scale up simultaneously
      Animated.parallel([
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Reset so the animation plays fresh next time
      opacityAnim.setValue(0);
      scaleAnim.setValue(0.88);
    }
  }, [visible]);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.88,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
    });
  };

  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      animationType="none"
      transparent={true}
      onRequestClose={handleClose}
      statusBarTranslucent
      navigationBarTranslucent
    >
      {/*
        Outer Animated.View = backdrop.
        The history bubble appears slightly lower than the MainMenu because
        the History button (↺) is at the bottom of the nav bar.
        paddingTop: 160 places the bubble near the bottom button.
      */}
      <Animated.View
        style={[
          styles.modalOverlay,
          // statusBarTranslucent draws under the status bar, so offset by the insets.
          {
            paddingTop: insets.top + 8,
            paddingRight: insets.right + 8,
            opacity: opacityAnim,
          },
        ]}
      >
        {/* Backdrop tap target */}
        <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />
        <Animated.View
          style={[
            styles.container,
            {
              backgroundColor: theme.popupBg,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {/* ── Header ──────────────────────────────────────────────── */}
          <View style={[styles.header, { borderBottomColor: theme.text + "22" }]}>
            <Text style={[styles.headerTitle, { color: theme.text }]}>
                {t("history")}
              </Text>
              {history.length > 0 ? (
                <Pressable
                  onPress={onClearHistory}
                  style={styles.iconButton}
                  hitSlop={10}
                >
                  <Trash2 size={20} color={theme.text} />
                </Pressable>
              ) : (
                // Spacer to keep the title centered
                <View style={{ width: 28 }} />
              )}
            </View>

            {/* ── History list ────────────────────────────────────────── */}
            <ScrollView contentContainerStyle={styles.content}>
              {history.length === 0 ? (
                <View style={styles.emptyContainer}>
                  <Text style={[styles.emptyText, { color: theme.text }]}>
                    {t("history_empty")}
                  </Text>
                </View>
              ) : (
                history
                  .slice()
                  .reverse()
                  .map((item, index) => (
                    <Pressable
                      key={index}
                      style={({ pressed }) => [
                        styles.historyRow,
                        {
                          backgroundColor: pressed
                            ? theme.text + "15"
                            : "transparent",
                          borderColor: theme.text + "22",
                        },
                      ]}
                      onPress={() => {
                        onSelectEntry(item);
                        handleClose();
                      }}
                    >
                      <Text
                        style={[styles.expressionText, { color: theme.text }]}
                      >
                        {formatExpression(item.expression)}
                      </Text>
                      <Text style={[styles.resultText, { color: theme.text }]}>
                        = {formatExpression(item.result)}
                      </Text>
                    </Pressable>
                  ))
              )}
            </ScrollView>
          </Animated.View>
        </Animated.View>
      </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.05)",
    justifyContent: "flex-start",
    alignItems: "flex-end",
    ...(Platform.OS === "web" && {
      marginTop: 4,
    }),
  },
  container: {
    width: 300,
    maxHeight: 400, // taller — history can have many entries
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 20,
    boxShadow: "0px 8px 24px rgba(0, 0, 0, 0.25)",
    elevation: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  iconButton: {
    width: 30,
    padding: 4,
  },
  headerTitle: {
    flex: 1,
    fontSize: 25,
    fontWeight: "600",
  },
  content: {
    paddingVertical: 8,
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 20,
    opacity: 0.6,
  },
  historyRow: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    alignItems: "flex-end",
    gap: 2,
  },
  expressionText: {
    fontSize: 20,
    opacity: 0.7,
  },
  resultText: {
    fontSize: 25,
    fontWeight: "600",
  },
});
