import { StyleSheet, TouchableOpacity } from "react-native";

import { useRouter } from "expo-router";
import { Text, View } from "react-native";
export default function TabTwoScreen() {
  const navigation = useRouter();
  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        gap: 10,
      }}
    >
      <Text style={styles.titleContainer}>Hola este es el home</Text>
      <TouchableOpacity
        style={{ backgroundColor: "blue", padding: 10, borderRadius: 10 }}
        onPress={() => navigation.replace("/")}
      >
        <Text style={{ color: "white" }}>Volver a registrarse</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
