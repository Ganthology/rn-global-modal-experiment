import { Button, StyleSheet } from 'react-native';
import Reanimated, { LinearTransition } from 'react-native-reanimated';

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  container: {
    flex: 1,
    height: 500,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

interface FamilyFirstModalProps {
  onNext: () => void;
}

export default function FamilyFirstModal({ onNext }: FamilyFirstModalProps) {
  // const { showModal } = useGlobalModal();
  return (
    <>
      <Reanimated.Text style={styles.title} key="modal-title">
        Family First Modal
      </Reanimated.Text>
      <Reanimated.View key="modal-content" layout={LinearTransition.duration(1000)}>
        <Reanimated.Text key="modal-content-text">Family First Modal Content</Reanimated.Text>
      </Reanimated.View>
      <Button
        title="Open Family Second Modal"
        onPress={() => {
          // showModal(<FamilySecondModal />);
          onNext();
        }}
      />
    </>
  );
}
