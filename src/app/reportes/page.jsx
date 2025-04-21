"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, Calendar, Download, LineChart, PieChart, ShoppingCart } from "lucide-react"

// Datos de ejemplo para los reportes
const salesData = [
  { date: "14/04/2025", total: 1245.75, items: 28 },
  { date: "15/04/2025", total: 1542.3, items: 35 },
  { date: "16/04/2025", total: 1358.5, items: 30 },
  { date: "17/04/2025", total: 1687.25, items: 38 },
  { date: "18/04/2025", total: 1895.6, items: 42 },
  { date: "19/04/2025", total: 2145.9, items: 48 },
  { date: "20/04/2025", total: 1452.0, items: 32 },
]

const categoryData = [
  { category: "Ropa", sales: 5245.5, percentage: 35 },
  { category: "Calzado", sales: 3560.75, percentage: 24 },
  { category: "Accesorios", sales: 4125.3, percentage: 28 },
  { category: "Electrónica", sales: 1250.45, percentage: 8 },
  { category: "Hogar", sales: 745.8, percentage: 5 },
]

const topProducts = [
  { name: "Camiseta Básica", category: "Ropa", sold: 45, revenue: 899.55 },
  { name: "Pantalón Vaquero", category: "Ropa", sold: 38, revenue: 1899.62 },
  { name: "Zapatillas Deportivas", category: "Calzado", sold: 32, revenue: 2559.68 },
  { name: "Bolso de Mano", category: "Accesorios", sold: 28, revenue: 839.72 },
  { name: "Gorra Ajustable", category: "Accesorios", sold: 25, revenue: 374.75 },
]

export default function ReportesPage() {
  const [timeRange, setTimeRange] = useState("semana")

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
            <h1 className="text-3xl font-bold">Reportes y Análisis</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Seleccionar período" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hoy">Hoy</SelectItem>
                    <SelectItem value="semana">Esta semana</SelectItem>
                    <SelectItem value="mes">Este mes</SelectItem>
                    <SelectItem value="trimestre">Este trimestre</SelectItem>
                    <SelectItem value="año">Este año</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Exportar
              </Button>
            </div>
          </div>

          <Tabs defaultValue="ventas">
            <TabsList className="mb-6">
              <TabsTrigger value="ventas">Ventas</TabsTrigger>
              <TabsTrigger value="productos">Productos</TabsTrigger>
              <TabsTrigger value="categorias">Categorías</TabsTrigger>
            </TabsList>

            <TabsContent value="ventas" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Resumen de Ventas</CardTitle>
                  <CardDescription>
                    Análisis de ventas para{" "}
                    {timeRange === "hoy"
                      ? "hoy"
                      : timeRange === "semana"
                        ? "esta semana"
                        : timeRange === "mes"
                          ? "este mes"
                          : timeRange === "trimestre"
                            ? "este trimestre"
                            : "este año"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full flex items-center justify-center bg-muted/20 rounded-md">
                    <LineChart className="h-16 w-16 text-muted-foreground" />
                    <span className="ml-2 text-muted-foreground">Gráfico de ventas por período</span>
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Total de Ventas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">$14,327.30</div>
                    <p className="text-xs text-muted-foreground">+12.5% respecto al período anterior</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Productos Vendidos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">253</div>
                    <p className="text-xs text-muted-foreground">+8.2% respecto al período anterior</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Ticket Promedio</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">$56.63</div>
                    <p className="text-xs text-muted-foreground">+4.3% respecto al período anterior</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Ventas Diarias</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {salesData.map((day) => (
                      <div key={day.date} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{day.date}</p>
                          <p className="text-sm text-muted-foreground">{day.items} productos</p>
                        </div>
                        <div className="text-right font-medium">${day.total.toFixed(2)}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="productos" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Productos Más Vendidos</CardTitle>
                  <CardDescription>Top 5 productos por volumen de ventas</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full flex items-center justify-center bg-muted/20 rounded-md">
                    <BarChart className="h-16 w-16 text-muted-foreground" />
                    <span className="ml-2 text-muted-foreground">Gráfico de productos más vendidos</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Detalle de Productos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topProducts.map((product) => (
                      <div key={product.name} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-muted-foreground">{product.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{product.sold} unidades</p>
                          <p className="text-sm text-muted-foreground">${product.revenue.toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="categorias" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Ventas por Categoría</CardTitle>
                  <CardDescription>Distribución de ventas por categoría de producto</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full flex items-center justify-center bg-muted/20 rounded-md">
                    <PieChart className="h-16 w-16 text-muted-foreground" />
                    <span className="ml-2 text-muted-foreground">Gráfico de distribución por categoría</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Detalle por Categoría</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {categoryData.map((category) => (
                      <div key={category.category} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{category.category}</p>
                          <p className="text-sm text-muted-foreground">{category.percentage}% del total</p>
                        </div>
                        <div className="text-right font-medium">${category.sales.toFixed(2)}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
