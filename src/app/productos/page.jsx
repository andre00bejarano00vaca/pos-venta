"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Edit, Plus, Search, ShoppingCart, Trash2 } from "lucide-react"

// Datos de ejemplo para productos
const initialProducts = [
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

export default function ProductosPage() {
  const [products, setProducts] = useState(initialProducts)
  const [searchTerm, setSearchTerm] = useState("")
  const [newProduct, setNewProduct] = useState({ name: "", category: "", price: "", stock: "" })
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.category && newProduct.price && newProduct.stock) {
      const productToAdd = {
        id: products.length + 1,
        name: newProduct.name,
        category: newProduct.category,
        price: Number.parseFloat(newProduct.price),
        stock: Number.parseInt(newProduct.stock),
      }
      setProducts([...products, productToAdd])
      setNewProduct({ name: "", category: "", price: "", stock: "" })
      setIsAddDialogOpen(false)
    }
  }

  const handleDeleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id))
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
          <div className="mb-8 flex items-center justify-between">
            <h1 className="text-3xl font-bold">Gestión de Productos</h1>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Añadir Producto
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Añadir Nuevo Producto</DialogTitle>
                  <DialogDescription>Complete los detalles del producto a continuación.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Nombre</Label>
                    <Input
                      id="name"
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="category">Categoría</Label>
                    <Select
                      value={newProduct.category}
                      onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar categoría" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem className={`bg-white`} value="Ropa">Ropa</SelectItem>
                        <SelectItem className={`bg-white`} value="Calzado">Calzado</SelectItem>
                        <SelectItem className={`bg-white`} value="Accesorios">Accesorios</SelectItem>
                        <SelectItem className={`bg-white`} value="Electrónica">Electrónica</SelectItem>
                        <SelectItem className={`bg-white`}value="Hogar">Hogar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="price">Precio</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="stock">Stock</Label>
                    <Input
                      id="stock"
                      type="number"
                      value={newProduct.stock}
                      onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={handleAddProduct}>Guardar</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Inventario de Productos</CardTitle>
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
                    <TableHead>ID</TableHead>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Categoría</TableHead>
                    <TableHead className="text-right">Precio</TableHead>
                    <TableHead className="text-right">Stock</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>{product.id}</TableCell>
                      <TableCell>{product.name}</TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell className="text-right">${product.price.toFixed(2)}</TableCell>
                      <TableCell className="text-right">{product.stock}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteProduct(product.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="text-sm text-muted-foreground">
                Mostrando {filteredProducts.length} de {products.length} productos
              </div>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  )
}
