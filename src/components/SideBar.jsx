'use client'
import React from 'react'
import Link from 'next/link'

const menuItems = [
  { name: 'Inicio', path: '/' },
  { name: 'Transacciones', path: '/transacciones' },
  { name: 'Catálogo', path: '/catalogo' },
  { name: 'Clientes', path: '/clientes' },
  { name: 'Gestión de empleados', path: '/empleados' },
  { name: 'Gestión de usuarios', path: '/usuarios' },
  { name: 'Gestión de proveedores', path: '/proveedores' },
]

const SideBar = () => {
  return (
    <aside className="w-64 h-full bg-gray-100 p-4 shadow-lg">
      <ul className="flex flex-col space-y-2">
        {menuItems.map(({ name, path }) => (
          <li key={path}>
            <Link
              href={path}
              className="block px-4 py-2 rounded hover:bg-gray-200 transition-colors text-black"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default SideBar
