import { registerServiceWorker } from "@/src/components/typeScript/RegisterServiceWorker";
import { ThemeProvider } from "@/src/components/typeScriptXML/ColorScripts";
import { LanguageProvider } from "@/src/components/typeScriptXML/TranslationData";
import { Stack } from "expo-router";
import { useEffect } from "react";

export default function RootLayout() {
  // Registers the service worker once, on web only.
  useEffect(() => {
    registerServiceWorker();
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
        </Stack>
      </LanguageProvider>
    </ThemeProvider>
  );
}