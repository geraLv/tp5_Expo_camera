import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useProducts } from "@/store/products";

export default function EditProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { findById, update } = useProducts();
  const product = findById(String(id));

  const [name, setName] = useState(product?.name ?? "");
  const [price, setPrice] = useState(product?.price ? String(product.price) : "");
  const [stock, setStock] = useState(product?.stock ? String(product.stock) : "");
  const [saving, setSaving] = useState(false);

  useEffect(()=>{
    if (!product) {
      Alert.alert("Error", "Producto no encontrado");
      router.back();
    }
  }, [product]);

  const onSave = async () => {
    try {
      setSaving(true);
      await new Promise(r=>setTimeout(r, 400));
      update(String(id), {
        name: name.trim() || "Sin nombre",
        price: price ? Number(price) : undefined,
        stock: stock ? Number(stock) : undefined,
      });
      Alert.alert("Listo", "Cambios guardados ✅");
      router.back();
    } catch (e:any) {
      Alert.alert("Error", e?.message ?? "No se pudo guardar");
    } finally {
      setSaving(false);
    }
  };

  if (!product) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar producto</Text>
      <Text style={styles.label}>Código (solo lectura)</Text>
      <TextInput style={[styles.input, { backgroundColor: "#f1f5f9" }]} value={product.code} editable={false} />
      <Text style={styles.label}>Nombre</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />
      <Text style={styles.label}>Precio</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={price} onChangeText={setPrice} />
      <Text style={styles.label}>Stock</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={stock} onChangeText={setStock} />

      <Pressable style={[styles.primary, { opacity: saving?0.7:1 }]} onPress={onSave} disabled={saving}>
        {saving ? <ActivityIndicator /> : <Text style={styles.btnText}>Guardar cambios</Text>}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 6 },
  label: { fontWeight: "600", marginTop: 6 },
  input: { borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 8, padding: 10 },
  primary: { backgroundColor: "#2563eb", padding: 12, borderRadius: 10, alignItems: "center", marginTop: 12 },
  btnText: { color: "#fff", fontWeight: "700" }
});
