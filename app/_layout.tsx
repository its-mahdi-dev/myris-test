import { Stack } from "expo-router";
import "../app/globals.css";
export default function RootLayout() {
  return <Stack>
    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    <Stack.Screen name="chat" options={{ headerShown: false }} />
    <Stack.Screen name="index" options={{ headerShown: false }} />
    <Stack.Screen name="discover" options={{ headerShown: false }} />
    <Stack.Screen name="profile" options={{ headerShown: false }} />
  </Stack>;
}
