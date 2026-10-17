import React from "react";
import { Stack } from "expo-router";
import { ThemeProvider } from "@/src/typeScript/colorScripts";
import { LanguageProvider } from "@/src/typeScript/translationData";

export default function RootLayout() {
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
