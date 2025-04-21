"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Minus, Plus, Search, ShoppingCart, Trash2 } from "lucide-react"

// Datos de ejemplo para productos
const availableProducts = [
  { id: 1, name: "Camiseta Básica", category: "Ropa", price: 19.99, stock: 120 },
  { id: 2, name: "Pantalón Vaquero", category: "Ropa", price: 49.99, stock: 85 },
  { id: 3, name: "Zapatillas Deportivas", category: "Calzado", price: 79.99, stock: 64 },
  { id: 4, name: "Bolso de Mano", category: "Accesorios", price: 29.99, stock: 42 },
  { id: 5, name: "Gorra Ajustable", category: "Accesorios", price: 14.99, stock: 78 },
  { id: 6, name: "Reloj de Pulsera", category: "Accesorios", price: 99.99, stock: 35 },
  { id: 7, name: "Bufanda de Lana", category: "Accesorios", price: 24.99, stock: 50 },
  { id: 8, name: "Chaqueta de Cuero", category: "Ropa", price: 149.99, stock: 25 },
  { id: 9, name: "Zapatos Formales", category: "Calzado", price: 89.99, stock: 40 },
  { id: 10, name: "Cinturón de Cuero", category: "Accesorios", price: 19.99, stock: 60 },
]

export default function VentasPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [cart, setCart] = useState([])

  const filteredProducts = availableProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id)

    if (existingItem) {
      setCart(cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)))
    } else {
      setCart([...cart, { id: product.id, name: product.name, price: product.price, quantity: 1 }])
    }
  }

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return

    setCart(cart.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.16 // 16% de impuesto
  const total = subtotal + tax

  const handleCheckout = () => {
    alert(`Venta completada por ${total.toFixed(2)}`)
    setCart([])
  }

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
                    {filteredProducts.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>{product.name}</TableCell>
                        <TableCell>{product.category}</TableCell>
                        <TableCell className="text-right">${product.price.toFixed(2)}</TableCell>
                        <TableCell className="text-right">{product.stock}</TableCell>
                        <TableCell className="text-right">
                          <Button size="sm" onClick={() => addToCart(product)}>
                            <Plus className="mr-1 h-4 w-4" />
                            Añadir
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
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
                  <div className="py-8 text-center text-muted-foreground">El carrito está vacío</div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between">
                        <div className="grid gap-0.5">
                          <div className="font-medium">{item.name}</div>
                          <div className="text-sm text-muted-foreground">${item.price.toFixed(2)}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <div className="w-8 text-center">{item.quantity}</div>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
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
                <Button className="w-full" disabled={cart.length === 0} onClick={handleCheckout}>
                  Completar Venta
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
