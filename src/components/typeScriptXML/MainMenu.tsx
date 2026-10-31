import { useTheme } from "@/src/components/typeScriptXML/ColorScripts";
import { Language, useLanguage } from "@/src/components/typeScriptXML/TranslationData";
import * as Linking from "expo-linking";
import { ChevronRight } from "lucide-react-native";
import { useEffect, useRef } from "react";
import {
    Animated,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface MainMenuProps {
  visible: boolean;
  onClose: () => void;
  onOpenColors: () => void;
}

export const MainMenu = ({
  visible,
  onClose,
  onOpenColors,
}: MainMenuProps) => {
  const { theme } = useTheme();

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

  const insets = useSafeAreaInsets();

  // MAINTENANCE: to add a language, add it to `Language` and
  // `translations` in TranslationData, then add one entry here.
  // Names stay in their own language, so they are not translated.
  const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
    { code: "en", label: "English" },
    { code: "pt-BR", label: "Português" },
  ];

  const { t, lang, setLanguage } = useLanguage();

  return (
    <Modal
      visible={visible}
      animationType="fade"  // Modal itself fades; our Animated.View adds scale
      transparent={true}
      onRequestClose={onClose}
      statusBarTranslucent
      navigationBarTranslucent
    >
      {/*
        Outer Pressable = the backdrop.
        Tapping anywhere outside the bubble triggers onClose.
        Very subtle dark overlay (0.08 alpha) instead of the heavy 0.4 sheet dim.
      */}
      <Pressable
        style={[
          styles.modalOverlay,
          // statusBarTranslucent draws under the status bar, so offset by the insets.
          { paddingTop: insets.top + 8, paddingRight: insets.right + 8 },
        ]}
        onPress={onClose}
      >
        {/*
          Inner Pressable wraps the bubble panel.
          onPress={() => {}} stops the tap from bubbling up to the backdrop,
          so clicking INSIDE the bubble does NOT close it.
        */}
        <Pressable onPress={() => { }}>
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
            </View>

            {/* ── Menu items ──────────────────────────────────────────── */}
            <ScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.menuItemsList}>

              {/* ── Language Toggle ───────────────────────────────────── */}
              <View style={ styles.languageToggle } accessibilityLabel={t("aria_lang_toggle")}>
                {LANGUAGE_OPTIONS.map(({ code, label }) => {
                  const isActive = code === lang;
                  return (
                    <Pressable
                      key={code}
                      onPress={() => !isActive && setLanguage(code)} // ignore taps on the active one
                      accessibilityRole="button"
                      accessibilityState={{ selected: isActive }}
                      style={[
                        styles.toggleButton,
                        { borderColor: theme.text + "55" },
                        // MAINTENANCE: the "toggled" look. Edit here to restyle.
                        isActive && { backgroundColor: theme.text, borderColor: theme.text },
                      ]}
                    >
                      <Text
                        style={[
                          styles.langButtonText,
                          { color: isActive ? theme.popupBg : theme.text },
                        ]}
                      >
                        {label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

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
    alignItems: "flex-end",
  },
  container: {
    // Compact floating bubble — NOT full-height
    width: 300,
    maxHeight: 500,
    borderRadius: 20,          // all 4 corners rounded (iOS style)
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  brandTitle: {
    fontSize: 25,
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
    fontSize: 20,
    fontWeight: "500",
  },
  languageToggle: {
    width: "100%",
    height: 50,
    flexDirection: "row",
    alignItems: "stretch",
    justifyContent: "space-between",
    overflow: "hidden",
  },
  toggleButton: {
    flex: 1,
    justifyContent: "center",
    borderRadius: 100,
    alignItems: "center",
  },
  langButtonText: {
    fontSize: 20,
    fontWeight: "600",
  },
});
