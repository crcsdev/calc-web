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

  // ── Animation values ──────────────────────────────────────────────────────
  // We animate opacity (fade) and scale simultaneously when the bubble opens.
  // `useRef` keeps the Animated.Value stable across re-renders.
  const scaleAnim = useRef(new Animated.Value(0.88)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Run fade + scale together when the modal becomes visible
      Animated.parallel([
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true, // GPU-accelerated, better performance
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Reset values so the animation plays fresh next time
      opacityAnim.setValue(0);
      scaleAnim.setValue(0.88);
    }
  }, [visible]);

  const handleOpenLink = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"  // Modal itself fades; our Animated.View adds scale
      transparent={true}
      onRequestClose={onClose}
    >
      {/*
        Outer Pressable = the backdrop.
        Tapping anywhere outside the bubble triggers onClose.
        Very subtle dark overlay (0.08 alpha) instead of the heavy 0.4 sheet dim.
      */}
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        {/*
          Inner Pressable wraps the bubble panel.
          onPress={() => {}} stops the tap from bubbling up to the backdrop,
          so clicking INSIDE the bubble does NOT close it.
        */}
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
              <Text style={[styles.brandTitle, { color: theme.text }]}>
                {t("brand_name")}
              </Text>
              <Pressable onPress={onClose} style={styles.closeButton} hitSlop={10}>
                <X size={22} color={theme.text} />
              </Pressable>
            </View>

            {/* ── Menu items ──────────────────────────────────────────── */}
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
                <ChevronRight size={20} color={theme.text} opacity={0.6} />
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
                <ChevronRight size={20} color={theme.text} opacity={0.6} />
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
                <ChevronRight size={20} color={theme.text} opacity={0.6} />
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
          </Animated.View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    // Full-screen backdrop — very subtle dim so the app content is still visible
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.08)",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    // Offset: 96px nav bar + 8px gap = 104px from left; 60px from top
    paddingTop: 60,
    paddingLeft: 104,
  },
  container: {
    // Compact floating bubble — NOT full-height
    width: 300,
    maxHeight: 480,
    borderRadius: 20,          // all 4 corners rounded (iOS style)
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 20,
    boxShadow: "0px 8px 24px rgba(0, 0, 0, 0.25)",
    elevation: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  brandTitle: {
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: 1,
  },
  closeButton: {
    padding: 4,
  },
  menuItemsList: {
    paddingVertical: 8,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 13,
    paddingHorizontal: 8,
    borderRadius: 10,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: "500",
  },
});
