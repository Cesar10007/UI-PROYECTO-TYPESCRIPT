import { useState } from 'react'

interface Producto {
    nombre: string
    precio: number
    cantidad: number
}

export default function GestionProducto() {
    const [nombre, setNombre] = useState('')
    const [precio, setPrecio] = useState('')
    const [cantidad, setCantidad] = useState('')
    const [lista, setLista] = useState<Producto[]>([])
    const [mostrar, setMostrar] = useState(false)

    const agregar = () => {
        if (!nombre || !precio || !cantidad) return

        const nuevo: Producto = {
            nombre,
            precio: Number(precio),
            cantidad: Number(cantidad),
        }

        setLista([...lista, nuevo])
        setNombre('')
        setPrecio('')
        setCantidad('')
        setMostrar(true)
    }

    return (
        <div className="card">
            <h2>Gestión de Producto</h2>
            <input
                placeholder="Nombre del producto"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
            />
            <input
                type="number"
                placeholder="Precio"
                value={precio}
                onChange={e => setPrecio(e.target.value)}
            />
            <input
                type="number"
                placeholder="Cantidad"
                value={cantidad}
                onChange={e => setCantidad(e.target.value)}
            />
            <button onClick={agregar}>Agregar producto</button>

            {mostrar && lista.length > 0 && (
                <div className="resultado">
                    <p><strong>Productos ingresados:</strong></p>
                    {lista.map((p, i) => (
                        <p key={i}>
                            {i + 1}. {p.nombre} — ${p.precio} x {p.cantidad}
                        </p>
                    ))}
                </div>
            )}
        </div>
    )
}