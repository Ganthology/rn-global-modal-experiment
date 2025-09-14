import AppProviders from "@/module/app/AppProviders";
import { Slot } from "expo-router";

export default function RootLayout() {
  return (
    <AppProviders>
      <Slot />
    </AppProviders>
  );
}
