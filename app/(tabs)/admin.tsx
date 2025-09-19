import { useProducts } from "@/store/products";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function AdminScreen() {
  const router = useRouter();
  const { products, remove } = useProducts();
  const [busy, setBusy] = useState<string | null>(null);

  const list = useMemo(
    () => products.sort((a, b) => b.updatedAt - a.updatedAt),
    [products]
  );

  const onDelete = (id: string) => {
    Alert.alert("Eliminar producto", "¿Seguro que querés eliminarlo?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          try {
            setBusy(id);
            await new Promise((r) => setTimeout(r, 400));
            remove(id);
            Alert.alert("Listo", "Producto eliminado con éxito");
          } catch (e: any) {
            Alert.alert("Error", e?.message ?? "No se pudo eliminar");
          } finally {
            setBusy(null);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gestión de Productos</Text>

      <View style={styles.actions}>
        <Pressable
          style={styles.primary}
          onPress={() => router.push("/products/scan")}
        >
          <Text style={styles.btnText}>Agregar por escaneo</Text>
        </Pressable>
      </View>

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 36 }}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>Código: {item.code}</Text>
              <Text style={styles.meta}>
                Precio: {item.price ?? "—"} -Stock: {item.stock ?? "—"}
              </Text>
            </View>
            <View style={styles.row}>
              <Pressable
                style={styles.ghost}
                onPress={() =>
                  router.push({
                    pathname: "/products/edit",
                    params: { id: item.id },
                  })
                }
              >
                <Text style={styles.btnText}>Editar</Text>
              </Pressable>
              <Pressable
                style={[styles.danger, { opacity: busy === item.id ? 0.5 : 1 }]}
                disabled={busy === item.id}
                onPress={() => onDelete(item.id)}
              >
                {busy === item.id ? (
                  <ActivityIndicator />
                ) : (
                  <Text style={styles.btnText}>Eliminar</Text>
                )}
              </Pressable>
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={{ padding: 24, alignItems: "center" }}>
            <Text>No hay productos cargados</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: "700" },
  actions: { flexDirection: "row", gap: 12 },
  primary: { backgroundColor: "#2563eb", padding: 12, borderRadius: 10 },
  danger: {
    backgroundColor: "#ef4444",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  ghost: {
    backgroundColor: "#334155",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginRight: 8,
  },
  btnText: { color: "#fff", fontWeight: "600" },
  card: {
    backgroundColor: "#0f172a",
    borderRadius: 12,
    padding: 12,
    gap: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  name: { color: "#fff", fontSize: 16, fontWeight: "700" },
  meta: { color: "#cbd5e1" },
  row: { flexDirection: "row", gap: 8 },
});
