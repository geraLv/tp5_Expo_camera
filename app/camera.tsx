import { MaterialIcons } from "@expo/vector-icons";
import {
  Camera,
  CameraType,
  CameraView,
  useCameraPermissions,
} from "expo-camera";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useRouter } from "expo-router";

export default function App() {
  const navigation = useRouter();
  const [facing, setFacing] = useState<CameraType>("front");
  const [permission, requestPermission] = useCameraPermissions();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const cameraRef = useRef<CameraClass | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  if (!permission) {
    return <View />;
  }

  const takePhoto = async () => {
    if (cameraRef.current) {
      const photoData = await cameraRef.current.takePictureAsync({
        quality: 0.7,
      });
      setPhoto(photoData.uri);
      const timer = setTimeout(() => {
        navigation.replace("/home");
      }, 1000);
      return () => clearTimeout(timer);
    }
  };

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          Necesitamos tu permiso para acceder a la cámara
        </Text>
        <Button onPress={requestPermission} title="Dar permiso" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView ref={cameraRef} style={{ flex: 1 }} facing="front">
        {/* Overlay simulando marco de rostro */}
        {!photo ? (
          <View style={styles.overlay}>
            <View style={styles.faceFrame} />
            <Text style={styles.instruction}>
              Alinea tu rostro dentro del círculo
            </Text>

            {/* Botón de disparo */}
            <TouchableOpacity style={styles.captureButton} onPress={takePhoto}>
              <MaterialIcons name="camera-alt" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.loadingContainer}>
            <View
              style={{
                backgroundColor: "rgba(700,700,700,0.10)",
                padding: 20,
                borderRadius: 10,
              }}
            >
              <ActivityIndicator size="large" color="white" />
            </View>
          </View>
        )}
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  resultText: {
    color: "#fff",
    fontSize: 20,
    marginBottom: 20,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  captureButton: {
    backgroundColor: "rgba(0,0,0,0.7)",
    padding: 18,
    borderRadius: 50,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,50,0.6)",
  },
  faceFrame: {
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 3,
    borderColor: "#00ffcc",
    backgroundColor: "transparent",
  },
  resultImage: {
    width: 300,
    height: 400,
    borderRadius: 16,
  },
  instruction: {
    position: "absolute",
    bottom: 100,
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
  },
  flipButton: {
    position: "absolute",
    bottom: 40,
    right: 30,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 12,
    borderRadius: 30,
  },
});
