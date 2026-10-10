import { StatusBar, StyleSheet, useColorScheme, View } from "react-native";
import { NavigationBar } from '@/src/features/calculator/components/NavigationBar';
import { CalculatorScreen } from '@/src/features/calculator/components/CalculatorScreen';
import { CalculatorKeyboard } from '@/src/features/calculator/components/CalculatorKeyboard';
import { SafeAreaView } from 'react-native-safe-area-context';

export const CalculatorBody = () => {
    const colorScheme = useColorScheme();
    const isDarkMode = colorScheme === 'dark';
    return (
        <SafeAreaView style={styles.safeAreaView}>
            <StatusBar barStyle="dark-content" />
            <View style={[styles.bodyContainer, isDarkMode ? styles.darkBg : styles.lightBg]}>
                <View style={styles.headerContainer}>
                    <NavigationBar />
                    <CalculatorScreen />
                </View>
                <View style={styles.footerContainer}>
                    <CalculatorKeyboard />
                </View>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safeAreaView: {
        flex: 1,
    },
    bodyContainer: {
        flex: 1,
    },
    headerContainer: {
        flex: 3,
        width: "100%",
        flexDirection: "row",
    },
    footerContainer: {
        flex: 7,
        width: "100%",
    },
    lightBg: {
        backgroundColor: '#FFFFFF',
        color: '#000000',
    },
    darkBg: {
        backgroundColor: '#000000',
        color: '#FFFFFF'
    },
});