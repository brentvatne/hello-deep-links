import { Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function Example() {
  const params = useLocalSearchParams();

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
    </View>
  );
}
