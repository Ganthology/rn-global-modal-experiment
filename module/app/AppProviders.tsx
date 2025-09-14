import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { GlobalModalProvider } from '../modal/GlobalModalProvider';

export default function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <GestureHandlerRootView>
      <BottomSheetModalProvider>
        <GlobalModalProvider>{children}</GlobalModalProvider>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
