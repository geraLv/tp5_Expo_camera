import { MaterialIcons } from "@expo/vector-icons";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useRouter } from "expo-router";

export default function App() {
  const navigation = useRouter();
  return (
    <View style={styles.container}>
      <View style={[styles.form]}>
        <Text style={styles.title}>Iniciar Sesión</Text>

        <Text>Ingrese su C.U.I.L</Text>
        <TextInput
          style={styles.textInput}
          placeholder="C.U.I.L "
          placeholderTextColor="#999"
        />

        <Text>Reconocimiento Facial</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.replace("/camera")}
        >
          <MaterialIcons name="face" size={24} color="#fff" />
          <Text style={styles.buttonText}>Reconocimiento facial</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", gap: 4 }}>
          <Text>¿No tenes una cuenta?</Text>
          <Text
            style={{ color: "blue" }}
            onPress={() => navigation.replace("/register")}
          >
            Registrate
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#f2f2f2",
    paddingHorizontal: 20,
  },
  form: {
    gap: 10,
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 24,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: "#fafafa",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#007bff",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
});
