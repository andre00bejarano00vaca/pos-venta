import React from 'react'
import { Button } from "@/components/ui/button"
import {  TableCell,TableRow } from "@/components/ui/table"
import { Edit, Trash2 } from "lucide-react"

const ListaProductos = ({filteredProducts,handleDeleteProduct, handleEditProduct}) => {
  console.table(filteredProducts.map(p => ({ id: p.id, nombre: p.nombre })));

  return (
    <>
    {filteredProducts.map((product,index) => (
        <TableRow key={index}>
                      <TableCell>{product.id}</TableCell>
                      <TableCell>{product.nombre}</TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell className="text-right">Bs.{product.precio?.toFixed(2) ?? "0.00"}</TableCell>
                      <TableCell className="text-right">{product.stock}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon"  onClick={() => handleEditProduct(product)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteProduct(product.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                     ))}
        </>
  )
}

export default ListaProductos