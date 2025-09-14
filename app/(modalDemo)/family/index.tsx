import FamilyFirstModal from '@/module/modal/family/FamilyFirstModal';
import FamilySecondModal from '@/module/modal/family/FamilySecondModal';
import { useFamilyModal } from '@/module/modal/FamilyModalProvider';
import { Button, Text, View } from 'react-native';

export default function Family() {
  const { showModal } = useFamilyModal();
  return (
    <View>
      <Text>Family</Text>
      <Button
        title="Open Family First Modal"
        onPress={() => {
          showModal(
            <FamilyFirstModal
              onNext={() => {
                showModal(<FamilySecondModal onPrevious={() => {}} />);
              }}
            />,
          );
        }}
      />
    </View>
  );
}
