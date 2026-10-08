import { Text, StyleSheet, View } from "react-native";
import { NavigationBar } from '@/src/features/calculator/components/NavigationBar';
import { CalculatorScreen } from '@/src/features/calculator/components/CalculatorScreen';
import { CalculatorKeyboard } from '@/src/features/calculator/components/CalculatorKeyboard';
import { SafeAreaView } from 'react-native-safe-area-context';

export const CalculatorBody = () => {
    return (
        <SafeAreaView>
            <View style={styles.bodyContainer}>
                <View style={styles.headerContainer}>
                    <NavigationBar style={styles.navigationBar} />
                    {/* <CalculatorScreen style={styles.calculatorScreen} /> */}
                </View>
                <View style={styles.footerContainer}>
                    {/* <CalculatorKeyboard style={styles.calculatorKeyboard} /> */}
                </View>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    bodyContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    headerContainer: {
        flex: 3,
        width: "100%",
    },
    navigationBar: {
        width: "50%",
        height: "100%",
    },
    calculatorScreen: {
        flex: 1,
    },
    footerContainer: {
        flex: 7,
        width: "100%",
    },
    calculatorKeyboard: {
        flex: 1,
    },
});