import { BottomSheetView } from '@gorhom/bottom-sheet';
import { StyleSheet, Text } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 500,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default function DemoModal() {
  return (
    // <BottomSheetModal>
    <BottomSheetView style={styles.container}>
      <Text>Demo Modal</Text>
    </BottomSheetView>
    // </BottomSheetModal>
  );
}
