import { Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function Third() {
  const params = useLocalSearchParams();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 24, marginBottom: 20 }}>third!</Text>
      {params.message && (
        <Text style={{ fontSize: 16 }}>Message: {params.message}</Text>
      )}
      <Text>Some code change</Text>
    </View>
  );
}
