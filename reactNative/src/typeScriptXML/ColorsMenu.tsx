import React from "react";
import { Modal, Pressable, StyleSheet, Text, View, ScrollView } from "react-native";
import { ChevronRight, Check } from "lucide-react-native";
import { THEMES, ThemeKey, useTheme } from "@/src/typeScript/colorScripts";
import { useLanguage, TranslationKey } from "@/src/typeScript/translationData";

interface ColorsMenuProps {
  visible: boolean;
  onClose: () => void;
}

const COLOR_KEYS: ThemeKey[] = [
  "white",
  "black",
  "blue",
  "green",
  "pink",
  "purple",
  "yellow",
  "red",
];

export const ColorsMenu = ({ visible, onClose }: ColorsMenuProps) => {
  const { theme, themeKey, setColors } = useTheme();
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
            <Pressable onPress={onClose} style={styles.backButton} hitSlop={10}>
              <ChevronRight size={28} color={theme.text} />
            </Pressable>
            <Text style={[styles.headerTitle, { color: theme.text }]}>
              {t("colors_header")}
            </Text>
          </View>

          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.grid}>
              {COLOR_KEYS.map((key) => {
                const colorValue = THEMES[key].bg;
                const isSelected = themeKey === key;
                const labelKey = `color_${key}` as TranslationKey;

                return (
                  <Pressable
                    key={key}
                    style={[
                      styles.colorCard,
                      { borderColor: isSelected ? theme.text : "transparent" },
                    ]}
                    onPress={() => setColors(key)}
                  >
                    <View
                      style={[
                        styles.colorSample,
                        {
                          backgroundColor: colorValue,
                          borderColor: key === "white" ? "#cccccc" : "transparent",
                          borderWidth: 1,
                        },
                      ]}
                    >
                      {isSelected && (
                        <Check
                          size={24}
                          color={THEMES[key].text}
                        />
                      )}
                    </View>
                    <Text style={[styles.colorName, { color: theme.text }]}>
                      {t(labelKey)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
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
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  content: {
    paddingVertical: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 16,
  },
  colorCard: {
    width: "48%",
    alignItems: "center",
    padding: 10,
    borderRadius: 16,
    borderWidth: 2,
  },
  colorSample: {
    width: "100%",
    height: 70,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  colorName: {
    fontSize: 16,
    fontWeight: "500",
  },
});