import { FamilyModalProvider } from '@/module/modal/FamilyModalProvider';
import { Slot } from 'expo-router';

export default function FamilyLayout() {
  return (
    <FamilyModalProvider>
      <Slot />
    </FamilyModalProvider>
  );
}
