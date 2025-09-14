import { BottomSheetView } from '@gorhom/bottom-sheet';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default function DemoHeightChangeModal() {
  const [next, setNext] = useState(false);

  return (
    <BottomSheetView style={styles.contentContainer}>
      <View
        style={{
          height: next ? 600 : 300,
        }}
      >
        <Text>Hello</Text>
        <Button
          title="Next"
          onPress={() => {
            setNext((prev) => !prev);
          }}
        />
      </View>
    </BottomSheetView>
  );
}
