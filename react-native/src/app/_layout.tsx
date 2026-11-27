import { LanguageProvider } from "@/src/components/typeScriptXML/TranslationData";
import { ThemeProvider } from "@/src/providers/ThemeProvider";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </LanguageProvider>
    </ThemeProvider>
  );
}