import DemoModal from '@/module/modal/DemoModal';
import { useGlobalModal } from '@/module/modal/GlobalModalProvider';
import { Button, View } from 'react-native';

export default function Global() {
  const { showModal } = useGlobalModal();
  const onOpenModal = () => {
    console.log('onOpenModal');
    showModal(<DemoModal />);
  };
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Button title="Open Modal" onPress={onOpenModal} />
    </View>
  );
}
