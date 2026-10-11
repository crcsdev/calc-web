import { ScrollView, StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";

interface CalculatorScreenProps {
    style?: StyleProp<ViewStyle>;
    expression: string;
    preview: string;
}

export const CalculatorScreen = ({ style, expression, preview }: CalculatorScreenProps) => {
    return (
        <View style={[styles.container, style]}>
            <ScrollView style={styles.expressionScroll}>
                <Text style={styles.expression}>
                    {expression}
                </Text>
            </ScrollView>
            <Text numberOfLines={1} adjustsFontSizeToFit style={styles.preview}>
                {preview}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        justifyContent: "flex-end",
    },
    expressionScroll: {
        flex: 2,
    },
    expression: {
        flexGrow: 1,
        justifyContent: 'flex-end',
        fontSize: 48,
        textAlign: "right",
    },
    preview: {
        flex: 1,
        fontSize: 24,
        textAlign: "right",
        opacity: 0.5,
    },
});