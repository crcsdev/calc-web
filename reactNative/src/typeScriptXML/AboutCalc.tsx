import React, { useEffect, useRef } from "react";
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  ScrollView,
} from "react-native";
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

  // Read the app version from expo config (set in app.json / app.config.js)
  const appVersion = Constants.expoConfig?.version ?? "1.0.0";

  // ── Animation values ──────────────────────────────────────────────────────
  const scaleAnim = useRef(new Animated.Value(0.88)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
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
      opacityAnim.setValue(0);
      scaleAnim.setValue(0.88);
    }
  }, [visible]);

  const handleOpenGitHub = () => {
    Linking.openURL("https://github.com/caioronaldsilva");
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={onClose}
    >
      {/* Backdrop — tap outside to close */}
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        {/* Inner wrapper stops tap from propagating */}
        <Pressable onPress={() => {}}>
          <Animated.View
            style={[
              styles.container,
              {
                backgroundColor: theme.popupBg,
                opacity: opacityAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            {/* ── Header ──────────────────────────────────────────────── */}
            <View style={[styles.header, { borderBottomColor: theme.text + "22" }]}>
              <Pressable onPress={onClose} style={styles.backButton} hitSlop={10}>
                <ChevronRight size={24} color={theme.text} />
              </Pressable>
              <Text style={[styles.headerTitle, { color: theme.text }]}>
                {t("menu_about")}
              </Text>
            </View>

            {/* ── Content ─────────────────────────────────────────────── */}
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
          </Animated.View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.08)",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    paddingTop: 60,
    paddingLeft: 104,
  },
  container: {
    width: 300,
    maxHeight: 480,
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
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 8,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  content: {
    paddingVertical: 16,
    gap: 20,
  },
  section: {
    gap: 6,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "600",
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 21,
  },
  linkText: {
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});