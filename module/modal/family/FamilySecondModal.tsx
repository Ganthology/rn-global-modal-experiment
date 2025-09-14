import { Button, StyleSheet } from 'react-native';
import Reanimated, { LinearTransition } from 'react-native-reanimated';

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 500,
  },
});

interface FamilySecondModalProps {
  onPrevious: () => void;
}

export default function FamilySecondModal({ onPrevious }: FamilySecondModalProps) {
  return (
    <>
      <Reanimated.Text style={styles.title} key="modal-title">
        Family Second Modal
      </Reanimated.Text>
      <Reanimated.View layout={LinearTransition.duration(1000)} key="modal-content">
        <Reanimated.Text key="modal-content-text">Family Second Modal Content</Reanimated.Text>
      </Reanimated.View>
      <Button title="Previous" onPress={onPrevious} />
    </>
  );
}
