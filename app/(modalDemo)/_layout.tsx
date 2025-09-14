// import { Icon, Label, NativeTabs } from 'expo-router/unstable-native-tabs';

import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    // <NativeTabs>
    //   <NativeTabs.Trigger name="index">
    //     <Label>Home</Label>
    //     <Icon sf="house.fill" drawable="custom_android_drawable" />
    //   </NativeTabs.Trigger>
    //   <NativeTabs.Trigger name="global">
    //     <Icon sf="gear" drawable="custom_global_drawable" />
    //     <Label>Global</Label>
    //   </NativeTabs.Trigger>
    // </NativeTabs>
    <Tabs>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="global" options={{ title: 'Global' }} />
      <Tabs.Screen name="family" options={{ title: 'Family' }} />
    </Tabs>
  );
}
