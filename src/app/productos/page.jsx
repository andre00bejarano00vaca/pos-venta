"use client";

import axios from "axios";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit, Plus, Search, ShoppingCart, Trash2 } from "lucide-react";
import ListaProductos from "@/components/ListaProductos";

// Datos de ejemplo para productos
const initialProducts = [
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

export default function ProductosPage() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [newProduct, setNewProduct] = useState({
    nombre: "",
    category: "",
    precio: "",
    stock: "",
  });
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const fetchData = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/productos/get/visible"
      );
      setProducts(response.data); // aquí se guarda en el estado
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData(); // se llama una vez cuando el componente se monta
  }, []);
  const filteredProducts = products.filter(
    (product) =>
      product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) /*||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())*/
  );
  //fetch que se encarga de guardar el producto en el backend
  const handleAddProduct = () => {
    if (
      newProduct.nombre /*&& newProduct.category*/ &&
      newProduct.precio &&
      newProduct.stock
    ) {
      const productToAdd = {
        id: products.length + 1,
        nombre: newProduct.nombre,
        //category: newProduct.category,
        precio: Number.parseFloat(newProduct.precio),
        stock: Number.parseInt(newProduct.stock),
      };
      axios
        .post("http://localhost:8080/api/productos/pos", {
          nombre: productToAdd.nombre,
          precio: productToAdd.precio,
          stock: productToAdd.stock,
        })
        .then((response) => console.log(response.data))
        .catch((error) => console.error(error));

      setProducts([...products, productToAdd]);
      setNewProduct({ nombre: "", category: "", precio: "", stock: "" });
      setIsAddDialogOpen(false);
    }
  };

  const handleDeleteProduct = (id) => {
    axios.patch(`http://localhost:8080/api/productos/${id}/visible`, {
  visible: false
})
.then(response => {
  console.log('Producto actualizado:', response.data);
})
.catch(error => {
  console.error('Error al actualizar el producto:', error);
});

    setProducts(products.filter((product) => product.id !== id));
  };

  const handleEditProduct = (product) => {
  setEditingProduct(product);
  setIsEditDialogOpen(true);
};

const handleUpdateProduct = async () => {
  try {
    await axios.put(`http://localhost:8080/api/productos/put/${editingProduct.id}`, {
      nombre: editingProduct.nombre,
      category: editingProduct.category,
      precio: Number.parseFloat(editingProduct.precio),
      stock: Number.parseInt(editingProduct.stock),
    });

    setProducts((prev) =>
      prev.map((p) => (p.id === editingProduct.id ? editingProduct : p))
    );

    setIsEditDialogOpen(false);
    setEditingProduct(null);
  } catch (error) {
    console.error("Error actualizando producto:", error);
  }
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
          <div className="mb-8 flex items-center justify-between">
            <h1 className="text-3xl font-bold">Gestión de Productos</h1>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Añadir Producto
                </Button>
              </DialogTrigger>
              <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Editar Producto</DialogTitle>
      <DialogDescription>Modifique los campos y guarde los cambios.</DialogDescription>
    </DialogHeader>
    {editingProduct && (
      <div className="grid gap-4 py-4">
        <div className="grid gap-2">
          <Label htmlFor="edit-name">Nombre</Label>
          <Input
            id="edit-name"
            value={editingProduct.nombre}
            onChange={(e) =>
              setEditingProduct({ ...editingProduct, nombre: e.target.value })
            }
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="edit-category">Categoría</Label>
          <Select
            value={editingProduct.category}
            onValueChange={(value) =>
              setEditingProduct({ ...editingProduct, category: value })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar categoría" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Ropa">Ropa</SelectItem>
              <SelectItem value="Calzado">Calzado</SelectItem>
              <SelectItem value="Accesorios">Accesorios</SelectItem>
              <SelectItem value="Electrónica">Electrónica</SelectItem>
              <SelectItem value="Hogar">Hogar</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="edit-precio">Precio</Label>
          <Input
            id="edit-precio"
            type="number"
            value={editingProduct.precio}
            onChange={(e) =>
              setEditingProduct({ ...editingProduct, precio: e.target.value })
            }
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="edit-stock">Stock</Label>
          <Input
            id="edit-stock"
            type="number"
            value={editingProduct.stock}
            onChange={(e) =>
              setEditingProduct({ ...editingProduct, stock: e.target.value })
            }
          />
        </div>
      </div>
    )}
    <DialogFooter>
      <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
        Cancelar
      </Button>
      <Button onClick={handleUpdateProduct}>Actualizar</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Añadir Nuevo Producto</DialogTitle>
                  <DialogDescription>
                    Complete los detalles del producto a continuación.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Nombre</Label>
                    <Input
                      id="name"
                      value={newProduct.nombre}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, nombre: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="category">Categoría</Label>
                    <Select
                      value={newProduct.category}
                      onValueChange={(value) =>
                        setNewProduct({ ...newProduct, category: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar categoría" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem className={`bg-white`} value="Ropa">
                          Ropa
                        </SelectItem>
                        <SelectItem className={`bg-white`} value="Calzado">
                          Calzado
                        </SelectItem>
                        <SelectItem className={`bg-white`} value="Accesorios">
                          Accesorios
                        </SelectItem>
                        <SelectItem className={`bg-white`} value="Electrónica">
                          Electrónica
                        </SelectItem>
                        <SelectItem className={`bg-white`} value="Hogar">
                          Hogar
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="precio">Precio</Label>
                    <Input
                      id="precio"
                      type="number"
                      step="0.01"
                      value={newProduct.precio}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, precio: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="stock">Stock</Label>
                    <Input
                      id="stock"
                      type="number"
                      value={newProduct.stock}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, stock: e.target.value })
                      }
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setIsAddDialogOpen(false)}
                  >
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
                  {filteredProducts.length > 0 ? (
                    <ListaProductos
                      filteredProducts={filteredProducts}
                      handleDeleteProduct={handleDeleteProduct}
                      handleEditProduct= {handleEditProduct}
                    />
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center">
                        No hay productos.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="text-sm text-muted-foreground">
                Mostrando {filteredProducts.length} de {products.length}{" "}
                productos
              </div>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  );
}
