import React from "react";
import { Modal, Pressable, StyleSheet, Text, View, ScrollView } from "react-native";
import { ChevronRight, Trash2 } from "lucide-react-native";
import { useTheme } from "@/src/typeScript/colorScripts";
import { useLanguage } from "@/src/typeScript/translationData";
import { formatExpression } from "@/src/typeScript/mathOperations";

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

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.container, { backgroundColor: theme.popupBg }]}>
          <View style={[styles.header, { borderBottomColor: theme.text + "22" }]}>
            <Pressable onPress={onClose} style={styles.iconButton} hitSlop={10}>
              <ChevronRight size={28} color={theme.text} />
            </Pressable>
            <Text style={[styles.headerTitle, { color: theme.text }]}>
              {t("history")}
            </Text>
            {history.length > 0 ? (
              <Pressable
                onPress={onClearHistory}
                style={styles.iconButton}
                hitSlop={10}
              >
                <Trash2 size={22} color={theme.text} />
              </Pressable>
            ) : (
              <View style={{ width: 28 }} />
            )}
          </View>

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
                      onClose();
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
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "flex-end",
  },
  container: {
    height: "85%",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
    boxShadow: "0px -3px 10px rgba(0, 0, 0, 0.2)",
    elevation: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  iconButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  content: {
    paddingVertical: 12,
  },
  emptyContainer: {
    paddingVertical: 60,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 16,
    opacity: 0.6,
  },
  historyRow: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    alignItems: "flex-end",
    gap: 4,
  },
  expressionText: {
    fontSize: 16,
    opacity: 0.7,
  },
  resultText: {
    fontSize: 22,
    fontWeight: "600",
  },
});

