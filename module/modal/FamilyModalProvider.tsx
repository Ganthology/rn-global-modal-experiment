// ModalContext.tsx
import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import Reanimated, { LinearTransition } from 'react-native-reanimated';

type ShowFn = (content: React.ReactNode) => void;
type CloseFn = () => void;

interface ModalContextValue {
  showModal: ShowFn;
  closeModal: CloseFn;
}

const FamilyModalContext = createContext<ModalContextValue | undefined>(undefined);

export const FamilyModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<React.ReactNode>(null);
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  const showModal = useCallback<ShowFn>((node) => {
    setContent(node);
    requestAnimationFrame(() => bottomSheetRef.current?.present());
  }, []);

  const closeModal = useCallback(() => {
    bottomSheetRef.current?.dismiss();
    setContent(null);
  }, []);

  const renderBackdrop = useCallback((props: BottomSheetBackdropProps) => {
    return <BottomSheetBackdrop appearsOnIndex={0} disappearsOnIndex={-1} {...props} />;
  }, []);

  return (
    <FamilyModalContext.Provider value={{ showModal, closeModal }}>
      {children}

      <BottomSheetModal
        ref={bottomSheetRef}
        // snapPoints={['50%']} // tweak to fit your UI
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        handleComponent={null}
        onDismiss={() => setContent(null)}
      >
        <BottomSheetView>
          <Reanimated.View layout={LinearTransition.duration(200)}>{content}</Reanimated.View>
        </BottomSheetView>
      </BottomSheetModal>
    </FamilyModalContext.Provider>
  );
};

export const useFamilyModal = (): ModalContextValue => {
  const ctx = useContext(FamilyModalContext);
  if (!ctx) throw new Error('useFamilyModal must be used inside a FamilyModalProvider');
  return ctx;
};
