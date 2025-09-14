import DemoHeightChangeModal from '@/module/modal/DemoHeightChangeModal';
import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
} from '@gorhom/bottom-sheet';
import { useCallback, useRef } from 'react';
import { Button, StyleSheet, View } from 'react-native';

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
  },
  bottomSheetModal: {
    // flex: 1,
    // backgroundColor: 'red',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  contentContainer: {
    // backgroundColor: '#fff8fb',
    // backgroundColor: 'red',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: 'blue',
  },
  backdrop: {
    // backgroundColor: 'red',
  },
  handle: {
    height: 20,
    // backgroundColor: 'green',
    // borderTopLeftRadius: 16,
    // borderTopRightRadius: 16,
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

  const renderHandle = useCallback(() => {
    return <View style={styles.handle} />;
  }, []);

  return (
    <>
      <View style={styles.container}>
        <Button title="Open Bottom Sheet Modal" onPress={onOpenBottomSheetModal} />
        <Button title="Close Bottom Sheet Modal" onPress={onCloseBottomSheetModal} />
        <BottomSheetModal
          ref={bottomSheetModalRef}
          backdropComponent={renderBackdrop}
          handleComponent={renderHandle}
          // containerComponent={renderModalContainer}
          style={styles.bottomSheetModal}
        >
          <DemoHeightChangeModal />
        </BottomSheetModal>
      </View>
    </>
  );
}
