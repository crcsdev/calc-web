import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import { Trash, Delete } from "lucide-react-native";

interface CalculatorKeyboardProps {
    style?: StyleProp<ViewStyle>;
    onKeyPress?: (key: string) => void;
}

const KEYS: string[][] = [
    ["(", ")", "÷", "×"],
    ["7", "8", "9", "-"],
    ["4", "5", "6", "+"],
    ["1", "2", "3", "="],
    ["0", ".", "AC", "C"],
];

const renderKey = (key: string) => {
    if (key === "AC") return <Trash size={24} />;
    if (key === "C") return <Delete size={24} />;
    return <Text style={styles.keyText}>{key}</Text>;
};

export const CalculatorKeyboard = ({ style, onKeyPress }: CalculatorKeyboardProps) => {
    return (
        <View style={[styles.container, style]}>
            {KEYS.map((row, rowIndex) => (
                <View key={rowIndex} style={styles.row}>
                    {row.map((key) => (
                        <Pressable
                            key={key}
                            style={styles.key}
                            onPress={() => onKeyPress?.(key)}
                        >
                            {renderKey(key)}
                        </Pressable>
                    ))}
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    row: {
        flex: 1,
        flexDirection: "row",
    },
    key: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    keyText: {
        fontSize: 24,
    },
});