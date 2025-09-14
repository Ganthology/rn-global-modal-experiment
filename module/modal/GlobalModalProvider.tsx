// ModalContext.tsx
import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
} from '@gorhom/bottom-sheet';
import React, { createContext, useCallback, useContext, useRef, useState } from 'react';

type ShowFn = (content: React.ReactNode) => void;
type CloseFn = () => void;

interface ModalContextValue {
  showModal: ShowFn;
  closeModal: CloseFn;
}

const GlobalModalContext = createContext<ModalContextValue | undefined>(undefined);

export const GlobalModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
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
    <GlobalModalContext.Provider value={{ showModal, closeModal }}>
      {children}

      <BottomSheetModal
        ref={bottomSheetRef}
        // snapPoints={['50%']} // tweak to fit your UI
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        onDismiss={() => setContent(null)}
      >
        {content}
      </BottomSheetModal>
    </GlobalModalContext.Provider>
  );
};

export const useGlobalModal = (): ModalContextValue => {
  const ctx = useContext(GlobalModalContext);
  if (!ctx) throw new Error('useGlobalModal must be used inside a GlobalModalProvider');
  return ctx;
};
