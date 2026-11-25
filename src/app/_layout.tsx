import { ThemeProvider } from "@/src/app/providers/ColorProvider";
import { LanguageProvider } from "@/src/components/typeScriptXML/TranslationData";
import { Stack } from "expo-router";

export default function RootLayout() {

  return (
    <ThemeProvider>
      <LanguageProvider>
        <Stack
          screenOptions={{ headerShown: false, contentStyle: { backgroundColor: 'transparent' } }}>
          <Stack.Screen name="index" />
        </Stack>
      </LanguageProvider>
    </ThemeProvider>
  );
}