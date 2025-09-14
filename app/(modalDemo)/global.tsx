import { Button, View } from "react-native";

export default function Global() {
   return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Button title="Open Modal" onPress={() => {}} />
    </View>
  );
}