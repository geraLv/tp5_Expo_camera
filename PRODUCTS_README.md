# Sección de Gestión de Productos + Escáner (Expo)

## Rutas nuevas
- **Tab**: `(tabs)/admin` — Panel para listar/editar/eliminar productos y abrir el escáner.
- **Stack**: `products/scan` — Pantalla de cámara que usa `CameraView` (expo-camera) con `onBarcodeScanned`.
- **Stack**: `products/edit` — Edición de un producto existente.

## Estado de datos (sin servidor)
- Implementado con **contexto React** `ProductsProvider` (`store/products.tsx`).
- Datos iniciales hardcodeados y **en memoria** (se pierden al recargar la app).
- Operaciones disponibles: agregar (por escaneo), modificar y eliminar.

## Loaders / Alertas
- Se usan `ActivityIndicator` y `Alert` al guardar, eliminar, errores de permisos o fallos de lectura.

## Permisos
- `products/scan` solicita permiso de cámara con `useCameraPermissions()` de `expo-camera`.

