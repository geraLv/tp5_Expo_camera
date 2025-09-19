import { useProducts } from "@/store/products";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function ScanProductScreen() {
  const router = useRouter();
  const { addFromScan } = useProducts();
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedCode, setScannedCode] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState<string>("");
  const [stock, setStock] = useState<string>("");
  const [saving, setSaving] = useState(false);

  const handleScan = useCallback(
    ({ data, type }: { data: string; type: string }) => {
      if (scannedCode) return;
      setScannedCode(`${data}`);
      Alert.alert("Código detectado", `${type}\n${data}`);
    },
    [scannedCode]
  );

  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={{ marginBottom: 12 }}>
          Necesitamos permiso para usar la cámara
        </Text>
        <Pressable style={styles.primary} onPress={requestPermission}>
          <Text style={styles.btnText}>Conceder permiso</Text>
        </Pressable>
      </View>
    );
  }

  const onSave = async () => {
    if (!scannedCode) {
      Alert.alert("Falta el código", "Escaneá un código primero");
      return;
    }
    try {
      setSaving(true);
      await new Promise((r) => setTimeout(r, 500));
      const p = addFromScan(scannedCode, {
        name: name.trim() || "Producto sin nombre",
        price: price ? Number(price) : undefined,
        stock: stock ? Number(stock) : undefined,
      });
      Alert.alert("Guardado", "Producto agregado con éxito ");
      router.replace("/(tabs)/admin");
    } catch (e: any) {
      Alert.alert("Error", e?.message ?? "No se pudo guardar");
    } finally {
      setSaving(false);
    }
  };

  const reset = () => {
    setScannedCode(null);
    setName("");
    setPrice("");
    setStock("");
  };

  return (
    <View style={{ flex: 1 }}>
      {!scannedCode ? (
        <CameraView
          style={{ flex: 1 }}
          facing="back"
          barcodeScannerSettings={{
            barcodeTypes: [
              "qr",
              "ean13",
              "ean8",
              "code128",
              "code39",
              "upc_a",
              "upc_e",
              "itf14",
            ],
          }}
          onBarcodeScanned={handleScan as any}
        >
          <View style={styles.overlay}>
            <Text style={styles.scanText}>Apuntá al código (QR / Barras)</Text>
          </View>
        </CameraView>
      ) : (
        <View style={styles.form}>
          <Text style={styles.title}>Nuevo producto</Text>
          <Text style={styles.label}>Código escaneado</Text>
          <TextInput
            style={styles.input}
            value={scannedCode}
            editable={false}
          />
          <Text style={styles.label}>Nombre</Text>
          <TextInput
            style={styles.input}
            placeholder="Producto"
            value={name}
            onChangeText={setName}
          />
          <Text style={styles.label}>Precio</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="1999"
            value={price}
            onChangeText={setPrice}
          />
          <Text style={styles.label}>Stock</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="0"
            value={stock}
            onChangeText={setStock}
          />

          <View style={styles.row}>
            <Pressable style={[styles.secondary, { flex: 1 }]} onPress={reset}>
              <Text style={styles.btnText}>Escanear otro</Text>
            </Pressable>
            <Pressable
              style={[styles.primary, { flex: 1, opacity: saving ? 0.7 : 1 }]}
              onPress={onSave}
              disabled={saving}
            >
              {saving ? (
                <ActivityIndicator />
              ) : (
                <Text style={styles.btnText}>Guardar</Text>
              )}
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 24,
    backgroundColor: "rgba(0,0,0,0.1)",
  },
  scanText: { color: "#fff", fontWeight: "600" },
  form: { flex: 1, padding: 16, gap: 8 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 6 },
  label: { fontWeight: "600", marginTop: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 8,
    padding: 10,
  },
  primary: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  secondary: {
    backgroundColor: "#475569",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "700" },
  row: { flexDirection: "row", gap: 10, marginTop: 12 },
});
