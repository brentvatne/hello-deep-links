import * as Linking from "expo-linking";
import { Pressable, Text, View } from "react-native";

export default function Index() {
  const exampleUrl = Linking.createURL("example", {
    scheme: "hellodeeplinks",
    queryParams: { param: "Hello from deep link!" },
  });
  const thirdUrl = Linking.createURL("third", {
    scheme: "hellodeeplinks",
    queryParams: { message: "Hi from index" },
  });
  const manualThirdUrl = "hellodeeplinks://third?message=Manual%20scheme";

  const handleExampleDeepLink = async () => {
    await Linking.openURL(exampleUrl);
  };

  const handleThirdDeepLink = async () => {
    await Linking.openURL(thirdUrl);
    console.log("Third deep link opened");
  };

  const handleManualThirdDeepLink = async () => {
    await Linking.openURL(manualThirdUrl);
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ marginBottom: 20 }}>
        Edit app/index.tsx to edit this screen.
      </Text>
      <Pressable
        onPress={handleExampleDeepLink}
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
      <Pressable
        onPress={handleThirdDeepLink}
        style={{
          backgroundColor: "#34C759",
          padding: 15,
          borderRadius: 8,
          marginBottom: 10,
        }}
      >
        <Text style={{ color: "white", fontSize: 16 }}>
          Open Third Screen with Deep Link
        </Text>
      </Pressable>
      <Pressable
        onPress={handleManualThirdDeepLink}
        style={{
          backgroundColor: "#FF9500",
          padding: 15,
          borderRadius: 8,
          marginBottom: 10,
        }}
      >
        <Text style={{ color: "white", fontSize: 16 }}>
          Open Third via Scheme String
        </Text>
      </Pressable>
      <Text style={{ marginBottom: 4 }}>{exampleUrl}</Text>
      <Text style={{ marginBottom: 4 }}>{thirdUrl}</Text>
      <Text>{manualThirdUrl}</Text>
    </View>
  );
}
