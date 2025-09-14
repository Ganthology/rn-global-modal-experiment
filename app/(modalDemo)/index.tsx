import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { useCallback, useRef } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
  },
  bottomSheetModal: {
    flex: 1,
    // backgroundColor: 'red',
  },
  contentContainer: {
    backgroundColor: '#fff8fb',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    backgroundColor: 'red',
  },
});

export default function Index() {
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const onOpenBottomSheetModal = () => {
    bottomSheetModalRef.current?.present();
  };

  const onCloseBottomSheetModal = () => {
    bottomSheetModalRef.current?.dismiss();
  };

  const onPressBackdrop = () => {
    console.log('onPressBackdrop');
    // onCloseBottomSheetModal();
  };

  const renderBackdrop = useCallback((props: BottomSheetBackdropProps) => {
    return (
      <BottomSheetBackdrop
        {...props}
        // appearsOnIndex={0}
        disappearsOnIndex={-1}
        // style={styles.backdrop}
        onPress={onPressBackdrop}
      />
    );
  }, []);

  return (
    <>
      <View style={styles.container}>
        <Button title="Open Bottom Sheet Modal" onPress={onOpenBottomSheetModal} />
        <Button title="Close Bottom Sheet Modal" onPress={onCloseBottomSheetModal} />
        <BottomSheetModal
          ref={bottomSheetModalRef}
          backdropComponent={renderBackdrop}
          handleComponent={undefined}
          containerComponent={undefined}
          style={styles.bottomSheetModal}
        >
          <View style={styles.backdrop} />
          <BottomSheetView style={styles.contentContainer}>
            <View
              style={{
                height: 600,
              }}
            >
              <Text>Hello</Text>
            </View>
          </BottomSheetView>
        </BottomSheetModal>
      </View>
    </>
  );
}
