import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Package, ShoppingCart, TrendingUp } from "lucide-react"

export default function Home() {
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
        <section className="container py-10">
          <h1 className="mb-8 text-3xl font-bold">Panel de Control</h1>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Ventas Hoy</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$1,452.00</div>
                <p className="text-xs text-muted-foreground">+20.1% desde ayer</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Ventas Semanales</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$8,345.00</div>
                <p className="text-xs text-muted-foreground">+12.3% desde la semana pasada</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Productos Vendidos</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">124</div>
                <p className="text-xs text-muted-foreground">+5.2% desde ayer</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Productos en Inventario</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">532</div>
                <p className="text-xs text-muted-foreground">12 productos con bajo stock</p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Ventas Recientes</CardTitle>
                <CardDescription>Últimas 5 transacciones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { id: "INV-001", date: "20/04/2025", total: "$125.00", items: 3 },
                    { id: "INV-002", date: "20/04/2025", total: "$85.50", items: 2 },
                    { id: "INV-003", date: "19/04/2025", total: "$210.75", items: 4 },
                    { id: "INV-004", date: "19/04/2025", total: "$45.00", items: 1 },
                    { id: "INV-005", date: "18/04/2025", total: "$320.25", items: 6 },
                  ].map((sale) => (
                    <div key={sale.id} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{sale.id}</p>
                        <p className="text-sm text-muted-foreground">{sale.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{sale.total}</p>
                        <p className="text-sm text-muted-foreground">{sale.items} productos</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Productos Populares</CardTitle>
                <CardDescription>Los 5 productos más vendidos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "Camiseta Básica", category: "Ropa", sold: 45, stock: 120 },
                    { name: "Pantalón Vaquero", category: "Ropa", sold: 38, stock: 85 },
                    { name: "Zapatillas Deportivas", category: "Calzado", sold: 32, stock: 64 },
                    { name: "Bolso de Mano", category: "Accesorios", sold: 28, stock: 42 },
                    { name: "Gorra Ajustable", category: "Accesorios", sold: 25, stock: 78 },
                  ].map((product) => (
                    <div key={product.name} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">{product.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{product.sold} vendidos</p>
                        <p className="text-sm text-muted-foreground">{product.stock} en stock</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  )
}
