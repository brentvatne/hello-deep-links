import * as Linking from "expo-linking";
import { Pressable, Text, View } from "react-native";

export default function Index() {
  const url = Linking.createURL("example", {
    queryParams: { param: "Hello from deep link!" },
  });

  const handleDeepLink = async () => {
    await Linking.openURL(url);
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ marginBottom: 20 }}>Edit app/index.tsx to edit this screen.</Text>
      <Pressable
        onPress={handleDeepLink}
        style={{
          backgroundColor: "#007AFF",
          padding: 15,
          borderRadius: 8,
          marginBottom: 10,
        }}
      >
        <Text style={{ color: "white", fontSize: 16 }}>
          Open Example with Deep Link
        </Text>
      </Pressable>
      <Text>{url}</Text>
    </View>
  );
}
