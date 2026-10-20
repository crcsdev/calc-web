import { registerServiceWorker } from "@/src/typeScript/RegisterServiceWorker";
import { ThemeProvider } from "@/src/typeScriptXML/ColorScripts";
import { LanguageProvider } from "@/src/typeScriptXML/TranslationData";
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