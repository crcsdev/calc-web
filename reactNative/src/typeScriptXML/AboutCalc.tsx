import React from "react";
import { Modal, Pressable, StyleSheet, Text, View, ScrollView } from "react-native";
import { ChevronRight } from "lucide-react-native";
import * as Linking from "expo-linking";
import Constants from "expo-constants";
import { useTheme } from "@/src/typeScript/colorScripts";
import { useLanguage } from "@/src/typeScript/translationData";

interface AboutCalcProps {
  visible: boolean;
  onClose: () => void;
}

export const AboutCalc = ({ visible, onClose }: AboutCalcProps) => {
  const { theme } = useTheme();
  const { t } = useLanguage();

  const appVersion = Constants.expoConfig?.version ?? "1.0.0";

  const handleOpenGitHub = () => {
    Linking.openURL("https://github.com/caioronaldsilva");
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
            <Pressable onPress={onClose} style={styles.backButton} hitSlop={10}>
              <ChevronRight size={28} color={theme.text} />
            </Pressable>
            <Text style={[styles.headerTitle, { color: theme.text }]}>
              {t("menu_about")}
            </Text>
          </View>

          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                {t("about_title")}
              </Text>
              <Text style={[styles.bodyText, { color: theme.text }]}>
                {t("about_desc")}
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                {t("about_dev_title")}
              </Text>
              <Text style={[styles.bodyText, { color: theme.text }]}>
                {t("about_dev_desc")}{" "}
                <Text
                  style={[styles.linkText, { color: theme.text }]}
                  onPress={handleOpenGitHub}
                >
                  GitHub
                </Text>
                .
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                {t("about_version")}
              </Text>
              <Text style={[styles.bodyText, { color: theme.text, opacity: 0.8 }]}>
                {appVersion}
              </Text>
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
    gap: 24,
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  bodyText: {
    fontSize: 16,
    lineHeight: 24,
  },
  linkText: {
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});