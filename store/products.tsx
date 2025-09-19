import React, { createContext, useContext, useMemo, useState } from "react";

export type Product = {
  id: string;
  code: string;
  name: string;
  price?: number;
  stock?: number;
  updatedAt: number;
};

type ProductsContextType = {
  products: Product[];
  addFromScan: (
    code: string,
    partial?: Partial<Omit<Product, "id" | "code" | "updatedAt">>
  ) => Product;
  update: (id: string, data: Partial<Omit<Product, "id" | "code">>) => void;
  remove: (id: string) => void;
  findById: (id: string) => Product | undefined;
};

const initialSeed: Product[] = [
  {
    id: "p-1",
    code: "7801234567890",
    name: "Yerba Mate",
    price: 3500,
    stock: 12,
    updatedAt: Date.now() - 86400000,
  },
  {
    id: "p-2",
    code: "QR:ABCD-1234",
    name: "Café",
    price: 5200,
    stock: 5,
    updatedAt: Date.now() - 3600000,
  },
];

const ProductsContext = createContext<ProductsContextType | null>(null);

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialSeed);

  const api: ProductsContextType = useMemo(
    () => ({
      products,
      addFromScan: (code, partial) => {
        const exists = products.find((p) => p.code === code);
        if (exists) return exists;
        const p: Product = {
          id: `p-${Math.random().toString(36).slice(2, 9)}`,
          code,
          name: partial?.name ?? "Sin nombre",
          price: partial?.price,
          stock: partial?.stock,
          updatedAt: Date.now(),
        };
        setProducts((prev) => [p, ...prev]);
        return p;
      },
      update: (id, data) => {
        setProducts((prev) =>
          prev.map((p) =>
            p.id === id ? { ...p, ...data, updatedAt: Date.now() } : p
          )
        );
      },
      remove: (id) => {
        setProducts((prev) => prev.filter((p) => p.id != id));
      },
      findById: (id) => products.find((p) => p.id === id),
    }),
    [products]
  );

  return (
    <ProductsContext.Provider value={api}>{children}</ProductsContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error("useProducts must be used within ProductsProvider");
  return ctx;
}
