import React from "react";
import { Modal, Pressable, StyleSheet, Text, View, ScrollView } from "react-native";
import { ChevronRight, X } from "lucide-react-native";
import * as Linking from "expo-linking";
import { useTheme } from "@/src/typeScript/colorScripts";
import { useLanguage } from "@/src/typeScript/translationData";

interface MainMenuProps {
  visible: boolean;
  onClose: () => void;
  onOpenMathBasics: () => void;
  onOpenColors: () => void;
  onOpenAbout: () => void;
}

export const MainMenu = ({
  visible,
  onClose,
  onOpenMathBasics,
  onOpenColors,
  onOpenAbout,
}: MainMenuProps) => {
  const { theme } = useTheme();
  const { t, toggleLanguage } = useLanguage();

  const handleOpenLink = (url: string) => {
    Linking.openURL(url);
  };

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
            <Text style={[styles.brandTitle, { color: theme.text }]}>
              {t("brand_name")}
            </Text>
            <Pressable onPress={onClose} style={styles.closeButton} hitSlop={10}>
              <X size={26} color={theme.text} />
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.menuItemsList}>
            <Pressable
              style={({ pressed }) => [
                styles.menuItem,
                { backgroundColor: pressed ? theme.text + "15" : "transparent" },
              ]}
              onPress={() => {
                onClose();
                onOpenMathBasics();
              }}
            >
              <Text style={[styles.menuItemText, { color: theme.text }]}>
                {t("menu_math_basics")}
              </Text>
              <ChevronRight size={22} color={theme.text} opacity={0.6} />
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.menuItem,
                { backgroundColor: pressed ? theme.text + "15" : "transparent" },
              ]}
              onPress={() => {
                onClose();
                onOpenColors();
              }}
            >
              <Text style={[styles.menuItemText, { color: theme.text }]}>
                {t("menu_colors")}
              </Text>
              <ChevronRight size={22} color={theme.text} opacity={0.6} />
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.menuItem,
                { backgroundColor: pressed ? theme.text + "15" : "transparent" },
              ]}
              onPress={toggleLanguage}
            >
              <Text style={[styles.menuItemText, { color: theme.text }]}>
                {t("lang_button_text")}
              </Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.menuItem,
                { backgroundColor: pressed ? theme.text + "15" : "transparent" },
              ]}
              onPress={() => {
                onClose();
                onOpenAbout();
              }}
            >
              <Text style={[styles.menuItemText, { color: theme.text }]}>
                {t("menu_about")}
              </Text>
              <ChevronRight size={22} color={theme.text} opacity={0.6} />
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.menuItem,
                { backgroundColor: pressed ? theme.text + "15" : "transparent" },
              ]}
              onPress={() =>
                handleOpenLink("https://calc.lat/policiesPages/privacyPolicy.html")
              }
            >
              <Text style={[styles.menuItemText, { color: theme.text }]}>
                {t("menu_privacy")}
              </Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.menuItem,
                { backgroundColor: pressed ? theme.text + "15" : "transparent" },
              ]}
              onPress={() =>
                handleOpenLink("https://calc.lat/policiesPages/termsOfUse.html")
              }
            >
              <Text style={[styles.menuItemText, { color: theme.text }]}>
                {t("menu_terms")}
              </Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.menuItem,
                { backgroundColor: pressed ? theme.text + "15" : "transparent" },
              ]}
              onPress={() =>
                handleOpenLink(
                  "https://play.google.com/store/apps/details?id=lat.calc.app"
                )
              }
            >
              <Text style={[styles.menuItemText, { color: theme.text }]}>
                Play Store
              </Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.menuItem,
                { backgroundColor: pressed ? theme.text + "15" : "transparent" },
              ]}
              onPress={() => handleOpenLink("https://calc.lat/TEST")}
            >
              <Text style={[styles.menuItemText, { color: theme.text }]}>
                Beta
              </Text>
            </Pressable>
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
  brandTitle: {
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: 1,
  },
  closeButton: {
    padding: 4,
  },
  menuItemsList: {
    paddingVertical: 12,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  menuItemText: {
    fontSize: 18,
    fontWeight: "500",
  },
});

