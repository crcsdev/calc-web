import React from "react";
import { Modal, Pressable, StyleSheet, Text, View, ScrollView } from "react-native";
import { ChevronRight } from "lucide-react-native";
import { useTheme } from "@/src/typeScript/colorScripts";
import { useLanguage } from "@/src/typeScript/translationData";

interface MathBasicsProps {
  visible: boolean;
  onClose: () => void;
}

export const MathBasics = ({ visible, onClose }: MathBasicsProps) => {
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
            <Pressable onPress={onClose} style={styles.backButton} hitSlop={10}>
              <ChevronRight size={28} color={theme.text} />
            </Pressable>
            <Text style={[styles.headerTitle, { color: theme.text }]}>
              {t("math_header")}
            </Text>
          </View>

          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                {t("math_intro_title")}
              </Text>
              <Text style={[styles.quoteText, { color: theme.text }]}>
                {t("math_intro_quote")}
              </Text>
            </View>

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
                  <Text style={styles.normalText}>
                    {t("math_op_add_desc")}
                  </Text>
                </Text>
              </View>

              <View style={styles.subItem}>
                <Text style={[styles.boldText, { color: theme.text }]}>
                  {t("math_op_sub_name")}{" "}
                  <Text style={styles.normalText}>
                    {t("math_op_sub_desc")}
                  </Text>
                </Text>
              </View>

              <View style={styles.subItem}>
                <Text style={[styles.boldText, { color: theme.text }]}>
                  {t("math_op_mul_name")}{" "}
                  <Text style={styles.normalText}>
                    {t("math_op_mul_desc")}
                  </Text>
                </Text>
              </View>

              <View style={styles.subItem}>
                <Text style={[styles.boldText, { color: theme.text }]}>
                  {t("math_op_div_name")}{" "}
                  <Text style={styles.normalText}>
                    {t("math_op_div_desc")}
                  </Text>
                </Text>
              </View>
            </View>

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
    gap: 20,
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  quoteText: {
    fontStyle: "italic",
    fontSize: 15,
    lineHeight: 22,
    opacity: 0.9,
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 22,
  },
  subItem: {
    paddingLeft: 8,
  },
  boldText: {
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 22,
  },
  normalText: {
    fontWeight: "normal",
  },
});

