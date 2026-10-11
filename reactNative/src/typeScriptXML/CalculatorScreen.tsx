import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

interface CalculatorScreenProps {
    style?: StyleProp<ViewStyle>;
}

export const CalculatorScreen = ({ style }: CalculatorScreenProps) => {
    return (
        <View style={[styles.calculatorScreenContainer, style]}>
            <View style={ styles.calculatorScreen }>
                <View id="mainExpression"></View>
                <View id="previousResult"></View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    calculatorScreenContainer: {
        flex: 1,
        padding: 10,
    },
    calculatorScreen: {
        flex: 1,
    }
})