import { useTheme } from "@/src/typeScriptXML/ColorScripts";
import { useLanguage } from "@/src/typeScriptXML/TranslationData";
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

interface MathBasicsProps {
  visible: boolean;
  onClose: () => void;
}

export const MathBasics = ({ visible, onClose }: MathBasicsProps) => {
  const { theme } = useTheme();
  const { t } = useLanguage();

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

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={onClose}
    >
      {/* Backdrop — tap outside to close */}
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        {/* Inner wrapper stops tap from propagating to the backdrop */}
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
              <Pressable onPress={onClose} style={styles.backButton} hitSlop={10}>
                <ChevronRight size={24} color={theme.text} />
              </Pressable>
              <Text style={[styles.headerTitle, { color: theme.text }]}>
                {t("math_header")}
              </Text>
            </View>

            {/*
              MathBasics has a lot of text content.
              maxHeight: 520 ensures a taller bubble, but it's still scrollable
              in case the content overflows.
            */}
            <ScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.content}>
              {/* ── Intro ───────────────────────────────────────────── */}
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                  {t("math_intro_title")}
                </Text>
                <Text style={[styles.quoteText, { color: theme.text }]}>
                  {t("math_intro_quote")}
                </Text>
              </View>

              {/* ── Pillars ─────────────────────────────────────────── */}
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                  {t("math_pillars_title")}
                </Text>
                <Text style={[styles.bodyText, { color: theme.text }]}>
                  {t("math_pillars_intro")}
                </Text>

                <View style={styles.subItem}>
                  <Text style={[styles.boldText, { color: theme.text }]}>
                    {t("math_pillar_arithmetic_name")}{" "}
                    <Text style={styles.normalText}>
                      {t("math_pillar_arithmetic_desc")}
                    </Text>
                  </Text>
                </View>

                <View style={styles.subItem}>
                  <Text style={[styles.boldText, { color: theme.text }]}>
                    {t("math_pillar_algebra_name")}{" "}
                    <Text style={styles.normalText}>
                      {t("math_pillar_algebra_desc")}
                    </Text>
                  </Text>
                </View>

                <View style={styles.subItem}>
                  <Text style={[styles.boldText, { color: theme.text }]}>
                    {t("math_pillar_geometry_name")}{" "}
                    <Text style={styles.normalText}>
                      {t("math_pillar_geometry_desc")}
                    </Text>
                  </Text>
                </View>

                <View style={styles.subItem}>
                  <Text style={[styles.boldText, { color: theme.text }]}>
                    {t("math_pillar_calculus_name")}{" "}
                    <Text style={styles.normalText}>
                      {t("math_pillar_calculus_desc")}
                    </Text>
                  </Text>
                </View>
              </View>

              {/* ── Arithmetic ──────────────────────────────────────── */}
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                  {t("math_arithmetic_title")}
                </Text>
                <Text style={[styles.bodyText, { color: theme.text }]}>
                  {t("math_arithmetic_intro")}
                </Text>
                <Text style={[styles.bodyText, { color: theme.text }]}>
                  {t("math_ops_intro")}
                </Text>

                <View style={styles.subItem}>
                  <Text style={[styles.boldText, { color: theme.text }]}>
                    {t("math_op_add_name")}{" "}
                    <Text style={styles.normalText}>{t("math_op_add_desc")}</Text>
                  </Text>
                </View>

                <View style={styles.subItem}>
                  <Text style={[styles.boldText, { color: theme.text }]}>
                    {t("math_op_sub_name")}{" "}
                    <Text style={styles.normalText}>{t("math_op_sub_desc")}</Text>
                  </Text>
                </View>

                <View style={styles.subItem}>
                  <Text style={[styles.boldText, { color: theme.text }]}>
                    {t("math_op_mul_name")}{" "}
                    <Text style={styles.normalText}>{t("math_op_mul_desc")}</Text>
                  </Text>
                </View>

                <View style={styles.subItem}>
                  <Text style={[styles.boldText, { color: theme.text }]}>
                    {t("math_op_div_name")}{" "}
                    <Text style={styles.normalText}>{t("math_op_div_desc")}</Text>
                  </Text>
                </View>
              </View>

              {/* ── Number types ────────────────────────────────────── */}
              <View style={styles.section}>
                <Text style={[styles.bodyText, { color: theme.text }]}>
                  {t("math_numbers_intro")}
                </Text>

                <View style={styles.subItem}>
                  <Text style={[styles.boldText, { color: theme.text }]}>
                    {t("math_num_natural_name")}{" "}
                    <Text style={styles.normalText}>
                      {t("math_num_natural_desc")}
                    </Text>
                  </Text>
                </View>

                <View style={styles.subItem}>
                  <Text style={[styles.boldText, { color: theme.text }]}>
                    {t("math_num_integer_name")}{" "}
                    <Text style={styles.normalText}>
                      {t("math_num_integer_desc")}
                    </Text>
                  </Text>
                </View>

                <View style={styles.subItem}>
                  <Text style={[styles.boldText, { color: theme.text }]}>
                    {t("math_num_rational_name")}{" "}
                    <Text style={styles.normalText}>
                      {t("math_num_rational_desc")}
                    </Text>
                  </Text>
                </View>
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
    paddingTop: 8,
    paddingLeft: 104,
  },
  container: {
    maxWidth: 200,
    // Taller than other bubbles because MathBasics has the most content
    maxHeight: 520,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 20,
  },
  header: {
    maxHeight: 100,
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
    flexShrink: 1,
    fontWeight: "600",
  },
  content: {
    paddingVertical: 16,
    gap: 16,
  },
  section: {
    gap: 6,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  quoteText: {
    fontStyle: "italic",
    fontSize: 13,
    lineHeight: 19,
    opacity: 0.9,
  },
  bodyText: {
    fontSize: 13,
    lineHeight: 19,
  },
  subItem: {
    paddingLeft: 8,
  },
  boldText: {
    fontSize: 13,
    fontWeight: "600",
    lineHeight: 19,
  },
  normalText: {
    fontWeight: "normal",
  },
});
