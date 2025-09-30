import { Pressable, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import * as Linking from "expo-linking";

export default function Example() {
  const params = useLocalSearchParams();
  const thirdUrl = Linking.createURL("third", {
    scheme: "hellodeeplinks",
    queryParams: { message: "Opened from example" },
  });

  const handleThirdDeepLink = async () => {
    await Linking.openURL(thirdUrl);
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 24, marginBottom: 20 }}>example!</Text>
      {params.param && (
        <Text style={{ fontSize: 16 }}>Param: {params.param}</Text>
      )}
      <Pressable
        onPress={handleThirdDeepLink}
        style={{
          marginTop: 24,
          backgroundColor: "#5856D6",
          padding: 12,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "white", fontSize: 16 }}>
          Go to Third via Deep Link
        </Text>
      </Pressable>
      <Text style={{ marginTop: 8 }}>{thirdUrl}</Text>
    </View>
  );
}
