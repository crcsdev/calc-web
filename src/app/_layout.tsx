import { LanguageProvider } from "@/src/components/typeScriptXML/TranslationData";
import { ThemeProvider, useTheme } from "@/src/providers/ColorProvider";
import { Stack } from "expo-router";
import { View } from "react-native";

function RootNavigator() {
  const { theme } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.bg },
        }}
      >
        <Stack.Screen name="index" />
      </Stack>
    </View>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <RootNavigator />
      </LanguageProvider>
    </ThemeProvider>
  );
}