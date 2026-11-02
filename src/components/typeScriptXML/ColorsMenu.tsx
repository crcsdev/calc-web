import { THEMES, ThemeKey, useTheme } from "@/src/components/typeScriptXML/ColorScripts";
import { TranslationKey, useLanguage } from "@/src/components/typeScriptXML/TranslationData";
import { Check } from "lucide-react-native";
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

interface ColorsMenuProps {
  visible: boolean;
  onClose:    () => void; // To close all menus
  onCloseSub: () => void; // To close only the submenu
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

export const ColorsMenu = ({ visible, onClose, onCloseSub }: ColorsMenuProps) => {
  const { theme, themeKey, setColors } = useTheme();
  const { t } = useLanguage();

  // ── Animation values ──────────────────────────────────────────────────────
  const scaleAnim = useRef(new Animated.Value(0.88)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Fade in + scale up when the bubble appears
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

  const handleCloseSub = () => {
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
      onCloseSub();
    });
  };

  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      animationType="none"
      transparent={true}
      onRequestClose={handleCloseSub}
      statusBarTranslucent
      navigationBarTranslucent
    >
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
              {t("colors_header")}
            </Text>
            <Pressable onPress={handleCloseSub} style={styles.backButton} hitSlop={10}>
              <Text style={[styles.backText, { color: theme.text }]}>
                {t("header_return")}
              </Text>
            </Pressable>
          </View>

            {/* ── Color grid ──────────────────────────────────────────── */}
            <ScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.content}>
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
                      {/* Color swatch */}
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
                          <Check size={20} color={THEMES[key].text} />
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
          </Animated.View>
        </Animated.View>
      </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.08)",
    justifyContent: "flex-start",
    alignItems: "flex-end",
    ...(Platform.OS === "web" && {
      marginTop: 4,
    }),
  },
  container: {
    width: 300,
    maxHeight: '100%',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 8,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: "600",
    flex: 1,
  },
  backButton: {
    flex: 1,
    padding: 4,
  },
  backText: {
    fontSize: 25,
    fontWeight: "500",
    textAlign: 'right',
  },
  content: {
    paddingVertical: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  colorCard: {
    width: "48%",
    alignItems: "center",
    padding: 8,
    borderRadius: 14,
    borderWidth: 2,
  },
  colorSample: {
    width: "100%",
    height: 56,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  colorName: {
    fontSize: 20,
    fontWeight: "500",
  },
});