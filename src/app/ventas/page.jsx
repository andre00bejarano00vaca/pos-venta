"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Minus, Plus, Search, ShoppingCart, Trash2 } from "lucide-react";
import { resolve } from "styled-jsx/css";

// Datos de ejemplo para productos
const availableProducts = [
  {
    id: 1,
    nombre: "Camiseta Básica",
    category: "Ropa",
    precio: 19.99,
    stock: 120,
  },
  {
    id: 2,
    nombre: "Pantalón Vaquero",
    category: "Ropa",
    precio: 49.99,
    stock: 85,
  },
  {
    id: 3,
    nombre: "Zapatillas Deportivas",
    category: "Calzado",
    precio: 79.99,
    stock: 64,
  },
  {
    id: 4,
    nombre: "Bolso de Mano",
    category: "Accesorios",
    precio: 29.99,
    stock: 42,
  },
  {
    id: 5,
    nombre: "Gorra Ajustable",
    category: "Accesorios",
    precio: 14.99,
    stock: 78,
  },
  {
    id: 6,
    nombre: "Reloj de Pulsera",
    category: "Accesorios",
    precio: 99.99,
    stock: 35,
  },
  {
    id: 7,
    nombre: "Bufanda de Lana",
    category: "Accesorios",
    precio: 24.99,
    stock: 50,
  },
  {
    id: 8,
    nombre: "Chaqueta de Cuero",
    category: "Ropa",
    precio: 149.99,
    stock: 25,
  },
  {
    id: 9,
    nombre: "Zapatos Formales",
    category: "Calzado",
    precio: 89.99,
    stock: 40,
  },
  {
    id: 10,
    nombre: "Cinturón de Cuero",
    category: "Accesorios",
    precio: 19.99,
    stock: 60,
  },
];

const fetchData = async (setProductos) => {
  await axios
    .get("http://localhost:8080/api/productos/get/visible")
    .then((response) => {
      console.log(response.data);
      setProductos(response.data);
    }) // aquí se guarda en el estado
    .catch((error) => {
      console.error(error); // Error en la petición
    });
};

export default function VentasPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState([]);
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetchData(setProductos); // se llama una vez cuando el componente se monta
  }, []);

  const filteredProducts = productos.filter(
    (product) =>
      product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) /*||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())*/
  );

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          id: product.id,
          nombre: product.nombre,
          descripcion: product.descripcion,
          stock: product.stock,
          precio: product.precio,
          quantity: 1,
        },
      ]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;

    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.precio * item.quantity,
    0
  );
  const tax = subtotal * 0.16; // 16% de impuesto
  const total = subtotal + tax;

  const handleCheckout = () => {
    const ventaData = {
      total: parseFloat(total.toFixed(2)),
    };

    const detallesFormateados = cart.map((item) => ({
      producto: {
        id: item.id,
        nombre: item.nombre,
        descripcion: item.descripcion,
        precio: item.precio,
        stock: item.stock,
      },
      nombre: productos.nombre,
      cantidad: item.quantity,
      precioUnitario: item.precio,
    }));
    console.log(detallesFormateados);
    console.log(ventaData);

    axios
      .post("http://localhost:8080/api/ventas", {
        venta: ventaData,
        detalles: detallesFormateados,
      })
      .then((response) => {
        console.log(response.data);
        alert(`Venta completada por $${total.toFixed(2)}`);
        setCart([]);
      })
      .catch((error) => console.error(error));

    axios
      .post("http://localhost:8080/api/imprimir", {
        venta: ventaData,
        detalles: detallesFormateados,
      })
      .then((response) => {
        console.log(response.data);
        alert(`Venta completada por $${total.toFixed(2)}`);
        setCart([]);
      })
      .catch((error) => console.error(error));
    console.log("Enviando a /api/imprimir:", {
      venta: ventaData,
      detalles: detallesFormateados,
    });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b bg-background">
        <div className="container flex h-16 items-center justify-between py-4">
          <div className="flex items-center gap-2 font-semibold">
            <ShoppingCart className="h-5 w-5" />
            <span>Mi Sistema POS</span>
          </div>
          <nav className="flex items-center gap-4 sm:gap-6">
            <Link href="/" className="text-sm font-medium">
              Inicio
            </Link>
            <Link href="/productos" className="text-sm font-medium">
              Productos
            </Link>
            <Link href="/ventas" className="text-sm font-medium">
              Ventas
            </Link>
            <Link href="/reportes" className="text-sm font-medium">
              Reportes
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <div className="container py-10">
          <h1 className="mb-8 text-3xl font-bold">Punto de Venta</h1>
          <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Productos Disponibles</CardTitle>
                  <div className="relative w-64">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Buscar productos..."
                      className="pl-8"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nombre</TableHead>
                      <TableHead>Categoría</TableHead>
                      <TableHead className="text-right">Precio</TableHead>
                      <TableHead className="text-right">Stock</TableHead>
                      <TableHead className="text-right">Acción</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProducts.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={5}
                          className="text-center text-muted-foreground"
                        >
                          No hay productos
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredProducts.map((product) => (
                        <TableRow key={product.id}>
                          <TableCell>{product.nombre}</TableCell>
                          <TableCell>{product.category}</TableCell>
                          <TableCell className="text-right">
                            ${product.precio.toFixed(2)}
                          </TableCell>
                          <TableCell className="text-right">
                            {product.stock}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="sm"
                              onClick={() => addToCart(product)}
                            >
                              <Plus className="mr-1 h-4 w-4" />
                              Añadir
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Carrito de Compra</CardTitle>
              </CardHeader>
              <CardContent>
                {cart.length === 0 ? (
                  <div className="py-8 text-center text-muted-foreground">
                    El carrito está vacío
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between"
                      >
                        <div className="grid gap-0.5">
                          <div className="font-medium">{item.nombre}</div>
                          <div className="text-sm text-muted-foreground">
                            ${item.precio.toFixed(2)}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <div className="w-8 text-center">{item.quantity}</div>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    <div className="mt-6 space-y-2 pt-4 border-t">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Impuesto (16%)</span>
                        <span>${tax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-bold">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  disabled={cart.length === 0}
                  onClick={handleCheckout}
                >
                  Completar Venta
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
